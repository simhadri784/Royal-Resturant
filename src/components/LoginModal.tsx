import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { UserSession } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (session: UserSession) => void;
}

export default function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all required fields.');
      return;
    }

    // Direct mock session creation with realistic transitions
    const session: UserSession = {
      id: Math.random().toString(36).substr(2, 9),
      name: isSignUp ? name : (isAdminMode ? 'Maître d’ Ranveer' : email.split('@')[0]),
      email: email,
      role: isAdminMode ? 'admin' : 'customer'
    };

    onLoginSuccess(session);
    onClose();
  };

  const handleAdminToggle = () => {
    setIsAdminMode(!isAdminMode);
    if (!isAdminMode) {
      setEmail('concierge@royalspice.com');
      setPassword('royalspiceadmin');
      setIsSignUp(false);
    } else {
      setEmail('');
      setPassword('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-amber-500/20 bg-[#0F0F0F]/95 p-8 shadow-2xl shadow-amber-500/5 backdrop-blur-xl"
          >
            {/* Top gold glowing ambient border */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-amber-500 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <h3 className="font-serif text-3xl tracking-wide text-white">
                {isSignUp ? 'Join the Sovereign' : 'The Inner Circle'}
              </h3>
              <p className="text-xs text-amber-500/80 mt-1 font-sans tracking-widest uppercase">
                {isAdminMode ? 'Staff Concierge Portal' : 'Royal Spice Fine Dining Access'}
              </p>
            </div>

            {error && (
              <div className="mb-4 text-xs text-red-400 bg-red-950/30 border border-red-500/20 p-3 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              {isSignUp && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Full Name</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                      <User size={16} />
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Lord Sterling"
                      className="w-full bg-[#161616] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs text-gray-400 mb-1">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="guest@royalspice.com"
                    className="w-full bg-[#161616] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs text-gray-400">Password</label>
                  {!isSignUp && (
                    <button
                      type="button"
                      className="text-[10px] text-amber-500/80 hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-amber-500/60">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#161616] border border-gray-800 focus:border-amber-500/60 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 relative overflow-hidden rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 py-3 text-sm font-semibold text-black shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSignUp ? <UserPlus size={18} /> : <LogIn size={18} />}
                  {isSignUp ? 'Create Elite Profile' : (isAdminMode ? 'Enter Concierge Control' : 'Enter the Sanctuary')}
                </span>
              </button>
            </form>

            <div className="mt-6 flex flex-col gap-3 text-center border-t border-gray-900 pt-4 text-xs">
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-gray-400 hover:text-amber-500 transition-colors"
              >
                {isSignUp ? 'Already a patron? Sign In' : 'New to Royal Spice? Create an account'}
              </button>

              <button
                onClick={handleAdminToggle}
                className="text-amber-500/60 hover:text-amber-500 text-[11px] flex items-center justify-center gap-1.5 transition-colors font-mono"
              >
                <Sparkles size={12} />
                {isAdminMode ? 'Switch to Guest Login' : 'Switch to Staff Admin Mode'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
