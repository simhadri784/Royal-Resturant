import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, MapPin, Sparkles, MessageSquare, Phone, Mail, User, Check, Trash2, ShieldAlert } from 'lucide-react';
import { Reservation, UserSession } from '../types';
import { DYNAMIC_TIME_SLOTS } from '../data';

interface ReservationsProps {
  session: UserSession | null;
}

export default function Reservations({ session }: ReservationsProps) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState<number>(2);
  const [seating, setSeating] = useState<'Indoor' | 'Outdoor' | 'Private Dining' | 'Bar Lounge'>('Indoor');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);

  // Load reservations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('royal_spice_reservations');
    if (saved) {
      setReservations(JSON.parse(saved));
    } else {
      // Seed some mock initial bookings for admin demonstration
      const seeds: Reservation[] = [
        {
          id: 'res-seed-1',
          name: 'Lady Beatrice Sterling',
          email: 'beatrice@sterling.com',
          phone: '+44 7700 900077',
          date: '2026-07-20',
          time: '8:00 PM',
          guests: 4,
          seating: 'Private Dining',
          specialRequests: 'Celebrating golden anniversary. Requesting private violinist and customized champagne cloche.',
          status: 'Pending',
          createdAt: new Date().toISOString()
        },
        {
          id: 'res-seed-2',
          name: 'Lord Arthur Pendelton',
          email: 'arthur@pendelton.co.uk',
          phone: '+44 7700 900142',
          date: '2026-07-19',
          time: '6:30 PM',
          guests: 2,
          seating: 'Indoor',
          specialRequests: 'Allergic to pine nuts. Please ensure kitchen awareness.',
          status: 'Confirmed',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('royal_spice_reservations', JSON.stringify(seeds));
      setReservations(seeds);
    }
  }, []);

  // Save reservations helper
  const saveReservations = (updated: Reservation[]) => {
    setReservations(updated);
    localStorage.setItem('royal_spice_reservations', JSON.stringify(updated));
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert('Please fill in all core fields to proceed with booking.');
      return;
    }

    const newRes: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      date,
      time,
      guests,
      seating,
      specialRequests,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    const updated = [newRes, ...reservations];
    saveReservations(updated);
    setActiveReservation(newRes);
    setBookingSuccess(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('7:00 PM');
    setGuests(2);
    setSeating('Indoor');
    setSpecialRequests('');
  };

  // Admin Controls
  const handleStatusChange = (id: string, newStatus: 'Confirmed' | 'Completed') => {
    const updated = reservations.map((r) => (r.id === id ? { ...r, status: newStatus } : r));
    saveReservations(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you wish to release this reservation slot?')) {
      const updated = reservations.filter((r) => r.id !== id);
      saveReservations(updated);
    }
  };

  return (
    <section id="reservations" className="py-24 bg-[#0F0F0F] font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs text-amber-500 font-mono uppercase tracking-[0.25em] font-medium block">
            ✦ Sovereign Dining Reservations
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-tight leading-tight">
            {session?.role === 'admin' ? 'Concierge Dashboard' : 'Secure Your Table'}
          </h2>
          <p className="text-gray-400 text-xs md:text-sm font-light leading-relaxed">
            {session?.role === 'admin'
              ? 'Oversee active bookings, manage salon allocations, approve guest special requests, and complete finished logs.'
              : 'Secure prime dining alcoves, customized private suites, or bar lounge placements. Walk-ins are accommodated upon availability.'}
          </p>
        </div>

        {/* ADMIN VIEW DESK */}
        {session?.role === 'admin' ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-[#121212] border border-gray-900 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <ShieldAlert className="text-amber-500" size={16} />
                <span>Log-in Session: <strong>Grand Chef Ranveer Kapoor (Concierge Mode)</strong></span>
              </div>
              <span className="text-xs text-amber-500 font-mono font-bold">
                {reservations.length} Active Bookings
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {reservations.length === 0 ? (
                <div className="text-center py-16 bg-[#121212] rounded-2xl border border-gray-900">
                  <Calendar className="text-gray-700 mx-auto mb-3" size={48} />
                  <p className="text-sm text-gray-400">No active dining reservations present.</p>
                </div>
              ) : (
                reservations.map((res) => (
                  <div
                    key={res.id}
                    className="bg-[#121212] border border-gray-950 hover:border-amber-500/20 p-5 rounded-2xl flex flex-col md:flex-row justify-between gap-5 text-left transition-all"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-serif text-base text-white font-semibold">
                          {res.name}
                        </span>
                        <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest ${
                          res.status === 'Confirmed'
                            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                            : res.status === 'Completed'
                            ? 'bg-gray-800 border border-gray-700 text-gray-400'
                            : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                        }`}>
                          {res.status}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">ID: {res.id}</span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 text-xs text-gray-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-amber-500/80" />
                          <span>{res.date} @ {res.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users size={13} className="text-amber-500/80" />
                          <span>{res.guests} Distinguished Guests</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-amber-500/80" />
                          <span>{res.seating} Zone</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone size={13} className="text-amber-500/80" />
                          <span>{res.phone}</span>
                        </div>
                      </div>

                      {res.specialRequests && (
                        <div className="bg-[#161616] border border-gray-900 rounded-xl p-3 text-xs text-gray-300 flex gap-2 items-start mt-2">
                          <MessageSquare size={14} className="text-amber-500/80 mt-0.5 shrink-0" />
                          <span><strong>Special Note:</strong> {res.specialRequests}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex md:flex-col justify-end gap-2 shrink-0">
                      {res.status === 'Pending' && (
                        <button
                          onClick={() => handleStatusChange(res.id, 'Confirmed')}
                          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-4.5 py-2 rounded-xl transition-all cursor-pointer"
                        >
                          <Check size={14} />
                          Approve Slot
                        </button>
                      )}
                      {res.status === 'Confirmed' && (
                        <button
                          onClick={() => handleStatusChange(res.id, 'Completed')}
                          className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium text-xs px-4.5 py-2 rounded-xl transition-all cursor-pointer"
                        >
                          Complete Log
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(res.id)}
                        className="flex items-center justify-center gap-1 text-red-400 hover:text-red-500 hover:bg-red-950/10 border border-transparent hover:border-red-500/10 text-xs px-4.5 py-2 rounded-xl transition-all cursor-pointer"
                      >
                        <Trash2 size={14} />
                        Release
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* STANDARD BOOKING FORM */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Form Info / Aesthetics */}
            <div className="lg:col-span-5 text-left space-y-6">
              <h3 className="font-serif text-3xl text-white tracking-tight leading-tight">
                The Sovereign <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200 italic font-medium">
                  Allocations Protocol
                </span>
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed font-light">
                To maintain our uncompromising standard of personalized gastronomy, we reserve table layouts up to 3 months in advance. Every table reservation is configured with customized linens, tailored floral designs, and sommelier consultations.
              </p>

              <div className="space-y-4 pt-4 border-t border-gray-900 text-xs text-gray-400">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    ★
                  </div>
                  <span>Smart dress code applies (jacket optional but preferred)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
                    ✦
                  </div>
                  <span>Children under 10 are welcome in Private Suites</span>
                </div>
              </div>
            </div>

            {/* Right Column: Reservation Form */}
            <form
              onSubmit={handleBook}
              className="lg:col-span-7 bg-[#121212] border border-gray-900 rounded-2xl p-6.5 md:p-8 space-y-5 shadow-2xl relative"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Guest Name */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Your Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <User size={14} />
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Lady Penelope Sterling"
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <Mail size={14} />
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="penelope@estate.com"
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Contact Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <Phone size={14} />
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 7700 900077"
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Reservation Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <Calendar size={14} />
                    </span>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Guests */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Guests Count</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <Users size={14} />
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                        <option key={num} value={num}>{num} Diner{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Seating Area */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Salon Allocation</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <MapPin size={14} />
                    </span>
                    <select
                      value={seating}
                      onChange={(e) => setSeating(e.target.value as any)}
                      className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all appearance-none"
                    >
                      <option value="Indoor">Gilded Main Salon</option>
                      <option value="Outdoor">Starlit Terrace</option>
                      <option value="Private Dining">Imperial Sovereign Suite</option>
                      <option value="Bar Lounge">Sommelier Cellar Lounge</option>
                    </select>
                  </div>
                </div>

                {/* Time picker */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5 text-left">Preferred Time</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 px-4 text-xs text-white outline-none transition-all appearance-none text-left"
                  >
                    {DYNAMIC_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 text-left">Special Requests / Allergies</label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Request customized dietary menus, chocolate plaque scripting, or live harp service..."
                  className="w-full h-20 bg-[#0B0B0B] border border-gray-800 focus:border-amber-500/60 rounded-xl p-3 text-xs text-white placeholder-gray-650 outline-none transition-all resize-none font-sans"
                />
              </div>

              {/* Submission actions */}
              <div className="grid grid-cols-2 gap-4 pt-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-[#161616] border border-gray-800 hover:border-gray-700 text-gray-400 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Reset Form
                </button>
                <button
                  type="submit"
                  className="relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-3 text-xs font-semibold uppercase tracking-wider text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Sparkles size={13} className="animate-pulse" />
                  Reserve Table
                </button>
              </div>
            </form>
          </div>
        )}

      </div>

      {/* Booking Success Modal */}
      <AnimatePresence>
        {bookingSuccess && activeReservation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => setBookingSuccess(false)}
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md bg-[#0F0F0F] border border-amber-500/25 rounded-2xl p-8 shadow-2xl text-center"
            >
              <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center rounded-full mx-auto mb-5 animate-pulse">
                <Check size={28} />
              </div>

              <h3 className="font-serif text-3xl text-white tracking-wide">Reservation Requested</h3>
              <p className="text-xs text-amber-500 font-mono tracking-widest uppercase mt-1">
                Allocated pending approval
              </p>

              <div className="bg-[#121212] border border-gray-900 rounded-xl p-4.5 text-left text-xs text-gray-300 space-y-2 mt-6">
                <div>
                  <span className="text-gray-500 block uppercase text-[9px] font-mono">Diner</span>
                  <span className="font-medium text-white">{activeReservation.name}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-500 block uppercase text-[9px] font-mono">Date & Time</span>
                    <span className="font-medium text-white">{activeReservation.date} @ {activeReservation.time}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase text-[9px] font-mono">Seat placement</span>
                    <span className="font-medium text-white">{activeReservation.seating}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-400 leading-relaxed font-sans mt-5">
                A digital butler receipt is dispatched to <strong>{activeReservation.email}</strong>. Our Head Sommelier will connect to confirm requirements.
              </p>

              <button
                onClick={() => setBookingSuccess(false)}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 text-black py-3 rounded-xl font-semibold text-xs uppercase tracking-widest mt-6 cursor-pointer"
              >
                Dismiss Protocols
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
