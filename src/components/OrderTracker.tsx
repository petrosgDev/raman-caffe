/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, CheckCircle2, ShieldCheck, Flame, Compass, HelpCircle, PhoneCall, Gift } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  order: Order | null;
  onClearActiveOrder: () => void;
  theme: 'dark' | 'light';
}

export default function OrderTracker({ order, onClearActiveOrder, theme }: OrderTrackerProps) {
  const [liveStatus, setLiveStatus] = useState<Order['status']>('pending');

  // Interactive live state simulator
  useEffect(() => {
    if (!order) return;
    setLiveStatus(order.status);

    // If order was newly placed, simulate live cooking advancements
    if (order.status === 'pending') {
      const timer1 = setTimeout(() => {
        setLiveStatus('cooking');
        updateBackendStatus(order.id, 'cooking');
      }, 7000);

      const timer2 = setTimeout(() => {
        setLiveStatus('ready');
        updateBackendStatus(order.id, 'ready');
      }, 16000);

      const timer3 = setTimeout(() => {
        setLiveStatus('delivered');
        updateBackendStatus(order.id, 'delivered');
      }, 26000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [order]);

  const updateBackendStatus = async (orderId: string, status: Order['status']) => {
    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          userId: 'usr-admin',
          userName: 'System Auto-Advance',
          userRole: 'admin'
        })
      });
    } catch (e) {
      console.error('Error updating live order tracker status:', e);
    }
  };

  if (!order) return null;

  const steps = [
    { label: 'Pending Verification', key: 'pending', desc: 'Our head butler is validating ingredients and seating arrangements.' },
    { label: 'Chef Cooking', key: 'cooking', desc: 'Culinary scholars are Poaching, searing, and plating your custom requests.' },
    { label: 'Plated & Ready', key: 'ready', desc: 'Your selection has passed temperature reviews and is in presentation wrap.' },
    { label: 'Handed Over & Delivered', key: 'delivered', desc: 'Dispatched to your table or penthouse via our white-glove courier.' }
  ];

  const getStepIndex = (status: Order['status']) => {
    if (status === 'pending') return 0;
    if (status === 'cooking') return 1;
    if (status === 'ready') return 2;
    if (status === 'delivered') return 3;
    return 0;
  };

  const currentStepIdx = getStepIndex(liveStatus);
  const isDark = theme === 'dark';

  return (
    <div className={`p-8 rounded-2xl border ${
      isDark ? 'bg-royal-card border-white/5 gold-glow' : 'bg-white border-slate-200 shadow-2xl'
    }`}>
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-white/5 text-xs">
        <div>
          <span className="font-mono text-gold-500 uppercase tracking-widest font-semibold block mb-1">Live Order Coffee Hub</span>
          <h3 className="font-serif text-2xl font-bold tracking-wide">Track Selection {order.id}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className={`px-3 py-1.5 rounded-lg border font-mono font-bold capitalize ${
            liveStatus === 'delivered'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              : 'bg-gold-500/10 border-gold-500/20 text-gold-500 animate-pulse'
          }`}>
            Status: {liveStatus === 'pending' ? 'Verifying' : liveStatus}
          </span>
          <button
            onClick={onClearActiveOrder}
            className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer font-semibold ${
              isDark ? 'border-white/10 hover:bg-white/5 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}
          >
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side: Order items outline */}
        <div className="lg:col-span-4 space-y-4">
          <div className={`p-5 rounded-xl ${isDark ? 'bg-black/30' : 'bg-slate-50'}`}>
            <h4 className="font-serif text-base tracking-wide font-medium mb-3">Order Specs</h4>
            <div className="space-y-2 text-xs">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="opacity-80 font-mono text-[11px]">{item.quantity}x {item.name}</span>
                  <span className="font-bold">{item.price * item.quantity} ETB</span>
                </div>
              ))}
              <div className="border-t border-white/5 pt-2 flex justify-between font-serif font-bold text-sm text-gold-500">
                <span>Grand Total</span>
                <span>{order.total} ETB</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[11px]">
            <span className="text-slate-400 uppercase tracking-wider block font-semibold">Special Instructions</span>
            <p className="opacity-80 italic leading-relaxed">
              {order.notes || 'None specified. Cooked standard premium style.'}
            </p>
          </div>

          {/* Quick Actions buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button className={`p-2.5 rounded-lg border text-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
              isDark ? 'border-white/5 hover:bg-white/5 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}>
              <PhoneCall size={12} className="text-gold-500" />
              <span>Call Waiter</span>
            </button>
            <button className={`p-2.5 rounded-lg border text-[10px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
              isDark ? 'border-white/5 hover:bg-white/5 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}>
              <Gift size={12} className="text-gold-500" />
              <span>Request Gift</span>
            </button>
          </div>
        </div>

        {/* Right Side: Vertical/Horizontal Timeline steps */}
        <div className="lg:col-span-8">
          <div className="space-y-6 relative pl-6 border-l border-white/10 ml-3">
            {steps.map((step, idx) => {
              const isActive = idx <= currentStepIdx;
              const isCurrent = idx === currentStepIdx;

              return (
                <div key={step.key} className="relative space-y-1.5">
                  {/* Circle Indicator pin */}
                  <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 transition-all ${
                    isCurrent 
                      ? 'bg-gold-500 border-gold-500 gold-glow scale-125' 
                      : isActive 
                        ? 'bg-gold-500/80 border-gold-500/80' 
                        : isDark ? 'bg-slate-900 border-white/10' : 'bg-slate-200 border-slate-300'
                  }`} />

                  {/* Text Details */}
                  <div className="flex items-center gap-2">
                    <h5 className={`font-serif text-sm tracking-wide font-medium ${
                      isCurrent ? 'text-gold-500 font-bold' : isActive ? 'opacity-90' : 'opacity-40'
                    }`}>
                      {step.label}
                    </h5>
                    {isCurrent && (
                      <span className="text-[9px] uppercase tracking-wider font-mono text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded animate-pulse">
                        In Progress
                      </span>
                    )}
                  </div>
                  
                  <p className={`text-xs leading-relaxed font-light ${
                    isActive ? isDark ? 'text-slate-300' : 'text-slate-600' : 'opacity-30'
                  }`}>
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
