import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [city, setCity] = useState('Islamabad');
  const [timings, setTimings] = useState(null);
  const [hijriDate, setHijriDate] = useState('');
  const [gregorianDate, setGregorianDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPrayerTimes = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('https://api.aladhan.com/v1/timingsByCity', {
          params: { city, country: 'Pakistan', method: 1 },
        });
        setTimings(res.data.data.timings);
        const h = res.data.data.date.hijri;
        const g = res.data.data.date.gregorian;
        setHijriDate(`${h.day} ${h.month.en} ${h.year} AH`);
        setGregorianDate(`${g.weekday.en}, ${g.day} ${g.month.en} ${g.year}`);
      } catch {
        setError('Unable to reach live prayer schedule. Please verify your connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchPrayerTimes();
  }, [city]);

  const prayers = useMemo(() => {
    if (!timings) return [];
    return [
      { name: 'Fajr', arabic: 'الفجر', time: timings.Fajr },
      { name: 'Sunrise', arabic: 'الشروق', time: timings.Sunrise },
      { name: 'Dhuhr', arabic: 'الظهر', time: timings.Dhuhr },
      { name: 'Asr', arabic: 'العصر', time: timings.Asr },
      { name: 'Maghrib', arabic: 'المغرب', time: timings.Maghrib },
      { name: 'Isha', arabic: 'العشاء', time: timings.Isha },
    ];
  }, [timings]);

  const nextPrayerName = useMemo(() => {
    if (!prayers.length) return '';
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    for (const p of prayers) {
      if (p.name === 'Sunrise') continue;
      const [hh, mm] = p.time.split(':').map(Number);
      if (hh * 60 + mm > currentMinutes) return p.name;
    }
    return 'Fajr';
  }, [prayers]);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-10">
      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#1F3A3D] dark:bg-[#191816] text-[#FAF7F2] p-8 md:p-12 border border-[#B48A3E]/30 shadow-sm mb-10">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#E5C17B]/30 text-[#E5C17B] text-xs font-medium tracking-wide mb-5">
            <span>{hijriDate || 'Islamic Calendar'}</span>
            {gregorianDate && <span className="opacity-60">• {gregorianDate}</span>}
          </div>

          <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-white mb-4">
            A Sanctuary for Prayer, Learning &amp; Fellowship.
          </h1>

          <p className="text-stone-300 text-base md:text-lg leading-relaxed mb-7">
            Stay connected with daily congregation schedules, sacred knowledge circles, community initiatives, and transparent Masjid stewardship.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/timetable"
              className="px-5 py-2.5 rounded-lg bg-[#B48A3E] hover:bg-[#C69C4E] text-stone-950 font-semibold text-sm transition-colors"
            >
              View Monthly Timetable
            </Link>
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium text-sm transition-colors"
            >
              Become a Registered Member
            </Link>
          </div>
        </div>

        {/* Subtle Architectural Corner Ornament */}
        <div className="hidden lg:flex absolute -right-12 -bottom-12 w-72 h-72 rounded-full border border-[#E5C17B]/15 items-center justify-center pointer-events-none">
          <div className="w-52 h-52 rounded-full border border-[#E5C17B]/20 flex items-center justify-center">
            <span className="font-serif text-7xl text-[#E5C17B]/15 select-none">نور</span>
          </div>
        </div>
      </section>

      {/* Daily Prayer Schedule Section */}
      <section className="rounded-2xl bg-white dark:bg-[#191816] p-6 md:p-8 border border-stone-200/90 dark:border-stone-800 shadow-xs">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-6 border-b border-stone-200/80 dark:border-stone-800">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#9A742E] dark:text-[#D4AF6A] font-semibold mb-1">
              Daily Congregation Schedule
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              Prayer Timings — {city}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="city-select" className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Location:
            </label>
            <select
              id="city-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="px-3.5 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-[#FAF7F2] dark:bg-stone-900 text-sm font-medium focus:outline-none focus:border-[#B48A3E]"
            >
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
            </select>
          </div>
        </div>

        {loading && (
          <div className="py-12 text-center text-sm text-stone-500 dark:text-stone-400">
            Synchronizing prayer schedule...
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm text-center">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {prayers.map((p) => {
              const isNext = p.name === nextPrayerName;
              return (
                <div
                  key={p.name}
                  className={`relative p-5 rounded-xl border transition-all ${
                    isNext
                      ? 'bg-[#1F3A3D] text-white border-[#B48A3E] shadow-md dark:bg-[#23201C]'
                      : 'bg-[#FAF7F2] dark:bg-stone-900/70 border-stone-200/90 dark:border-stone-800 hover:border-[#B48A3E]/60'
                  }`}
                >
                  {isNext && (
                    <span className="inline-block text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded bg-[#B48A3E] text-stone-950 mb-2">
                      Next Prayer
                    </span>
                  )}
                  <div className="flex items-baseline justify-between">
                    <p
                      className={`text-sm font-semibold ${
                        isNext ? 'text-[#E5C17B]' : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      {p.name}
                    </p>
                    <span className={`font-serif text-sm ${isNext ? 'text-white/70' : 'text-stone-400'}`}>
                      {p.arabic}
                    </span>
                  </div>
                  <p className="font-serif text-2xl font-bold mt-2 tracking-tight">{p.time}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}