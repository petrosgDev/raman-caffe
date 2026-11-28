/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Calendar, Check, Clock, Mail, MapPin, Phone, Users } from 'lucide-react';
import EditorialImage from './EditorialImage';
import { HERO_MEDIA } from '../data/landingData';

type ExperienceType = 'Standard Dining' | 'Private Jebena Ceremony' | 'Group Feast';

const EXPERIENCES: { type: ExperienceType; detail: string }[] = [
  {
    type: 'Standard Dining',
    detail: 'Curved walnut dining room for 1–6 guests, full kitchen & coffee service.',
  },
  {
    type: 'Private Jebena Ceremony',
    detail: 'Dedicated hearth alcove with three-round Abol, Tona & Baraka service.',
  },
  {
    type: 'Group Feast',
    detail: 'Communal platter service for 7–14 guests featuring Signature Tibs & Doro Wat.',
  },
];

const TIME_SLOTS = ['09:00', '12:30', '15:00', '18:30', '20:00'];

interface VisitReserveSectionProps {
  preferredDishNote?: string;
}

export default function VisitReserveSection({ preferredDishNote }: VisitReserveSectionProps) {
  const [experience, setExperience] = useState<ExperienceType>('Standard Dining');
  const [guestName, setGuestName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('18:30');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (preferredDishNote) {
      setNotes(`Would love to enjoy ${preferredDishNote}.`);
    }
  }, [preferredDishNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = guestName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name so our host desk can greet you.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s\-()]{8,18}$/;
    if (!emailRegex.test(trimmedContact) && !phoneRegex.test(trimmedContact)) {
      setErrorMsg('Please enter a valid email address or Ethiopian phone number.');
      return;
    }

    if (!date) {
      setErrorMsg('Please choose your preferred visit date.');
      return;
    }

    const code = `RMN-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(code);
  };

  const handleReset = () => {
    setBookingRef(null);
    setGuestName('');
    setContact('');
    setNotes('');
    setErrorMsg('');
  };

  return (
    <section id="visit" className="bg-[#090807] text-white py-20 lg:py-32 border-t border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Visit Info + 8K Lounge Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#E0A94F] inline-flex items-center gap-2">
                <Calendar size={15} aria-hidden="true" />
                <span>Visit &amp; Reservations</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-medium tracking-[-0.03em] leading-[1.06] text-white">
                Reserve your highland table in Debre Birhan.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Walk-in guests are always welcome for morning Bunna and bites. For evening Tibs or
                private clay-pot Jebena alcoves, request a table below.
              </p>

              {/* Sculpted Rounded Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="rounded-[22px] bg-[#141210] border border-white/10 p-4 flex items-start gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-white/[0.06] text-[#E0A94F] flex items-center justify-center shrink-0">
                    <MapPin size={16} aria-hidden="true" />
                  </span>
                  <div className="text-xs leading-relaxed">
                    <span className="block font-mono text-zinc-500 mb-0.5">Address</span>
                    <span className="text-zinc-200">Atse Zerayacob Ave, Debre Birhan</span>
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#141210] border border-white/10 p-4 flex items-start gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-white/[0.06] text-[#E0A94F] flex items-center justify-center shrink-0">
                    <Clock size={16} aria-hidden="true" />
                  </span>
                  <div className="text-xs leading-relaxed">
                    <span className="block font-mono text-zinc-500 mb-0.5">Daily Hours</span>
                    <span className="text-zinc-200 tabular-nums">07:00 – 22:00 EAT</span>
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#141210] border border-white/10 p-4 flex items-start gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-white/[0.06] text-[#E0A94F] flex items-center justify-center shrink-0">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  <div className="text-xs leading-relaxed">
                    <span className="block font-mono text-zinc-500 mb-0.5">Host Desk</span>
                    <span className="text-zinc-200 font-mono tabular-nums">+251 11 681 4290</span>
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#141210] border border-white/10 p-4 flex items-start gap-3">
                  <span className="w-9 h-9 rounded-2xl bg-white/[0.06] text-[#E0A94F] flex items-center justify-center shrink-0">
                    <Mail size={16} aria-hidden="true" />
                  </span>
                  <div className="text-xs leading-relaxed">
                    <span className="block font-mono text-zinc-500 mb-0.5">Email</span>
                    <span className="text-zinc-200">reservations@ramancafe.et</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 8K Curved Lounge Architectural Photo */}
            <div className="rounded-[28px] bg-[#141210] border border-white/10 p-2.5">
              <div className="aspect-[16/10] rounded-[20px] overflow-hidden">
                <EditorialImage
                  src={HERO_MEDIA.loungeFeatureImage}
                  alt="Ethiopian guests enjoying coffee and dinner inside Raman Cafe curved walnut lounge"
                  fallbackTitle="Raman Cafe Lounge"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Sculpted Rounded Reservation Request Form */}
          <div className="lg:col-span-7 bg-[#141210] border border-white/12 rounded-[32px] p-6 sm:p-10 lg:p-11 flex flex-col justify-between">
            {bookingRef ? (
              <div className="my-auto py-8 space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-[#E0A94F]/15 border border-[#E0A94F]/40 flex items-center justify-center text-[#E0A94F]">
                  <Check size={24} />
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-[#E0A94F]">
                    Request Confirmed · Reference {bookingRef}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                    We look forward to hosting you, {guestName}.
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
                    Your {experience.toLowerCase()} request for {guests}{' '}
                    {Number(guests) === 1 ? 'guest' : 'guests'} on {date} at {timeSlot} has been
                    logged with our Debre Birhan host desk. Confirmation will be sent to {contact}.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 text-xs font-medium text-white border border-white/20 hover:border-white/40 rounded-full transition-colors cursor-pointer"
                  >
                    Make Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Rounded Experience Selector */}
                <div className="space-y-3">
                  <label className="block text-xs font-mono text-zinc-400">
                    Select Experience
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {EXPERIENCES.map((item) => {
                      const active = experience === item.type;
                      return (
                        <button
                          key={item.type}
                          type="button"
                          onClick={() => setExperience(item.type)}
                          className={`p-3.5 min-h-[48px] text-left border rounded-2xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] ${
                            active
                              ? 'bg-white text-[#090807] border-white'
                              : 'bg-[#0C0B0A] text-zinc-300 border-white/12 hover:border-white/30'
                          }`}
                        >
                          <span className="block text-xs font-semibold leading-snug">
                            {item.type}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-zinc-400">
                    {EXPERIENCES.find((e) => e.type === experience)?.detail}
                  </p>
                </div>

                {/* Guest Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="res-name" className="block text-xs font-mono text-zinc-400">
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Dawit Bekele"
                      required
                      className="w-full h-12 px-4 bg-[#0C0B0A] border border-white/12 focus:border-[#E0A94F] rounded-2xl text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="res-contact" className="block text-xs font-mono text-zinc-400">
                      Phone or Email
                    </label>
                    <input
                      id="res-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+251 911 000 000 or email"
                      required
                      className="w-full h-12 px-4 bg-[#0C0B0A] border border-white/12 focus:border-[#E0A94F] rounded-2xl text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Date & Party Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="res-date" className="block text-xs font-mono text-zinc-400">
                      Preferred Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full h-12 px-4 bg-[#0C0B0A] border border-white/12 focus:border-[#E0A94F] rounded-2xl text-sm text-white tabular-nums focus:outline-none transition-colors [color-scheme:dark]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="res-guests"
                      className="text-xs font-mono text-zinc-400 inline-flex items-center gap-1.5"
                    >
                      <Users size={13} aria-hidden="true" />
                      <span>Party Size</span>
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full h-12 px-4 bg-[#0C0B0A] border border-white/12 focus:border-[#E0A94F] rounded-2xl text-sm text-white tabular-nums focus:outline-none transition-colors cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
                        <option key={count} value={count}>
                          {count} {count === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Rounded-Full Time Slots */}
                <div className="space-y-2.5">
                  <span className="block text-xs font-mono text-zinc-400">Preferred Time (EAT)</span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`px-4 py-2.5 min-h-[40px] text-xs font-mono tabular-nums rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0A94F] ${
                            active
                              ? 'bg-[#E0A94F] text-[#090807] border-[#E0A94F] font-semibold'
                              : 'bg-[#0C0B0A] text-zinc-300 border-white/12 hover:border-white/35'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional Notes */}
                <div className="space-y-2">
                  <label htmlFor="res-notes" className="block text-xs font-mono text-zinc-400">
                    Dietary or Ceremony Notes (Optional)
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Fasting (Tsom) preference, celebration note, or specific Jebena alcove request..."
                    className="w-full p-4 bg-[#0C0B0A] border border-white/12 focus:border-[#E0A94F] rounded-2xl text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs text-red-200 bg-red-950/60 border border-red-800/60 px-4 py-3 rounded-2xl"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    No prepayment required. Host desk confirms within 30 minutes.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] text-sm font-semibold text-[#090807] bg-[#E0A94F] hover:bg-[#ECB862] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Confirm Table Request</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
