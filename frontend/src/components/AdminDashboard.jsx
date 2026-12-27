
import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  FileText,
  RefreshCw,
  ShieldCheck,
  Building2,
} from "lucide-react";
import api from "../api";

function StatCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="rounded-xl bg-emerald-50 p-3">
          <Icon size={21} className="text-emerald-600" />
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}

function formatDate(date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function statusStyle(status) {
  switch (status) {
    case "resolved":
      return "bg-emerald-100 text-emerald-700";
    case "in_progress":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-amber-100 text-amber-700";
  }
}

function formatStatus(status) {
  return (status || "unknown")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [issues, setIssues] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const [complaintsResponse, issuesResponse, departmentsResponse] =
        await Promise.all([
          api.get("/complaints"),
          api.get("/issues"),
          api.get("/departments"),
        ]);

      setComplaints(complaintsResponse.data);
      setIssues(issuesResponse.data);
      setDepartments(departmentsResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load dashboard data. Check that the backend is running."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const reportedIssues = issues.filter(
    (issue) => issue.status === "reported"
  ).length;

  const ongoingIssues = issues.filter(
    (issue) => issue.status === "in_progress"
  ).length;

  const resolvedIssues = issues.filter(
    (issue) => issue.status === "resolved"
  ).length;

  const departmentWorkload = departments.map((department) => ({
    ...department,
    issueCount: issues.filter(
      (issue) => issue.department_id === department.id
    ).length,
  }));

  const recentComplaints = [...complaints]
    .sort(
      (a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
    )
    .slice(0, 5);

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 px-5 py-16">
        <div className="mx-auto max-w-7xl text-center text-slate-500">
          Loading admin dashboard...
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-emerald-600">
              <ShieldCheck size={20} />
              <span className="text-sm font-bold uppercase tracking-wider">
                Administration
              </span>
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-slate-500">
              Monitor civic complaints and consolidated issues across departments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => loadDashboard(true)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Complaints"
            value={complaints.length}
            icon={FileText}
            description="Individual citizen submissions"
          />

          <StatCard
            title="Consolidated Issues"
            value={issues.length}
            icon={AlertCircle}
            description="Unique civic issues identified"
          />

          <StatCard
            title="In Progress"
            value={ongoingIssues}
            icon={Clock3}
            description="Issues being addressed"
          />

          <StatCard
            title="Resolved Issues"
            value={resolvedIssues}
            icon={CheckCircle2}
            description="Issues marked as resolved"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <Building2 className="text-emerald-600" size={21} />
              <div>
                <h2 className="font-bold text-slate-900">
                  Department Workload
                </h2>
                <p className="text-sm text-slate-500">
                  Consolidated issues assigned to each department
                </p>
              </div>
            </div>

            {departmentWorkload.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No departments found.
              </p>
            ) : (
              <div className="space-y-4">
                {departmentWorkload.map((department) => (
                  <div key={department.id}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-slate-700">
                        {department.name}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {department.issueCount}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{
                          width: `${
                            issues.length
                              ? (department.issueCount / issues.length) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-bold text-slate-900">Issue Status Overview</h2>
            <p className="mb-6 mt-1 text-sm text-slate-500">
              Current status of all consolidated issues
            </p>

            <div className="space-y-5">
              {[
                {
                  label: "Reported",
                  count: reportedIssues,
                  color: "bg-amber-500",
                },
                {
                  label: "In Progress",
                  count: ongoingIssues,
                  color: "bg-blue-500",
                },
                {
                  label: "Resolved",
                  count: resolvedIssues,
                  color: "bg-emerald-500",
                },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {item.label}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${
                          issues.length
                            ? (item.count / issues.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <p className="text-sm text-slate-500">
                Total departments:{" "}
                <strong className="text-slate-800">
                  {departments.length}
                </strong>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <h2 className="font-bold text-slate-900">
              Recent Complaints
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              The latest citizen submissions
            </p>
          </div>

          {recentComplaints.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">
              No complaints have been submitted yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Complaint ID</th>
                    <th className="px-6 py-4 font-semibold">Title</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Issue ID</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {recentComplaints.map((complaint) => (
                    <tr key={complaint.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold text-slate-800">
                        #{complaint.id}
                      </td>
                      <td className="max-w-56 truncate px-6 py-4 text-slate-700">
                        {complaint.title}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {complaint.category}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        #{complaint.issue_id ?? "—"}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {formatDate(complaint.created_at)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(
                            complaint.status
                          )}`}
                        >
                          {formatStatus(complaint.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="mt-5 text-xs text-slate-400">
          Dashboard figures are based on the latest data returned by the backend.
        </p>
      </div>
    </section>
  );
}
