/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, CheckCircle, ShieldAlert, Sparkles, Key, ShieldCheck } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserType, token: string) => void;
  theme: 'dark' | 'light';
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, theme }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/login'; // both route through our auto-register/login helper
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Authentication failed');

      if (!isLogin) {
        setSuccessMsg('Account created! Email verification link sent to ' + email);
        setTimeout(() => {
          onAuthSuccess(data.user, data.token);
          onClose();
        }, 1500);
      } else {
        onAuthSuccess(data.user, data.token);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (roleEmail: string) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: roleEmail, password: 'password123' })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      onAuthSuccess(data.user, data.token);
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 180 }}
        className={`relative w-full max-w-lg overflow-hidden rounded-2xl border ${
          isDark 
            ? 'bg-royal-card border-white/10 text-white gold-glow' 
            : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
        }`}
      >
        {/* Glow Element */}
        <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-gold-500/10 blur-3xl pulse-glow pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
            isDark ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-500 hover:text-slate-900'
          }`}
        >
          <X size={18} />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-gold-500/10 text-gold-500 mb-3">
              <Sparkles size={24} />
            </div>
            <h3 className="font-serif text-3xl tracking-wide font-semibold">
              {isLogin ? 'Welcome back to Raman Cafe' : 'Discover Raman Cafe'}
            </h3>
            <p className={`text-sm mt-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {isLogin ? 'Enter your details to access our highland culinary workspace' : 'Register to unlock premium tables and seasonal coffee specials'}
            </p>
          </div>

          {/* Error and Success Indicators */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2"
              >
                <ShieldAlert size={16} />
                <span>{error}</span>
              </motion.div>
            )}
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2"
              >
                <CheckCircle size={16} />
                <span>{successMsg}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-medium tracking-wider uppercase opacity-80">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-slate-500" size={16} />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Duke of Wellington"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm border focus:outline-none transition-colors ${
                      isDark 
                        ? 'bg-black/40 border-white/10 text-white focus:border-gold-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-950 focus:border-gold-500'
                    }`}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium tracking-wider uppercase opacity-80">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@luxury.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm border focus:outline-none transition-colors ${
                    isDark 
                      ? 'bg-black/40 border-white/10 text-white focus:border-gold-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-950 focus:border-gold-500'
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium tracking-wider uppercase opacity-80">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-lg text-sm border focus:outline-none transition-colors ${
                    isDark 
                      ? 'bg-black/40 border-white/10 text-white focus:border-gold-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-950 focus:border-gold-500'
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-medium rounded-lg text-sm transition-all duration-300 shadow-lg shadow-gold-500/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Key size={16} />
                  <span>{isLogin ? 'Unlock Account' : 'Verify & Join'}</span>
                </>
              )}
            </button>
          </form>

          {/* Toggle Login/Signup */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setSuccessMsg('');
              }}
              className="text-xs font-medium text-gold-500 hover:text-gold-400 transition-colors"
            >
              {isLogin ? 'Create an elegant new account' : 'Already have access? Log in'}
            </button>
          </div>

          {/* Quick Demo Credentials Header */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className={`w-full border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className={`px-2 px-3 rounded-full border text-xs font-semibold tracking-wider flex items-center gap-1 ${
                isDark ? 'bg-royal-card border-white/10 text-gold-400' : 'bg-white border-slate-200 text-gold-600'
              }`}>
                <ShieldCheck size={12} /> Instant Luxury Role Demo Access
              </span>
            </div>
          </div>

          {/* Quick Demo Roles Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('admin@aurelia.com')}
              className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                isDark 
                  ? 'bg-slate-900/60 border-white/5 hover:border-gold-500/40 text-slate-300' 
                  : 'bg-slate-50 border-slate-200 hover:border-gold-500/40 text-slate-700 shadow-sm'
              }`}
            >
              💼 <span className="font-bold text-gold-500">Admin</span> Panel
              <span className="block text-[10px] opacity-60">Alexander Sterling</span>
            </button>
            <button
              onClick={() => handleQuickLogin('chef@aurelia.com')}
              className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                isDark 
                  ? 'bg-slate-900/60 border-white/5 hover:border-gold-500/40 text-slate-300' 
                  : 'bg-slate-50 border-slate-200 hover:border-gold-500/40 text-slate-700 shadow-sm'
              }`}
            >
              👨‍🍳 <span className="font-bold text-gold-500">Chef</span> Kitchen
              <span className="block text-[10px] opacity-60">Chef Michel Roux</span>
            </button>
            <button
              onClick={() => handleQuickLogin('waiter@aurelia.com')}
              className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                isDark 
                  ? 'bg-slate-900/60 border-white/5 hover:border-gold-500/40 text-slate-300' 
                  : 'bg-slate-50 border-slate-200 hover:border-gold-500/40 text-slate-700 shadow-sm'
              }`}
            >
              🤵 <span className="font-bold text-gold-500">Waiter</span> Service
              <span className="block text-[10px] opacity-60">Jean-Luc Belmont</span>
            </button>
            <button
              onClick={() => handleQuickLogin('owner@aurelia.com')}
              className={`py-2 px-3 rounded-lg text-xs font-medium border text-left transition-all hover:scale-[1.02] cursor-pointer ${
                isDark 
                  ? 'bg-slate-900/60 border-white/5 hover:border-gold-500/40 text-slate-300' 
                  : 'bg-slate-50 border-slate-200 hover:border-gold-500/40 text-slate-700 shadow-sm'
              }`}
            >
              👑 <span className="font-bold text-gold-500">Owner</span> Analytics
              <span className="block text-[10px] opacity-60">Charles D’Avenant</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
