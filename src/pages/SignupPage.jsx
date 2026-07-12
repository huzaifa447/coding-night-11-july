import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { signupUser, clearError } from '../redux/authSlice';

export default function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await dispatch(signupUser(form));
    if (signupUser.fulfilled.match(result)) {
      toast.success('Account created');
      navigate('/dashboard');
    } else {
      toast.error(result.payload || 'Signup failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-6">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-600">Maintain IQ</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Create account</h1>
          <p className="mt-2 text-sm text-slate-500">Join the platform as a user and start reporting issues.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Name</label>
            <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" type="text" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>
            <input className="w-full rounded-2xl border border-slate-300 px-4 py-3" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required />
          </div>
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <button className="w-full rounded-2xl bg-cyan-600 px-4 py-3 font-medium text-white" type="submit" disabled={loading}>
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-cyan-600" onClick={() => dispatch(clearError())}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
