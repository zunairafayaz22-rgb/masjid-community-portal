import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Timetable() {
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const monthName = now.toLocaleString('en-US', { month: 'long' });

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const res = await axios.get(`https://api.aladhan.com/v1/calendarByCity/${year}/${month}`, {
          params: { city: 'Islamabad', country: 'Pakistan', method: 1 },
        });
        setDays(res.data.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchCalendar();
  }, [year, month]);

  return (
    <div className="max-w-6xl mx-auto px-6 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#9A742E] dark:text-[#D4AF6A] font-semibold mb-1">
            Official Congregation Calendar
          </p>
          <h1 className="font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
            {monthName} {year} — Islamabad
          </h1>
        </div>
        <button
          onClick={() => window.print()}
          className="print:hidden px-5 py-2.5 rounded-lg bg-[#1F3A3D] hover:bg-[#162B2D] dark:bg-[#B48A3E] dark:text-stone-950 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Print Monthly Schedule
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-stone-500">Loading monthly calendar...</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#191816] shadow-xs">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-[#1F3A3D] text-[#FAF7F2] text-xs uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Date</th>
                <th className="py-3.5 px-4 font-semibold">Hijri</th>
                <th className="py-3.5 px-4 font-semibold">Fajr</th>
                <th className="py-3.5 px-4 font-semibold">Dhuhr</th>
                <th className="py-3.5 px-4 font-semibold">Asr</th>
                <th className="py-3.5 px-4 font-semibold">Maghrib</th>
                <th className="py-3.5 px-4 font-semibold">Isha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/80 dark:divide-stone-800">
              {days.map((d, i) => {
                const isToday = Number(d.date.gregorian.day) === now.getDate();
                return (
                  <tr
                    key={i}
                    className={
                      isToday
                        ? 'bg-[#B48A3E]/15 font-semibold'
                        : 'hover:bg-[#FAF7F2] dark:hover:bg-stone-900/60 transition-colors'
                    }
                  >
                    <td className="py-3 px-4">{d.date.readable}</td>
                    <td className="py-3 px-4 text-xs text-stone-500 dark:text-stone-400">
                      {d.date.hijri.day} {d.date.hijri.month.en}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">{d.timings.Fajr.split(' ')[0]}</td>
                    <td className="py-3 px-4 font-mono text-xs">{d.timings.Dhuhr.split(' ')[0]}</td>
                    <td className="py-3 px-4 font-mono text-xs">{d.timings.Asr.split(' ')[0]}</td>
                    <td className="py-3 px-4 font-mono text-xs">{d.timings.Maghrib.split(' ')[0]}</td>
                    <td className="py-3 px-4 font-mono text-xs">{d.timings.Isha.split(' ')[0]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}