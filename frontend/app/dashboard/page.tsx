"use client";

import Link from "next/link";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { useAuth } from "../context/AuthContext";
import { getRoleLabel } from "../lib/api";

const quickStats = [
  { title: "Continue Learning", value: "Safety module" },
  { title: "Progress", value: "18% complete" },
  { title: "Assessments", value: "2 pending" },
  { title: "Certificates", value: "1 earned" },
];

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-50 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <header className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Praxis dashboard</p>
                <h1 className="mt-2 text-3xl font-semibold">Welcome back, {user?.name ?? "learner"}.</h1>
                <p className="mt-2 text-sm text-slate-400">
                  {getRoleLabel(user?.role ?? "student")} workspace • offline-first skills development.
                </p>
              </div>
              <button
                onClick={() => void logout()}
                className="rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-500 hover:text-emerald-300"
              >
                Sign out
              </button>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {quickStats.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-slate-950/20">
                <p className="text-sm text-slate-400">{item.title}</p>
                <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
              </div>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/20">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Continue learning</h2>
                  <p className="mt-1 text-sm text-slate-400">Your next recommended lesson is ready.</p>
                </div>
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">
                  Live offline
                </span>
              </div>

              <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                <p className="text-sm font-semibold text-emerald-300">Electrical Safety and Control</p>
                <p className="mt-2 text-sm text-slate-300">
                  Work through the next module on safe setup and practice your competency checklist.
                </p>
                <Link href="/dashboard" className="mt-4 inline-flex text-sm font-semibold text-emerald-300 hover:text-emerald-200">
                  Open course →
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/20">
              <h2 className="text-xl font-semibold">AI tutor</h2>
              <p className="mt-2 text-sm text-slate-400">Ask questions from uploaded content and get source-backed answers.</p>
              <div className="mt-6 space-y-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">
                  “Summarize the lockout procedure.”
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 text-sm text-slate-300">
                  “Explain why PPE matters during equipment setup.”
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </ProtectedRoute>
  );
}
