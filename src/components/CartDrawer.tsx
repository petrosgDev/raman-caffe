/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Ticket, MapPin, CreditCard, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CartItem, MenuItem, User, Order } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  user: User | null;
  onOpenAuth: () => void;
  onOrderPlaced: (order: Order) => void;
  theme: 'dark' | 'light';
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  user,
  onOpenAuth,
  onOrderPlaced,
  theme
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  
  const [address, setAddress] = useState('Penthouse 14, 5th Avenue Tower, Manhattan NY');
  const [tableNumber, setTableNumber] = useState<number | undefined>(undefined);
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'btc'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const discount = appliedCoupon ? Math.round((subtotal * appliedCoupon.discountPercent) / 100) : 0;
  const tax = Math.round((subtotal - discount) * 0.08); // 8% sales tax
  const total = subtotal - discount + tax;

  const handleApplyCoupon = async () => {
    setCouponError('');
    setCouponSuccess('');
    if (!couponCode) return;

    try {
      const response = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, spend: subtotal })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Invalid Coupon Code');
      }

      setAppliedCoupon({
        code: data.code,
        discountPercent: data.discountPercent
      });
      setCouponSuccess(`Exquisite Selection! ${data.discountPercent}% Off Applied successfully!`);
    } catch (err: any) {
      setCouponError(err.message || 'Error checking coupon.');
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      onOpenAuth();
      return;
    }

    if (cart.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderItems = cart.map(item => ({
        menuItemId: item.menuItem.id,
        name: item.menuItem.name,
        price: item.menuItem.price,
        quantity: item.quantity
      }));

      const orderData = {
        userId: user.id,
        userName: user.name,
        items: orderItems,
        subtotal,
        discount,
        tax,
        total,
        couponCode: appliedCoupon?.code,
        status: 'pending' as const,
        paymentStatus: 'paid' as const, // checkout auto-clears sandbox card payment
        tableNumber,
        notes: `${address ? `Delivery: ${address}. ` : ''}${orderNotes}`
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order: orderData,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });

      if (!response.ok) {
        throw new Error('Could not register order details');
      }

      const createdOrder = await response.json();
      onOrderPlaced(createdOrder);
      
      // Clean states
      onClearCart();
      setAppliedCoupon(null);
      setCouponCode('');
      setCouponSuccess('');
      onClose();
    } catch (e) {
      console.error('Checkout failed', e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Drawer Overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 220 }}
          className={`w-screen max-w-md flex flex-col justify-between border-l h-full ${
            isDark ? 'bg-royal-card border-white/10 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
          }`}
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-gold-500" />
              <h3 className="font-serif text-xl tracking-wide font-semibold">Your Gourmet Selection</h3>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${
                isDark ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-100 text-slate-600 hover:text-slate-950'
              }`}
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart Content scrollable area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-24 space-y-4">
                <span className="text-4xl block">🧺</span>
                <h4 className="font-serif text-lg tracking-wide font-medium">Your basket is pristine</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Add premium selection entrees, sizzling tibs, and highland beverages.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.menuItem.id}
                    className={`p-4 rounded-xl border flex gap-4 ${
                      isDark ? 'bg-black/20 border-white/5' : 'bg-slate-50 border-slate-100 shadow-sm'
                    }`}
                  >
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 flex flex-col justify-between text-xs">
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="font-medium text-sm leading-tight">{item.menuItem.name}</h4>
                          <span className="text-[10px] text-gold-500 uppercase tracking-widest">{item.menuItem.category}</span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.menuItem.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {item.selectedNotes && (
                        <p className="text-[10px] italic text-gold-400/80 mb-1 leading-tight">
                          Note: {item.selectedNotes}
                        </p>
                      )}

                      <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
                        <span className="font-semibold text-gold-500">{item.menuItem.price * item.quantity} ETB</span>
                        
                        {/* Quantity managers */}
                        <div className="flex items-center gap-2 border border-white/10 rounded-full px-2 py-0.5 bg-black/40">
                          <button
                            onClick={() => onUpdateQty(item.menuItem.id, -1)}
                            className="p-1 hover:text-gold-500 transition-colors"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="font-mono text-xs">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQty(item.menuItem.id, 1)}
                            className="p-1 hover:text-gold-500 transition-colors"
                          >
                            <Plus size={10} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {cart.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-white/5">
                {/* Coupon Code Panel */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Apply Invitation/Coupon</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Ticket className="absolute left-3 top-2.5 text-slate-400" size={14} />
                      <input
                        type="text"
                        placeholder="Try RAMAN15 or DEBRE20"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none uppercase ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>
                    <button
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 bg-gradient-to-r from-gold-600 to-gold-500 text-white text-xs font-semibold rounded-lg hover:from-gold-500 transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  
                  {couponError && (
                    <span className="text-[10px] text-red-500 flex items-center gap-1 mt-1">
                      <ShieldAlert size={10} /> {couponError}
                    </span>
                  )}
                  {couponSuccess && (
                    <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
                      <CheckCircle2 size={10} /> {couponSuccess}
                    </span>
                  )}
                </div>

                {/* Delivery details */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Highland Delivery Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 text-slate-400" size={14} />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full pl-9 pr-3 py-2 text-xs rounded-lg border focus:outline-none ${
                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>
                </div>

                {/* Table details alternative */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Are you currently seated? (Table order)</label>
                  <select
                    value={tableNumber || ''}
                    onChange={(e) => setTableNumber(e.target.value ? parseInt(e.target.value) : undefined)}
                    className={`w-full px-3 py-2 text-xs rounded-lg border focus:outline-none ${
                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <option value="" className="text-black">No, deliver to my address</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i} value={i + 1} className="text-black">Yes, Seated at Table {i + 1}</option>
                    ))}
                  </select>
                </div>

                {/* Billing Notes */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Traditional Chef Handover Notes</label>
                  <textarea
                    placeholder="E.g., Extra hot mitmita, clean serving dish..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    rows={2}
                    className={`w-full px-3 py-2 text-xs rounded-lg border focus:outline-none resize-none ${
                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* Payment selectors */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Secured Payment Sandbox</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`py-2 px-3 rounded-lg border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                          : isDark ? 'border-white/5 bg-black/40 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      <CreditCard size={14} />
                      <span className="text-[8px] font-semibold uppercase">Credit Card</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('apple')}
                      className={`py-2 px-3 rounded-lg border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                        paymentMethod === 'apple'
                          ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                          : isDark ? 'border-white/5 bg-black/40 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      <Sparkles size={14} />
                      <span className="text-[8px] font-semibold uppercase">Apple Pay</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('btc')}
                      className={`py-2 px-3 rounded-lg border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                        paymentMethod === 'btc'
                          ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                          : isDark ? 'border-white/5 bg-black/40 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      🔒
                      <span className="text-[8px] font-semibold uppercase">Gold Crypto</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Checkout Totals Summary & Submit */}
          {cart.length > 0 && (
            <div className={`p-6 border-t space-y-4 ${isDark ? 'bg-black/40 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Highland Subtotal</span>
                  <span className="font-semibold">{subtotal} ETB</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Highland Invitation ({appliedCoupon.code})</span>
                    <span className="font-semibold">-{discount} ETB</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>Raman Care & Sales Tax (8%)</span>
                  <span className="font-semibold">{tax} ETB</span>
                </div>
                <div className="flex justify-between text-base font-serif border-t border-white/5 pt-2">
                  <span className="font-medium">Total Bill</span>
                  <span className="font-bold text-gold-500">{total} ETB</span>
                </div>
              </div>

              {!user ? (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="w-full py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold rounded-xl text-sm transition-all cursor-pointer text-center block"
                >
                  Authenticate to Dispatch Orders
                </button>
              ) : (
                <button
                  onClick={handleCheckout}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-white font-bold rounded-xl text-sm transition-all shadow-xl shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Sparkles size={16} />
                      <span>Authenticate Order & Checkout</span>
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
