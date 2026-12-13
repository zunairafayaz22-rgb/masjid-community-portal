import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Timetable() {
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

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
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800 dark:text-emerald-400">
            Monthly Prayer Timetable — Islamabad ({month}/{year})
          </h1>
          <p className="text-sm text-slate-500">Masjid Al-Noor Official Schedule</p>
        </div>
        <button
          onClick={() => window.print()}
          className="print:hidden bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded font-medium shadow"
        >
          🖨️ Print Timetable
        </button>
      </div>

      {loading ? (
        <p className="text-center py-8">Loading monthly schedule...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-300 dark:border-slate-700">
          <table className="w-full text-sm text-left">
            <thead className="bg-emerald-800 text-white">
              <tr>
                <th className="p-2.5">Date</th>
                <th className="p-2.5">Hijri</th>
                <th className="p-2.5">Fajr</th>
                <th className="p-2.5">Dhuhr</th>
                <th className="p-2.5">Asr</th>
                <th className="p-2.5">Maghrib</th>
                <th className="p-2.5">Isha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800">
              {days.map((d, i) => (
                <tr key={i} className="hover:bg-emerald-50 dark:hover:bg-slate-700">
                  <td className="p-2 font-medium">{d.date.readable}</td>
                  <td className="p-2 text-xs">{d.date.hijri.day} {d.date.hijri.month.en}</td>
                  <td className="p-2">{d.timings.Fajr.split(' ')[0]}</td>
                  <td className="p-2">{d.timings.Dhuhr.split(' ')[0]}</td>
                  <td className="p-2">{d.timings.Asr.split(' ')[0]}</td>
                  <td className="p-2">{d.timings.Maghrib.split(' ')[0]}</td>
                  <td className="p-2">{d.timings.Isha.split(' ')[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}