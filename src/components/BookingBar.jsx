import { useState } from 'react';
import { CalendarDays, Users, BedDouble } from 'lucide-react';
import { hotel, rooms } from '../data/hotel';
import { waLink } from '../lib/utils';

// Local date (YYYY-MM-DD) — toISOString UTC deta hai jo Pakistan time se ek din peeche ho sakta hai
const toYMD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => toYMD(new Date());
const addDays = (ymd, n) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return toYMD(new Date(y, m - 1, d + n));
};

const parseYMD = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};
// 2026-09-29 -> "Tue, 29 Sep 2026"
const prettyDate = (ymd) =>
  parseYMD(ymd).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const nightsBetween = (a, b) => Math.max(1, Math.round((parseYMD(b) - parseYMD(a)) / 86400000));

// Booking request seedha WhatsApp par bhejta hai
export default function BookingBar({ className = '', defaultRoom }) {
  const [form, setForm] = useState({ checkIn: today(), checkOut: addDays(today(), 1), guests: 2, room: defaultRoom ?? rooms[0].name });
  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value };
    // check-in aage chala jaye to check-out khud agle din par set ho jaye
    if (k === 'checkIn' && next.checkOut <= next.checkIn) next.checkOut = addDays(next.checkIn, 1);
    setForm(next);
  };

  const submit = (e) => {
    e.preventDefault();
    const nights = nightsBetween(form.checkIn, form.checkOut);
    // *text* = WhatsApp mein bold. Agent ko sab detail ek nazar mein dikhe.
    const msg = [
      'Assalam o Alaikum! 👋',
      `I'd like to book a room at *${hotel.name}*.`,
      '',
      '*🏨 BOOKING REQUEST*',
      `🛏️ *Room:* ${form.room}`,
      `📅 *Check-in:* ${prettyDate(form.checkIn)}`,
      `📅 *Check-out:* ${prettyDate(form.checkOut)}`,
      `🌙 *Nights:* ${nights}`,
      `👥 *Guests:* ${form.guests}`,
      '',
      'Please confirm availability and the total rate. Thank you!',
      '',
      '_Sent from the hotel website_',
    ].join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  };

  return (
    <form className={`booking ${className}`} id="booking" onSubmit={submit}>
      <label>
        <span><CalendarDays size={15} /> Check-in</span>
        <input type="date" value={form.checkIn} min={today()} onChange={set('checkIn')} required />
      </label>
      <label>
        <span><CalendarDays size={15} /> Check-out</span>
        <input type="date" value={form.checkOut} min={form.checkIn} onChange={set('checkOut')} required />
      </label>
      <label>
        <span><BedDouble size={15} /> Room</span>
        <select value={form.room} onChange={set('room')}>
          {rooms.map((r) => <option key={r.name}>{r.name}</option>)}
        </select>
      </label>
      <label>
        <span><Users size={15} /> Guests</span>
        <select value={form.guests} onChange={set('guests')}>
          {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
        </select>
      </label>
      <button type="submit" className="btn btn-primary">Check Availability</button>
    </form>
  );
}
