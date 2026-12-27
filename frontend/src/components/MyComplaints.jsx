
import { useEffect, useState } from "react";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Search,
} from "lucide-react";
import api from "../api";

function getStatusStyle(status) {
  const value = status?.toLowerCase();

  if (value === "resolved") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (value === "in_progress") {
    return "bg-blue-100 text-blue-700";
  }

  return "bg-amber-100 text-amber-700";
}

function formatStatus(status) {
  return status?.replaceAll("_", " ") || "Unknown";
}

export default function MyComplaints() {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await api.get("/users");
        setUsers(response.data);

        if (response.data.length > 0) {
          setUserId(String(response.data[0].id));
        }
      } catch {
        setError("Unable to load citizens.");
      } finally {
        setLoadingUsers(false);
      }
    }

    fetchUsers();
  }, []);

  useEffect(() => {
    if (!userId) {
      setComplaints([]);
      return;
    }

    async function fetchComplaints() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/users/${userId}/complaints`);
        setComplaints(response.data);
      } catch (err) {
        setError(
          err.response?.data?.detail ||
            "Unable to retrieve your complaints."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchComplaints();
  }, [userId]);

  return (
    <section id="my-complaints" className="bg-[#f8fafc] px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            Complaint tracking
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            My Complaints
          </h2>
          <p className="mt-3 text-slate-500">
            View all your submitted complaints and follow their progress.
          </p>
        </div>

        <div className="mb-8 max-w-md">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select your citizen profile
          </label>

          <select
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
            disabled={loadingUsers || users.length === 0}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          >
            {loadingUsers && <option>Loading citizens...</option>}
            {!loadingUsers && users.length === 0 && (
              <option value="">No citizens available</option>
            )}
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} (ID: {user.id})
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-800">
              Your complaint history
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {complaints.length} complaint(s) found
            </p>
          </div>

          <button
            onClick={() => setUserId((current) => current)}
            disabled={loading || !userId}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="mr-2 inline" size={17} />
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl bg-white p-12 text-center text-slate-500">
            Loading complaints...
          </div>
        ) : complaints.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center shadow-sm">
            <ClipboardList
              size={42}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              No complaints found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Your submitted complaints will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {complaints.map((complaint) => (
              <article
                key={complaint.id}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Complaint #{complaint.id}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                      {complaint.title}
                    </h3>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(complaint.status)}`}
                  >
                    {formatStatus(complaint.status)}
                  </span>
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                  {complaint.description}
                </p>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-500">AI category</span>
                    <span className="text-right font-semibold text-slate-700">
                      {complaint.category}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">Linked issue</span>
                    <span className="font-semibold text-slate-700">
                      {complaint.issue_id
                        ? `#${complaint.issue_id}`
                        : "Not assigned"}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">Submitted</span>
                    <span className="font-medium text-slate-700">
                      {complaint.created_at
                        ? new Date(complaint.created_at).toLocaleDateString()
                        : "—"}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                  {complaint.status === "resolved" ? (
                    <CheckCircle2 size={15} className="text-emerald-600" />
                  ) : (
                    <Clock size={15} className="text-amber-500" />
                  )}
                  Keep checking for status updates.
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
