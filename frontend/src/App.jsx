
import { useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  ClipboardList,
  Users,
  Building2,
  Menu,
  X,
  Home,
  FilePlus2,
} from "lucide-react";

import ComplaintForm from "./components/ComplaintForm";
import MyComplaints from "./components/MyComplaints";
import AdminDashboard from "./components/AdminDashboard";
import IssueManagement from "./components/IssueManagement";
import DepartmentManagement from "./components/DepartmentManagement";
import UserManagement from "./components/UserManagement";

const navigation = [
  { id: "home", label: "Home", icon: Home },
  { id: "report", label: "Report Issue", icon: FilePlus2 },
  { id: "complaints", label: "My Complaints", icon: ClipboardList },
  { id: "dashboard", label: "Dashboard", icon: ShieldCheck },
  { id: "issues", label: "Manage Issues", icon: MapPin },
  { id: "departments", label: "Departments", icon: Building2 },
  { id: "users", label: "Citizens", icon: Users },
];

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page) {
    setCurrentPage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPage() {
    switch (currentPage) {
      case "report":
        return <ComplaintForm />;

      case "complaints":
        return <MyComplaints />;

      case "dashboard":
        return <AdminDashboard />;

      case "issues":
        return <IssueManagement />;

      case "departments":
        return <DepartmentManagement />;

      case "users":
        return <UserManagement />;

      default:
        return (
          <>
            <section className="relative overflow-hidden bg-slate-950">
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
              <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />

              <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:py-32">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
                    <MapPin size={16} />
                    Building better communities
                  </div>

                  <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                    Your city.
                    <br />
                    Your voice.
                    <br />
                    <span className="text-emerald-400">
                      Our responsibility.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                    Report civic problems, track their progress, and help
                    authorities identify and resolve issues in your community.
                  </p>

                  <div className="mt-9 flex flex-wrap gap-4">
                    <button
                      onClick={() => navigate("report")}
                      className="flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 font-bold text-slate-950 transition hover:bg-emerald-400"
                    >
                      Report an Issue
                      <ArrowRight size={19} />
                    </button>

                    <button
                      onClick={() => navigate("complaints")}
                      className="rounded-xl border border-slate-600 px-6 py-4 font-semibold text-white transition hover:bg-slate-800"
                    >
                      Track Complaints
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-400">
                          RELIEFROUTE
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-white">
                          Civic Issue Monitoring
                        </h2>
                      </div>
                      <div className="rounded-xl bg-emerald-500/10 p-3">
                        <MapPin className="text-emerald-400" size={25} />
                      </div>
                    </div>

                    <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-slate-800">
                      <div className="absolute inset-0 opacity-30">
                        <div className="absolute left-1/4 top-0 h-full w-px bg-slate-500" />
                        <div className="absolute left-2/4 top-0 h-full w-px bg-slate-500" />
                        <div className="absolute left-3/4 top-0 h-full w-px bg-slate-500" />
                        <div className="absolute top-1/4 h-px w-full bg-slate-500" />
                        <div className="absolute top-2/4 h-px w-full bg-slate-500" />
                        <div className="absolute top-3/4 h-px w-full bg-slate-500" />
                      </div>

                      <div className="absolute left-[25%] top-[30%] rounded-full bg-red-500/20 p-3">
                        <MapPin className="text-red-400" size={25} />
                      </div>

                      <div className="absolute right-[25%] top-[45%] rounded-full bg-amber-500/20 p-3">
                        <MapPin className="text-amber-400" size={25} />
                      </div>

                      <div className="absolute bottom-[20%] left-[45%] rounded-full bg-emerald-500/20 p-3">
                        <MapPin className="text-emerald-400" size={25} />
                      </div>

                      <div className="relative rounded-xl border border-slate-600 bg-slate-900/90 px-5 py-4 text-center">
                        <MapPin
                          size={28}
                          className="mx-auto text-emerald-400"
                        />
                        <p className="mt-2 font-bold text-white">
                          Connected Communities
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Report. Consolidate. Resolve.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-3">
                      <div className="rounded-xl bg-slate-800 p-3 text-center">
                        <p className="text-xs text-slate-400">Report</p>
                        <p className="mt-1 text-sm font-bold text-white">
                          Issues
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-800 p-3 text-center">
                        <p className="text-xs text-slate-400">AI</p>
                        <p className="mt-1 text-sm font-bold text-white">
                          Analyse
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-800 p-3 text-center">
                        <p className="text-xs text-slate-400">Track</p>
                        <p className="mt-1 text-sm font-bold text-white">
                          Progress
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white px-5 py-20">
              <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                  <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
                    How it works
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                    Making civic reporting simpler
                  </h2>
                  <p className="mt-4 text-slate-500">
                    A straightforward process connecting citizens with the
                    departments responsible for their communities.
                  </p>
                </div>

                <div className="grid gap-7 md:grid-cols-3">
                  {[
                    {
                      icon: FilePlus2,
                      number: "01",
                      title: "Report an Issue",
                      description:
                        "Submit a complaint with a description and its exact location on the map.",
                    },
                    {
                      icon: ShieldCheck,
                      number: "02",
                      title: "AI-Powered Analysis",
                      description:
                        "ReliefRoute categorises complaints, identifies duplicates, and assigns departments.",
                    },
                    {
                      icon: ClipboardList,
                      number: "03",
                      title: "Track Resolution",
                      description:
                        "Follow your complaint and see the progress made by the responsible department.",
                    },
                  ].map((step) => (
                    <div
                      key={step.number}
                      className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div className="rounded-xl bg-emerald-50 p-4">
                          <step.icon
                            size={25}
                            className="text-emerald-600"
                          />
                        </div>
                        <span className="text-3xl font-extrabold text-slate-100">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="mt-6 text-xl font-bold text-slate-900">
                        {step.title}
                      </h3>

                      <p className="mt-3 leading-7 text-slate-500">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-emerald-50 px-5 py-20">
              <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 rounded-3xl bg-emerald-600 p-8 text-center sm:p-12 lg:flex-row lg:text-left">
                <div>
                  <h2 className="text-3xl font-bold text-white">
                    See a problem in your area?
                  </h2>
                  <p className="mt-3 max-w-xl text-emerald-50">
                    Your report can help authorities identify problems and
                    take action.
                  </p>
                </div>

                <button
                  onClick={() => navigate("report")}
                  className="flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-emerald-700 transition hover:bg-emerald-50"
                >
                  Report Now
                  <ArrowRight size={19} />
                </button>
              </div>
            </section>
          </>
        );
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-[1000] border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-3"
          >
            <div className="rounded-xl bg-emerald-600 p-2.5">
              <MapPin size={23} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-xl font-extrabold tracking-tight text-slate-900">
                Relief<span className="text-emerald-600">Route</span>
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Civic Issue Management
              </p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  currentPage === item.id
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white p-3 lg:hidden">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold ${
                  currentPage === item.id
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>{renderPage()}</main>

      <footer className="bg-slate-950 px-5 py-10 text-center">
        <p className="text-xl font-extrabold text-white">
          Relief<span className="text-emerald-400">Route</span>
        </p>
        <p className="mt-3 text-sm text-slate-400">
          Empowering citizens. Connecting communities. Improving cities.
        </p>
        <p className="mt-5 text-xs text-slate-600">
          © {new Date().getFullYear()} ReliefRoute. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;


