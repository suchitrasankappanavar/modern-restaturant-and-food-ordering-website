import React, { useState } from 'react';
import { CalendarCheck, Clock, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Reservation, SeatingPreference } from '../types';

const TIME_SLOTS = [
  '12:00',
  '13:00',
  '17:30',
  '18:15',
  '19:00',
  '19:45',
  '20:30',
  '21:15',
];

const SEATING_OPTIONS: SeatingPreference[] = [
  'Indoor Dining Room',
  'Courtyard Patio',
  "Chef's Kitchen Counter",
  'Private Alcove',
];

export const ReservationPage: React.FC = () => {
  const { user, submitReservation, navigate } = useApp();

  const todayStr = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<SeatingPreference>('Indoor Dining Room');
  const [guestName, setGuestName] = useState(user.isAuthenticated ? user.name : '');
  const [guestEmail, setGuestEmail] = useState(user.isAuthenticated ? user.email : '');
  const [guestPhone, setGuestPhone] = useState(user.isAuthenticated ? user.phone : '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Reservation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!date) {
      setFormError('Please select a reservation date.');
      return;
    }
    if (!guestName.trim()) {
      setFormError('Please enter your name for the reservation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (guestPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }

    const result = submitReservation({
      date,
      time,
      guests,
      seating,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      specialRequests: specialRequests.trim(),
    });

    if (!result.ok) {
      setFormError('error' in result ? result.error : 'Unable to complete booking.');
      return;
    }

    setConfirmedBooking(result.reservation);
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <div className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6">
          <div className="w-12 h-12 rounded-xl bg-[#344D3B] text-white flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-[#344D3B] dark:text-[#8FB99B] font-semibold">
              Table Reserved (Demo Confirmation)
            </p>
            <h1 className="font-display text-3xl font-bold text-[#171717] dark:text-[#F8F3EA]">
              We look forward to hosting you, {confirmedBooking.guestName}.
            </h1>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/10 dark:border-white/10 text-sm">
            <div>
              <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Booking Reference</dt>
              <dd className="font-mono-num font-semibold text-base mt-0.5">
                {confirmedBooking.referenceCode}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Booking Status</dt>
              <dd className="font-semibold text-[#344D3B] dark:text-[#8FB99B] mt-0.5">
                {confirmedBooking.status}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Date & Time</dt>
              <dd className="font-mono-num mt-0.5">
                {confirmedBooking.date} · {confirmedBooking.time}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">Party & Seating</dt>
              <dd className="mt-0.5">
                {confirmedBooking.guests} Guests · {confirmedBooking.seating}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="px-5 py-2.5 rounded-xl border border-[#171717]/15 dark:border-white/15 text-sm font-semibold cursor-pointer"
            >
              Book Another Table
            </button>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="px-5 py-2.5 rounded-xl bg-[#171717] dark:bg-[#D97745] text-white text-sm font-semibold cursor-pointer"
            >
              View in Profile History
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
          Dining Room & Chef's Counter
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#171717] dark:text-[#F8F3EA]">
          Reserve a Table
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#171717]/70 dark:text-[#F8F3EA]/70">
          Select your preferred date, seating area, and party size. Duplicate bookings for the same guest and time slot are automatically prevented.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label htmlFor="res-date" className="block text-xs font-semibold mb-2">
              Reservation Date *
            </label>
            <input
              id="res-date"
              type="date"
              min={todayStr}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>

          <div>
            <label htmlFor="res-guests" className="flex items-center gap-1.5 text-xs font-semibold mb-2">
              <Users className="w-3.5 h-3.5 text-[#D97745]" />
              <span>Number of Guests *</span>
            </label>
            <select
              id="res-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745] cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="res-seating" className="block text-xs font-semibold mb-2">
              Seating Preference *
            </label>
            <select
              id="res-seating"
              value={seating}
              onChange={(e) => setSeating(e.target.value as SeatingPreference)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745] cursor-pointer"
            >
              {SEATING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Time Slots */}
        <div className="space-y-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-[#D97745]" />
            <span>Preferred Seating Time *</span>
          </span>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {TIME_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setTime(slot)}
                className={`py-2.5 rounded-xl font-mono-num text-xs font-semibold border transition-colors cursor-pointer ${
                  time === slot
                    ? 'bg-[#171717] dark:bg-[#D97745] text-white border-transparent'
                    : 'bg-[#F8F3EA]/60 dark:bg-[#171717] border-[#171717]/12 dark:border-white/12 hover:border-[#D97745]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-[#171717]/10 dark:border-white/10">
          <div>
            <label htmlFor="res-name" className="block text-xs font-semibold mb-1.5">
              Guest Name *
            </label>
            <input
              id="res-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>
          <div>
            <label htmlFor="res-email" className="block text-xs font-semibold mb-1.5">
              Email Address *
            </label>
            <input
              id="res-email"
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>
          <div>
            <label htmlFor="res-phone" className="block text-xs font-semibold mb-1.5">
              Phone Number *
            </label>
            <input
              id="res-phone"
              type="tel"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="res-requests" className="block text-xs font-semibold mb-1.5">
            Special Requests (Allergies, Celebrations, High Chair)
          </label>
          <textarea
            id="res-requests"
            rows={2}
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Let our hospitality team know how we can prepare for your visit..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
          />
        </div>

        {formError && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {formError}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs text-[#171717]/55 dark:text-[#F8F3EA]/55">
            Demo booking mode · Saved locally in your browser.
          </p>
          <button
            type="submit"
            className="px-7 py-3.5 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
          >
            Confirm Table Reservation
          </button>
        </div>
      </form>
    </div>
  );
};
