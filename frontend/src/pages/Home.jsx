import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [city, setCity] = useState('Islamabad');
  const [timings, setTimings] = useState(null);
  const [hijriDate, setHijriDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get(`https://api.aladhan.com/v1/timingsByCity`, {
          params: { city, country: 'Pakistan', method: 1 },
        });
        setTimings(res.data.data.timings);
        const h = res.data.data.date.hijri;
        setHijriDate(`${h.day} ${h.month.en} ${h.year} AH`);
      } catch {
        setError('Could not load live prayer times. Please check internet connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchPrayerTimes();
  }, [city]);

  const prayers = timings
    ? [
        { name: 'Fajr', time: timings.Fajr },
        { name: 'Sunrise', time: timings.Sunrise },
        { name: 'Dhuhr', time: timings.Dhuhr },
        { name: 'Asr', time: timings.Asr },
        { name: 'Maghrib', time: timings.Maghrib },
        { name: 'Isha', time: timings.Isha },
      ]
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-8 shadow-lg mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome to Masjid Al-Noor Community Portal</h1>
        <p className="text-emerald-100 mb-4">
          Daily congregation timings, Islamic classes, community announcements, and transparent Masjid finances.
        </p>
        {hijriDate && (
          <span className="inline-block bg-white/20 px-4 py-1.5 rounded-full text-sm font-medium">
            📅 Islamic Date: {hijriDate}
          </span>
        )}
      </div>

      {/* Live Aladhan Prayer Times Card */}
      <div className="p-6 rounded-xl bg-white dark:bg-slate-800 shadow border border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-emerald-800 dark:text-emerald-400">
              Today&apos;s Prayer Timings ({city})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Powered by Aladhan Live API</p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-700 text-sm"
            >
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
            </select>
            <Link
              to="/timetable"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded text-sm font-medium"
            >
              🖨️ Monthly Timetable
            </Link>
          </div>
        </div>

        {loading && <p className="text-center py-6 text-slate-500">Loading live prayer timings...</p>}
        {error && <p className="text-center py-4 text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {prayers.map((p) => (
              <div
                key={p.name}
                className="p-4 rounded-lg text-center bg-emerald-50 dark:bg-slate-700 border border-emerald-200 dark:border-slate-600"
              >
                <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">{p.name}</p>
                <p className="text-xl font-bold mt-1">{p.time}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}