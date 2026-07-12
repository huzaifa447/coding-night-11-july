import { Link } from 'react-router-dom';
import { ArrowRight, ScanLine, ShieldCheck, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f0f9ff,_#f8fafc)]">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-8 lg:px-12">
        <header className="flex items-center justify-between rounded-full border border-slate-200 bg-white/80 px-6 py-3 shadow-sm backdrop-blur">
          <div>
            <p className="text-lg font-semibold text-slate-900">Maintain IQ</p>
          </div>
          <div className="flex gap-3">
            <Link to="/login" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700">Login</Link>
            <Link to="/signup" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">Get Started</Link>
          </div>
        </header>

        <main className="grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
              QR-powered maintenance command center
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-6xl">
              Manage facility issues with speed and clarity.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-600">
              Maintain IQ helps users, admins, and technicians track maintenance complaints from QR scan to resolution in a single modern workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-6 py-3 font-medium text-white">
                Create account <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="rounded-full border border-slate-300 px-6 py-3 font-medium text-slate-700">
                Existing user? Login
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-cyan-50 p-4">
                <ScanLine className="text-cyan-600" size={28} />
                <p className="mt-3 text-sm font-semibold text-slate-800">QR Scan</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-4">
                <ShieldCheck className="text-emerald-600" size={28} />
                <p className="mt-3 text-sm font-semibold text-slate-800">Role-based access</p>
              </div>
              <div className="rounded-2xl bg-violet-50 p-4">
                <BarChart3 className="text-violet-600" size={28} />
                <p className="mt-3 text-sm font-semibold text-slate-800">Live reporting</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Demo roles</p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-xl bg-slate-800 p-3">Admin: manage users, devices, assignments, reports</div>
                <div className="rounded-xl bg-slate-800 p-3">Technician: accept and resolve assigned maintenance issues</div>
                <div className="rounded-xl bg-slate-800 p-3">User: scan QR and submit complaints instantly</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
