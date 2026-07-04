/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, MessageSquare, Compass, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { DiningTable, Reservation, User } from '../types';

interface ReservationSectionProps {
  user: User | null;
  onOpenAuth: () => void;
  onAddReservation: (res: Omit<Reservation, 'id' | 'createdAt'>) => void;
  theme: 'dark' | 'light';
}

export default function ReservationSection({ user, onOpenAuth, onAddReservation, theme }: ReservationSectionProps) {
  const [tables, setTables] = useState<DiningTable[]>([]);
  const [guestsCount, setGuestsCount] = useState(2);
  const [date, setDate] = useState('2026-07-04');
  const [time, setTime] = useState('19:00');
  const [specialRequests, setSpecialRequests] = useState('');
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Synchronize user name/email if logged in
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Fetch dining tables status on load
  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const response = await fetch('/api/tables');
      if (response.ok) {
        const data = await response.json();
        setTables(data);
      }
    } catch (e) {
      console.error('Error fetching tables mapping:', e);
    }
  };

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccess(false);

    if (!user) {
      onOpenAuth();
      return;
    }

    if (!selectedTable) {
      setErrorMsg('Please select an exquisite table from the interactive visual map.');
      return;
    }

    // Check table capacity
    const tableObj = tables.find(t => t.number === selectedTable);
    if (tableObj && tableObj.capacity < guestsCount) {
      setErrorMsg(`Table ${selectedTable} has a luxury capacity of ${tableObj.capacity} guests. Please select a larger table.`);
      return;
    }

    setLoading(true);

    try {
      const reservationData = {
        userId: user.id,
        userName: name || user.name,
        userEmail: email || user.email,
        tableNumber: selectedTable,
        guestsCount,
        date,
        time,
        status: 'pending' as const,
        specialRequests
      };

      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reservation: reservationData,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to submit reservation');
      }

      const createdRes = await response.json();
      onAddReservation(createdRes);

      // Instantly refresh tables mapping
      fetchTables();
      
      setSuccess(true);
      // Reset form variables
      setSpecialRequests('');
      setSelectedTable(null);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create reservation.');
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <section className={`py-24 relative overflow-hidden ${isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs text-gold-500 tracking-widest uppercase">Bespoke Table Placement</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light">
            Secure Your <span className="font-semibold italic text-gold-500">Exquisite Table</span>
          </h2>
          <p className={`text-sm leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Select your precise dining spot visually using our real-time interactive architectural floor plan. 
            Enjoy custom requests, ambient lighting controls, and dedicated waiter assignments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Reservation Form Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-8 rounded-2xl border ${
              isDark ? 'bg-royal-card border-white/5 gold-glow' : 'bg-white border-slate-200 shadow-xl'
            }`}>
              <h3 className="font-serif text-2xl font-medium tracking-wide mb-6">Reservation Spec sheet</h3>

              <AnimatePresence mode="wait">
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs space-y-2"
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <CheckCircle2 size={16} />
                      <span>Bespoke Reservation Placed!</span>
                    </div>
                    <p className="opacity-90">
                      Your table reservation has been logged into our butler registry. An confirmation code has been dispatched to {email}.
                    </p>
                  </motion.div>
                )}

                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2"
                  >
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleBook} className="space-y-4 text-xs">
                {/* Visual feedback of selected table */}
                <div className={`p-4 rounded-xl border flex items-center justify-between ${
                  selectedTable 
                    ? 'border-gold-500 bg-gold-500/5 text-gold-400' 
                    : isDark ? 'border-white/5 bg-black/40 text-slate-400' : 'border-slate-100 bg-slate-50 text-slate-500'
                }`}>
                  <span className="font-medium">Selected Visual Spot:</span>
                  <span className="font-mono font-bold text-sm">
                    {selectedTable ? `Table ${selectedTable} (Capacity: ${tables.find(t => t.number === selectedTable)?.capacity} pax)` : 'None selected'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Date Picker */}
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider text-slate-400">Dining Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-slate-500" size={14} />
                      <input
                        type="date"
                        required
                        value={date}
                        min="2026-07-04"
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-lg border focus:outline-none transition-colors ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Time Picker */}
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider text-slate-400">Dining Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 text-slate-500" size={14} />
                      <input
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-lg border focus:outline-none transition-colors ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Guests count */}
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider text-slate-400">Guests Count</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 text-slate-500" size={14} />
                      <select
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-lg border focus:outline-none transition-colors appearance-none ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                          <option key={n} value={n} className="text-black">{n} Guests</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dedicated Butler note */}
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider text-slate-400">Table Service</label>
                    <div className="relative">
                      <ShieldCheck className="absolute left-3 top-3 text-gold-500" size={14} />
                      <input
                        type="text"
                        disabled
                        value="Private Butler Assigned"
                        className={`w-full pl-9 pr-3 py-2.5 rounded-lg border font-medium ${
                          isDark ? 'bg-black/20 border-white/5 text-gold-500' : 'bg-slate-100 border-slate-100 text-gold-600'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Special requests */}
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider text-slate-400">Special Requests / Occasion</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-slate-500" size={14} />
                    <textarea
                      placeholder="E.g., Celebrating golden anniversary. No walnuts. Intimate corner desk preferred..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      rows={3}
                      className={`w-full pl-9 pr-3 py-2.5 rounded-lg border focus:outline-none transition-colors resize-none ${
                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                {/* Button Action */}
                {!user ? (
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="w-full py-4 mt-4 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl font-semibold transition-all cursor-pointer text-center text-white"
                  >
                    Authenticate to Reserve Table
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 mt-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <ShieldCheck size={16} />
                        <span>Confirm Salon Placement</span>
                      </>
                    )}
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* Right Block: Live Architectural Visual Map Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className={`p-8 rounded-2xl border flex flex-col h-full justify-between ${
              isDark ? 'bg-black/30 border-white/5' : 'bg-slate-100 border-slate-200'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="font-serif text-lg tracking-wide font-medium">Bespoke Dining Floor Plan</h4>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block mt-1">Tap a salon table to coordinate placement</span>
                  </div>
                  
                  {/* Small legends indicators */}
                  <div className="flex items-center gap-3 text-[10px]">
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span>Available</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                      <span>Booked</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                      <span>Selected</span>
                    </div>
                  </div>
                </div>

                {/* 2D Grid Representation of Raman Highland Lounge */}
                <div className="grid grid-cols-3 gap-6 py-6 border-y border-white/5 my-4">
                  {tables.map((table) => {
                    const isSelected = selectedTable === table.number;
                    const isOccupied = table.status === 'occupied' || table.status === 'billing';
                    
                    return (
                      <motion.button
                        key={table.number}
                        type="button"
                        whileHover={!isOccupied ? { scale: 1.05 } : {}}
                        whileTap={!isOccupied ? { scale: 0.95 } : {}}
                        onClick={() => {
                          if (!isOccupied) setSelectedTable(table.number);
                        }}
                        className={`aspect-video rounded-xl p-3 flex flex-col justify-between text-left border relative transition-all cursor-pointer select-none ${
                          isOccupied
                            ? isDark ? 'bg-slate-900/40 border-white/5 text-slate-600' : 'bg-slate-200/50 border-slate-300 text-slate-400'
                            : isSelected
                              ? 'border-gold-500 bg-gold-500/10 text-gold-400 shadow-md shadow-gold-500/10'
                              : isDark
                                ? 'bg-white/5 border-white/10 hover:border-gold-500/40 text-slate-300'
                                : 'bg-white border-slate-300 hover:border-gold-500/40 text-slate-700 shadow-sm'
                        }`}
                        disabled={isOccupied}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="font-mono font-bold text-xs">Table {table.number}</span>
                          <span className={`w-2 h-2 rounded-full ${
                            isOccupied ? 'bg-slate-600' : isSelected ? 'bg-gold-500' : 'bg-emerald-500'
                          }`} />
                        </div>
                        
                        <div className="flex justify-between items-end w-full">
                          <span className="text-[9px] opacity-60 uppercase tracking-wider">Lounge</span>
                          <span className="text-[11px] font-semibold">{table.capacity} Pax</span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Kitchen entrance / exit architectural notations */}
              <div className="flex justify-between text-[9px] tracking-widest uppercase opacity-40 font-mono pt-4">
                <span>◀ Grand Entrance Salon</span>
                <span>Chef Kitchen Entry ▶</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
