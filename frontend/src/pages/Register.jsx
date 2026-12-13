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
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 rounded-xl shadow-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-center text-emerald-700 dark:text-emerald-400 mb-6">
        Community Registration
      </h2>
      {error && <div className="mb-4 p-3 rounded bg-red-100 text-red-700 text-sm">{error}</div>}
      {success && <div className="mb-4 p-3 rounded bg-emerald-100 text-emerald-800 text-sm">{success}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-2.5 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
            placeholder="Zunaira Fayaz"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2.5 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
            placeholder="member@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password (min 6 chars)</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2.5 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-700"
          />
        </div>
        <button type="submit" className="w-full py-2.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-semibold">
          Create Account
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}