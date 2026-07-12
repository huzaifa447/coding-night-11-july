import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LayoutDashboard, ClipboardList, Wrench, ShieldCheck, LogOut } from 'lucide-react';
import { logout } from '../redux/authSlice';

export default function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const menuItems =
    user?.role === 'admin'
      ? [
          { label: 'Admin Dashboard', path: '/admin', icon: ShieldCheck }
        ]
      : user?.role === 'technician'
        ? [{ label: 'Technician Desk', path: '/technician', icon: Wrench }]
        : [
            { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
            { label: 'Complaint Form', path: '/complaint', icon: ClipboardList }
          ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b bg-slate-900 p-6 text-white lg:w-72 lg:border-b-0 lg:border-r">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Maintain IQ</p>
            <h2 className="mt-2 text-2xl font-semibold">Operations Center</h2>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                      isActive ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-800/70 p-4">
            <p className="text-sm text-slate-400">Signed in as</p>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm capitalize text-slate-400">{user?.role}</p>
          </div>
        </aside>

        <div className="flex-1">
          <header className="border-b bg-white px-6 py-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Welcome back</p>
                <h1 className="text-xl font-semibold text-slate-800">{user?.name}</h1>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </header>

          <main className="p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
