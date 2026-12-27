
import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  RefreshCw,
  Save,
  Search,
  ClipboardList,
} from "lucide-react";
import api from "../api";

const statusOptions = ["reported", "in_progress", "resolved"];
const priorityOptions = ["low", "medium", "high"];

function formatLabel(value) {
  return (value || "")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getStatusStyle(status) {
  if (status === "resolved") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (status === "in_progress") {
    return "bg-blue-100 text-blue-700";
  }

  return "bg-amber-100 text-amber-700";
}

export default function IssueManagement() {
  const [issues, setIssues] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [changes, setChanges] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");
    setSuccess("");

    try {
      const [issuesResponse, departmentsResponse] = await Promise.all([
        api.get("/issues"),
        api.get("/departments"),
      ]);

      setIssues(issuesResponse.data);
      setDepartments(departmentsResponse.data);
      setChanges({});
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load issues. Check that the backend is running."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function updateChange(issueId, field, value) {
    setChanges((current) => ({
      ...current,
      [issueId]: {
        ...current[issueId],
        [field]: value,
      },
    }));
  }

  async function saveChanges(issue) {
    const updatedFields = changes[issue.id];

    if (!updatedFields || Object.keys(updatedFields).length === 0) {
      return;
    }

    setSavingId(issue.id);
    setError("");
    setSuccess("");

    try {
      const payload = {};

      if (
        updatedFields.status !== undefined &&
        updatedFields.status !== issue.status
      ) {
        payload.status = updatedFields.status;
      }

      if (
        updatedFields.priority !== undefined &&
        updatedFields.priority !== issue.priority
      ) {
        payload.priority = updatedFields.priority;
      }

      if (
        updatedFields.department_id !== undefined &&
        updatedFields.department_id !== issue.department_id
      ) {
        payload.department_id =
          updatedFields.department_id === ""
            ? null
            : Number(updatedFields.department_id);
      }

      if (Object.keys(payload).length === 0) {
        setChanges((current) => {
          const next = { ...current };
          delete next[issue.id];
          return next;
        });
        return;
      }

      await api.put(`/issues/${issue.id}`, payload);

      setSuccess(`Issue #${issue.id} updated successfully.`);
      await loadData(true);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          `Unable to update issue #${issue.id}.`
      );
    } finally {
      setSavingId(null);
    }
  }

  const filteredIssues = issues.filter((issue) => {
    const search = searchTerm.toLowerCase();

    return (
      String(issue.id).includes(search) ||
      (issue.title || "").toLowerCase().includes(search) ||
      (issue.category || "").toLowerCase().includes(search) ||
      (issue.status || "").toLowerCase().includes(search)
    );
  });

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 py-16">
        <p className="text-center text-slate-500">Loading issues...</p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-emerald-600">
              <ClipboardList size={20} />
              <span className="text-sm font-bold uppercase tracking-wider">
                Issue control
              </span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Manage Issues
            </h1>

            <p className="mt-2 text-slate-500">
              Review consolidated issues and manage their progress.
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadData(true)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            {success}
          </div>
        )}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <ClipboardList size={18} className="text-emerald-600" />
            <strong className="text-slate-900">{issues.length}</strong>
            consolidated issues
          </div>

          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by ID, title, category..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {filteredIssues.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <ClipboardList
              size={36}
              className="mx-auto mb-3 text-slate-300"
            />
            <p className="font-semibold text-slate-700">
              No issues found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or wait for new complaints.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredIssues.map((issue) => {
              const currentChanges = changes[issue.id] || {};
              const selectedStatus =
                currentChanges.status ?? issue.status;
              const selectedPriority =
                currentChanges.priority ?? issue.priority;
              const selectedDepartment =
                currentChanges.department_id !== undefined
                  ? currentChanges.department_id
                  : issue.department_id ?? "";

              const hasChanges = Object.keys(currentChanges).length > 0;

              return (
                <div
                  key={issue.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                        Issue #{issue.id}
                      </p>

                      <h2 className="mt-2 text-xl font-bold text-slate-900">
                        {issue.title}
                      </h2>

                      <p className="mt-2 text-sm text-slate-500">
                        {issue.description}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        issue.status
                      )}`}
                    >
                      {formatLabel(issue.status)}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-xs text-slate-400">Category</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {issue.category}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Latitude</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {Number(issue.latitude).toFixed(5)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Longitude</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {Number(issue.longitude).toFixed(5)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">Created</p>
                      <p className="mt-1 text-sm font-semibold text-slate-700">
                        {issue.created_at
                          ? new Date(issue.created_at).toLocaleDateString("en-IN")
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 md:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Update status
                      </label>

                      <select
                        value={selectedStatus}
                        onChange={(event) =>
                          updateChange(issue.id, "status", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-500"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {formatLabel(status)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Update priority
                      </label>

                      <select
                        value={selectedPriority}
                        onChange={(event) =>
                          updateChange(issue.id, "priority", event.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-500"
                      >
                        {priorityOptions.map((priority) => (
                          <option key={priority} value={priority}>
                            {formatLabel(priority)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Assign department
                      </label>

                      <select
                        value={selectedDepartment}
                        onChange={(event) =>
                          updateChange(
                            issue.id,
                            "department_id",
                            event.target.value
                          )
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-emerald-500"
                      >
                        <option value="">Unassigned</option>
                        {departments.map((department) => (
                          <option key={department.id} value={department.id}>
                            {department.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => saveChanges(issue)}
                      disabled={!hasChanges || savingId === issue.id}
                      className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Save size={17} />
                      {savingId === issue.id
                        ? "Saving..."
                        : "Save changes"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
