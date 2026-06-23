import Link from "next/link";
import { Geist } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function Dashboard() {
  return (
    <div className={`${geistSans.className} min-h-screen bg-slate-100 text-slate-900`}>
      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="rounded-[42px] border border-slate-200/70 bg-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.2)]">
          <div className="grid gap-8 xl:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="border-r border-slate-200/80 bg-white p-6 xl:px-7 xl:py-8">
              <div className="mb-10 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                  ✓
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-950">Donezo</p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Dashboard", active: true },
                  { label: "Tasks" },
                  { label: "Calendar" },
                  { label: "Analytics" },
                  { label: "Team" },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`flex w-full items-center justify-between rounded-3xl px-4 py-3 text-left text-sm font-semibold transition ${
                      item.active
                        ? "bg-emerald-600/10 text-emerald-700"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.active ? <span className="text-xs text-emerald-700">12</span> : null}
                  </button>
                ))}
              </div>

              <div className="mt-10 space-y-3 border-t border-slate-200 pt-8 text-sm text-slate-500">
                <button className="flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left transition hover:bg-slate-100">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">⚙️</span>
                  Settings
                </button>
                <button className="flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left transition hover:bg-slate-100">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">❓</span>
                  Help
                </button>
                <button className="flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left transition hover:bg-slate-100">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-700">⇦</span>
                  Logout
                </button>
              </div>

              <div className="mt-10 rounded-[28px] bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-700/40 p-5 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10">
                    📱
                  </div>
                  <div>
                    <p className="font-semibold">Download our Mobile App</p>
                    <p className="mt-1 text-sm text-slate-200/80">Get every update in another way.</p>
                  </div>
                </div>
                <button className="mt-6 w-full rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
                  Download
                </button>
              </div>
            </aside>

            <main className="p-6 xl:p-8">
              <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Dashboard</h1>
                  <p className="mt-3 text-sm text-slate-500">Plan, prioritize, and accomplish your tasks with ease.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600">
                    Add Project
                  </button>
                  <button className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300">
                    Import Data
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 xl:grid-cols-4">
                {[
                  { title: "Total Projects", value: "24", note: "Increased from last month", highlight: true },
                  { title: "Ended Projects", value: "10", note: "Increased from last month" },
                  { title: "Running Projects", value: "12", note: "Increased from last month" },
                  { title: "Pending Project", value: "2", note: "On Discuss" },
                ].map((item) => (
                  <div key={item.title} className={`rounded-[28px] border p-5 shadow-sm ${item.highlight ? "border-emerald-100 bg-emerald-700/5" : "border-slate-200 bg-white"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className={`text-sm font-semibold ${item.highlight ? "text-emerald-900" : "text-slate-600"}`}>{item.title}</p>
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${item.highlight ? "border-emerald-300 bg-white" : "border-slate-200 bg-slate-100"} text-slate-500`}>
                        ↗
                      </span>
                    </div>
                    <p className="mt-5 text-4xl font-semibold text-slate-950">{item.value}</p>
                    <p className={`mt-3 text-sm ${item.highlight ? "text-emerald-700" : "text-slate-500"}`}>{item.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                <div className="space-y-6">
                  <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Project Analytics</p>
                        <h2 className="mt-2 text-xl font-semibold text-slate-950">Activity this week</h2>
                      </div>
                      <div className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-600">
                        Weekly
                      </div>
                    </div>
                    <div className="mt-6 grid grid-cols-5 gap-3">
                      {[
                        { label: "S", filled: false, height: 40 },
                        { label: "M", filled: true, height: 64 },
                        { label: "T", filled: false, height: 52 },
                        { label: "W", filled: true, height: 72 },
                        { label: "F", filled: false, height: 48 },
                      ].map((bar) => (
                        <div key={bar.label} className="flex flex-col items-center gap-3">
                          <div className="relative flex h-28 w-full items-end justify-center rounded-full bg-slate-100 p-2">
                            <div
                              className={`absolute bottom-2 h-[calc(${bar.height}%)] w-10 rounded-full ${bar.filled ? "bg-emerald-700" : "bg-slate-300"}`} 
                            />
                          </div>
                          <span className="text-xs uppercase tracking-[0.24em] text-slate-500">{bar.label}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Project</p>
                        <h2 className="mt-2 text-xl font-semibold text-slate-950">Upcoming tickets</h2>
                      </div>
                      <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50">
                        + New
                      </button>
                    </div>
                    <div className="mt-6 space-y-4">
                      {[
                        { title: "Develop API Endpoints", due: "Due date: Nov 26, 2024" },
                        { title: "Onboarding Flow", due: "Due date: Nov 28, 2024" },
                        { title: "Build Dashboard", due: "Due date: Nov 30, 2024" },
                        { title: "Optimize Page Load", due: "Due date: Dec 5, 2024" },
                        { title: "Cross-Browser Testing", due: "Due date: Dec 6, 2024" },
                      ].map((item) => (
                        <div key={item.title} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold text-slate-950">{item.title}</p>
                              <p className="mt-1 text-sm text-slate-500">{item.due}</p>
                            </div>
                            <span className="rounded-full border border-slate-300 bg-white px-3 py-2 text-xs uppercase tracking-[0.28em] text-slate-500">
                              
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <aside className="space-y-6">
                  <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Reminders</p>
                    <h2 className="mt-3 text-xl font-semibold text-slate-950">Meeting with Arc Company</h2>
                    <p className="mt-3 text-sm text-slate-600">Time: 02:00 pm - 04:00 pm</p>
                    <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                      <span>▶</span>
                      Start Meeting
                    </button>
                  </section>

                  <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Project Progress</p>
                        <p className="mt-3 text-3xl font-semibold text-slate-950">41%</p>
                      </div>
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        ✓
                      </div>
                    </div>
                    <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-lime-300" style={{ width: "41%" }} />
                    </div>
                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <span className="rounded-full bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-700">Completed</span>
                      <span className="rounded-full bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-600">In Progress</span>
                      <span className="rounded-full bg-slate-100 px-3 py-2 text-center text-xs font-semibold text-slate-600">Pending</span>
                    </div>
                  </section>

                  <section className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-900 via-[#093a25] to-slate-950 p-6 text-white shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Time Tracker</p>
                        <h2 className="mt-2 text-3xl font-semibold">01:24:08</h2>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
                          ❚❚
                        </button>
                        <button className="grid h-11 w-11 place-items-center rounded-full bg-rose-500 text-white transition hover:bg-rose-400">
                          ■
                        </button>
                      </div>
                    </div>
                    <div className="mt-6 overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),_transparent_50%)] p-4">
                      <div className="h-40 rounded-[24px] bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.3),_transparent_32%),_linear-gradient(180deg,_rgba(8,50,30,0.95),_rgba(15,23,42,0.65))]" />
                    </div>
                  </section>
                </aside>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
