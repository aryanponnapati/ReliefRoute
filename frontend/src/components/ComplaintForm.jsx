
import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import api from "../api";
import LocationPicker from "./LocationPicker";

export default function ComplaintForm() {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState({
    latitude: 17.385,
    longitude: 78.4867,
  });

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await api.get("/users");
        setUsers(response.data);

        if (response.data.length > 0) {
          setUserId(String(response.data[0].id));
        }
      } catch {
        setError("Unable to load citizens. Please check that the backend is running.");
      } finally {
        setLoadingUsers(false);
      }
    }

    fetchUsers();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess(null);

    if (!userId) {
      setError("Please select a citizen.");
      return;
    }

    if (!title.trim() || !description.trim()) {
      setError("Please enter both a title and description.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.post("/complaints", {
        title: title.trim(),
        description: description.trim(),
        latitude: location.latitude,
        longitude: location.longitude,
        user_id: Number(userId),
      });

      setSuccess(response.data);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to submit your complaint. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="report" className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-emerald-600">
            Make your voice heard
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Report a civic issue
          </h2>
          <p className="mt-3 text-slate-500">
            Tell us what's wrong. We'll connect your complaint to the
            appropriate department.
          </p>
        </div>

        {success && (
          <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 text-emerald-600" />
              <div>
                <h3 className="font-bold text-emerald-900">
                  Complaint submitted successfully!
                </h3>
                <p className="mt-1 text-sm text-emerald-800">
                  Your complaint ID is{" "}
                  <strong>#{success.id}</strong>.
                </p>
                <p className="mt-1 text-sm text-emerald-800">
                  Category: {success.category}
                </p>
                <p className="mt-1 text-sm text-emerald-800">
                  Linked issue: #{success.issue_id}
                </p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Select citizen
            </label>

            <select
              value={userId}
              onChange={(event) => setUserId(event.target.value)}
              disabled={loadingUsers || users.length === 0}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            >
              {loadingUsers && <option>Loading citizens...</option>}
              {!loadingUsers && users.length === 0 && (
                <option value="">No citizens found</option>
              )}
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} (ID: {user.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Complaint title
            </label>
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Electricity not working"
              maxLength={200}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Describe the issue
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Explain the problem and how it affects your area..."
              rows={5}
              maxLength={2000}
              required
              className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <LocationPicker
            value={location}
            onChange={setLocation}
          />

          <button
            type="submit"
            disabled={submitting || loadingUsers || users.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={19} className="animate-spin" />
                Submitting complaint...
              </>
            ) : (
              <>
                <Send size={18} />
                Submit complaint
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-400">
            Your complaint will be analysed and assigned through ReliefRoute.
          </p>
        </form>
      </div>
    </section>
  );
}
