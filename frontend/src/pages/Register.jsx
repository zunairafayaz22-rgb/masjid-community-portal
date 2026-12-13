import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', { full_name: fullName, email, password });
      setSuccess('Account registered. Redirecting to sign in...');
      setTimeout(() => navigate('/login'), 1400);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-14 px-6">
      <div className="p-8 rounded-2xl bg-white dark:bg-[#191816] border border-stone-200 dark:border-stone-800 shadow-sm">
        <p className="text-xs uppercase tracking-[0.18em] text-[#9A742E] dark:text-[#D4AF6A] font-semibold text-center mb-1">
          Community Membership
        </p>
        <h2 className="font-serif text-3xl font-semibold text-center text-[#1C1917] dark:text-[#F5F2EB] mb-6">
          Create Account
        </h2>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-900 text-sm focus:outline-none focus:border-[#B48A3E]"
              placeholder="Zunaira Fayaz"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-900 text-sm focus:outline-none focus:border-[#B48A3E]"
              placeholder="member@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1.5">
              Password (min 6 characters)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-900 text-sm focus:outline-none focus:border-[#B48A3E]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[#1F3A3D] hover:bg-[#162B2D] dark:bg-[#B48A3E] dark:text-stone-950 text-white font-semibold text-sm transition-colors cursor-pointer mt-2"
          >
            Register Membership
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-stone-500 dark:text-stone-400">
          Already registered?{' '}
          <Link to="/login" className="text-[#9A742E] dark:text-[#D4AF6A] font-semibold hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}