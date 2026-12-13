import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, darkMode, toggleDarkMode } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors pb-1 border-b-2 ${
      isActive
        ? 'border-[#B48A3E] text-[#1C1917] dark:text-[#F5F2EB]'
        : 'border-transparent text-stone-600 hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-[#F5F2EB]'
    }`;

  return (
    <header className="print:hidden sticky top-0 z-50 bg-[#FAF7F2]/90 dark:bg-[#121110]/90 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-[#1F3A3D] dark:bg-[#B48A3E]/20 border border-[#B48A3E]/40 flex items-center justify-center text-[#E5C17B] font-serif font-bold text-lg shadow-xs">
            ن
          </div>
          <div>
            <span className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] block leading-none">
              Masjid Al-Noor
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#9A742E] dark:text-[#D4AF6A] font-medium">
              Community &amp; Sanctuary
            </span>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Prayer &amp; Sanctuary
          </NavLink>
          <NavLink to="/timetable" className={navLinkClass}>
            Monthly Timetable
          </NavLink>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {user && (
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-stone-200/70 text-stone-800 dark:bg-stone-800 dark:text-stone-200 border border-stone-300/60 dark:border-stone-700">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B48A3E]" />
              {user.role === 'admin' ? `Admin · ${user.full_name}` : user.full_name}
            </span>
          )}

          <button
            onClick={toggleDarkMode}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-300/80 dark:border-stone-700 bg-white/70 dark:bg-stone-900 hover:border-[#B48A3E] transition-colors cursor-pointer"
            title="Switch Theme"
          >
            {darkMode ? '☀ Light' : '☾ Dark'}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-stone-900 text-[#FAF7F2] hover:bg-stone-800 dark:bg-stone-200 dark:text-stone-900 dark:hover:bg-white transition-colors cursor-pointer"
            >
              Sign out
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#1F3A3D] text-[#FAF7F2] hover:bg-[#162B2D] dark:bg-[#B48A3E] dark:text-stone-950 dark:hover:bg-[#C69C4E] transition-colors shadow-xs"
              >
                Join Community
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}