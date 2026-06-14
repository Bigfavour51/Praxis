import Link from "next/link";

const pillars = [
  "Offline-first learning",
  "AI tutor and instructor workflows",
  "Practical assessments and certificates",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.22),_transparent_35%),linear-gradient(135deg,_#020617,_#111827)] px-4 py-16 text-slate-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-emerald-950/25 backdrop-blur lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Praxis Labs</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Build practical skills with an AI-powered, offline-first platform.
              </h1>
              <p className="mt-5 max-w-2xl text-lg text-slate-300">
                Praxis brings learning, library content, AI tutoring, assessments, and certification into one deployable system for technical and vocational education.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className="rounded-2xl bg-emerald-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                  Create account
                </Link>
                <Link href="/login" className="rounded-2xl border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-slate-100 transition hover:border-emerald-500 hover:text-emerald-300">
                  Sign in
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Platform highlights</p>
              <div className="mt-5 space-y-3">
                {pillars.map((pillar) => (
                  <div key={pillar} className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-300">
                    {pillar}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
