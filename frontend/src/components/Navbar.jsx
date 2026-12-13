import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="print:hidden sticky top-0 z-50 bg-emerald-800 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-xl font-bold tracking-wide flex items-center gap-2">
          <span>🕌</span>
          <span>Masjid Al-Noor Portal</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-emerald-200">Home & Prayer Times</Link>
          <Link to="/timetable" className="hover:text-emerald-200">Monthly Timetable</Link>

          {user && user.role === 'member' && (
            <span className="bg-emerald-700 px-2.5 py-1 rounded text-xs">Member: {user.full_name}</span>
          )}

          {user && user.role === 'admin' && (
            <span className="bg-amber-500 text-slate-900 font-semibold px-2.5 py-1 rounded text-xs">
              Admin: {user.full_name}
            </span>
          )}

          <button
            onClick={toggleDarkMode}
            className="px-2.5 py-1 rounded bg-emerald-900 hover:bg-emerald-950 text-xs"
            title="Toggle Dark Mode"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded text-xs font-semibold"
            >
              Logout
            </button>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="bg-white text-emerald-900 px-3 py-1.5 rounded font-semibold hover:bg-emerald-100">
                Login
              </Link>
              <Link to="/register" className="border border-white px-3 py-1.5 rounded hover:bg-emerald-700">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}