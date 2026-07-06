/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert, Settings, Clipboard, LogIn, ChefHat, UserCheck, BarChart3, TrendingUp, Users,
  Plus, Trash2, Calendar, FileText, ShoppingCart, RefreshCw, Send, CheckCircle2, Check, X, Bell, Pencil
} from 'lucide-react';
import { User, MenuItem, Order, Reservation, DiningTable, AuditLog } from '../types';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  menuItems: MenuItem[];
  onRefreshMenu: () => void;
  theme: 'dark' | 'light';
}

export default function DashboardLayout({ user, onLogout, menuItems, onRefreshMenu, theme }: DashboardLayoutProps) {
  const [activeTab, setActiveTab] = useState<'admin' | 'chef' | 'waiter' | 'owner'>('admin');
  
  // Data States
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [tables, setTables] = useState<DiningTable[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [ownerStats, setOwnerStats] = useState<any>(null);

  // Admin New Dish Form State
  const [newDish, setNewDish] = useState({
    name: '',
    description: '',
    price: 35,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    prepTime: 15,
    calories: 450,
    ingredients: 'Fresh, Premium',
    allergens: '',
    isChefSpecial: false,
    isPopular: false
  });

  // Waiter Manual Order State
  const [waiterTable, setWaiterTable] = useState(1);
  const [waiterDishId, setWaiterDishId] = useState('');
  const [waiterQty, setWaiterQty] = useState(1);
  const [waiterNotes, setWaiterNotes] = useState('');

  // Chef inventory requests
  const [inventoryRequests, setInventoryRequests] = useState<string[]>([
    'A5 Wagyu Ribeye restocking (30kg requested)',
    'Umbrian Black Truffles express dispatch (2kg requested)'
  ]);
  const [newInvReq, setNewInvReq] = useState('');

  // Editing states to support "make everything editable by admin"
  const [editingDishId, setEditingDishId] = useState<string | null>(null);
  const [editingResId, setEditingResId] = useState<string | null>(null);
  const [editingResFields, setEditingResFields] = useState<Partial<Reservation>>({});
  const [editingTableNumber, setEditingTableNumber] = useState<number | null>(null);
  const [editingTableCapacity, setEditingTableCapacity] = useState<number>(4);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [editingOrderFields, setEditingOrderFields] = useState<Partial<Order>>({});

  const [notif, setNotif] = useState('');

  // Dynamic initialization based on logged-in user role
  useEffect(() => {
    if (user.role === 'admin') setActiveTab('admin');
    else if (user.role === 'chef') setActiveTab('chef');
    else if (user.role === 'waiter') setActiveTab('waiter');
    else if (user.role === 'owner') setActiveTab('owner');
  }, [user]);

  // Synchronous initial fetching of admin data
  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 6000); // Poll dashboard data
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch Orders
      const resOrders = await fetch('/api/orders');
      if (resOrders.ok) setOrders(await resOrders.json());

      // Fetch Reservations
      const resRes = await fetch('/api/reservations');
      if (resRes.ok) setReservations(await resRes.json());

      // Fetch Tables
      const resTables = await fetch('/api/tables');
      if (resTables.ok) setTables(await resTables.json());

      // Fetch Audit Logs
      const resLogs = await fetch('/api/logs');
      if (resLogs.ok) setAuditLogs(await resLogs.json());

      // Fetch Owner Analytics
      const resOwner = await fetch('/api/owner/analytics');
      if (resOwner.ok) setOwnerStats(await resOwner.json());
    } catch (e) {
      console.error('Error fetching dashboard states:', e);
    }
  };

  const showNotification = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(''), 3000);
  };

  // --- ACTIONS ---

  // Admin Actions
  const handleStartEditDish = (item: MenuItem) => {
    setEditingDishId(item.id);
    setNewDish({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      prepTime: item.prepTime || 15,
      calories: item.calories || 450,
      ingredients: item.ingredients ? item.ingredients.join(', ') : 'Fresh, Premium',
      allergens: item.allergens ? item.allergens.join(', ') : '',
      isChefSpecial: item.isChefSpecial || false,
      isPopular: item.isPopular || false
    });
  };

  const handleCancelEditDish = () => {
    setEditingDishId(null);
    setNewDish({
      name: '',
      description: '',
      price: 35,
      category: 'Mains',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      prepTime: 15,
      calories: 450,
      ingredients: 'Fresh, Premium',
      allergens: '',
      isChefSpecial: false,
      isPopular: false
    });
  };

  const handleCreateDish = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formatted = {
        ...newDish,
        ingredients: newDish.ingredients.split(',').map(s => s.trim()),
        allergens: newDish.allergens ? newDish.allergens.split(',').map(s => s.trim()) : [],
        nutrition: { protein: '25g', carbs: '45g', fat: '18g' } // default macro nutrition
      };

      if (editingDishId) {
        // Edit Mode
        const response = await fetch(`/api/menu/${editingDishId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            updates: formatted,
            userId: user.id,
            userName: user.name,
            userRole: user.role
          })
        });
        if (response.ok) {
          showNotification(`Success: Updated '${newDish.name}' details.`);
          handleCancelEditDish();
          onRefreshMenu();
          fetchDashboardData();
        }
      } else {
        // Create Mode
        const response = await fetch('/api/menu', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            item: formatted,
            userId: user.id,
            userName: user.name,
            userRole: user.role
          })
        });

        if (response.ok) {
          showNotification(`Success: Placed '${newDish.name}' on Raman Cafe menu.`);
          onRefreshMenu();
          handleCancelEditDish();
          fetchDashboardData();
        }
      }
    } catch (e) {
      console.error('Failed to save dish', e);
    }
  };

  const handleStartEditRes = (res: Reservation) => {
    setEditingResId(res.id);
    setEditingResFields({
      userName: res.userName,
      tableNumber: res.tableNumber,
      guestsCount: res.guestsCount,
      date: res.date,
      time: res.time,
      status: res.status
    });
  };

  const handleSaveReservationEdit = async (id: string) => {
    try {
      const response = await fetch(`/api/reservations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          updates: editingResFields,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification('Reservation updated successfully.');
        setEditingResId(null);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to save reservation details', e);
    }
  };

  const handleStartEditTable = (table: DiningTable) => {
    setEditingTableNumber(table.number);
    setEditingTableCapacity(table.capacity);
  };

  const handleSaveTableCapacity = async (tableNumber: number) => {
    try {
      const response = await fetch(`/api/tables/${tableNumber}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          updates: { capacity: editingTableCapacity },
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification(`Table ${tableNumber} capacity updated to ${editingTableCapacity}.`);
        setEditingTableNumber(null);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to update table capacity', e);
    }
  };

  const handleStartEditOrder = (order: Order) => {
    setEditingOrderId(order.id);
    setEditingOrderFields({
      tableNumber: order.tableNumber,
      notes: order.notes,
      total: order.total,
      status: order.status,
      paymentStatus: order.paymentStatus
    });
  };

  const handleSaveOrderEdit = async (id: string) => {
    try {
      const response = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          updates: editingOrderFields,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification('Order details updated successfully.');
        setEditingOrderId(null);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to save order details', e);
    }
  };

  const handleDeleteDish = async (id: string) => {
    try {
      const response = await fetch(`/api/menu/${id}?userId=${user.id}&userName=${user.name}&userRole=${user.role}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        showNotification('Dish removed successfully.');
        onRefreshMenu();
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to delete dish', e);
    }
  };

  const handleUpdateReservationStatus = async (id: string, status: Reservation['status']) => {
    try {
      const response = await fetch(`/api/reservations/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification(`Reservation set to: ${status}`);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to update reservation', e);
    }
  };

  // Chef Actions
  const handleUpdateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification(`Order ${orderId} moved to '${status}' stage.`);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to update order status', e);
    }
  };

  const handleCreateInvReq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInvReq) return;
    setInventoryRequests([...inventoryRequests, `${newInvReq} (Chef requested just now)`]);
    showNotification('Inventory request submitted.');
    setNewInvReq('');
  };

  // Waiter Actions
  const handleUpdateTableStatus = async (tableNum: number, status: DiningTable['status']) => {
    try {
      const response = await fetch(`/api/tables/${tableNum}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          userId: user.id,
          userName: user.name,
          userRole: user.role
        })
      });
      if (response.ok) {
        showNotification(`Table ${tableNum} marked as ${status}.`);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Failed to update table status', e);
    }
  };

  const handleTakeManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waiterDishId) return;

    const dish = menuItems.find(m => m.id === waiterDishId);
    if (!dish) return;

    try {
      const orderItems = [{
        menuItemId: dish.id,
        name: dish.name,
        price: dish.price,
        quantity: waiterQty
      }];

      const subtotal = dish.price * waiterQty;
      const tax = Math.round(subtotal * 0.08);

      const orderData = {
        userId: 'waiter-manual',
        userName: `Table ${waiterTable} service`,
        items: orderItems,
        subtotal,
        discount: 0,
        tax,
        total: subtotal + tax,
        status: 'pending' as const,
        paymentStatus: 'pending' as const,
        tableNumber: waiterTable,
        notes: `Taken manually by waiter: ${waiterNotes}`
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

      if (response.ok) {
        showNotification(`Success: Order placed for Table ${waiterTable}.`);
        setWaiterNotes('');
        setWaiterDishId('');
        setWaiterQty(1);
        fetchDashboardData();
      }
    } catch (e) {
      console.error('Manual order submission failed:', e);
    }
  };

  const isDark = theme === 'dark';

  return (
    <section className={`py-12 relative min-h-screen ${isDark ? 'bg-royal-dark text-white' : 'bg-royal-light text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        
        {/* Workspace Title & Role Indicator */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <img
              src="/src/assets/images/raman_cafe_logo_1783175745361.jpg"
              alt="Raman Cafe Logo"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full border border-gold-500/20 object-cover shadow-[0_0_15px_rgba(184,134,11,0.15)]"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-xs text-gold-500 uppercase tracking-widest font-semibold block">Raman Cafe Workspace Hub</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Firestore Live
                </span>
              </div>
              <h2 className="font-serif text-3xl font-light tracking-wide">
                Welcome, <span className="font-semibold italic text-gold-500">{user.name}</span>
              </h2>
              <p className="text-xs text-slate-400">Authenticated Role: <span className="capitalize font-bold text-gold-500">{user.role}</span></p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchDashboardData}
              className={`p-2.5 rounded-lg border transition-colors cursor-pointer ${
                isDark ? 'border-white/10 hover:bg-white/5 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700 shadow-sm'
              }`}
              title="Hot Refresh Data"
            >
              <RefreshCw size={14} className="hover:rotate-180 transition-transform duration-500" />
            </button>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-xs font-semibold hover:bg-red-500/20 transition-all cursor-pointer"
            >
              Secure Logout
            </button>
          </div>
        </div>

        {/* Real-time Toast Notifications inside Command Center */}
        <AnimatePresence>
          {notif && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-4 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs flex items-center gap-3 max-w-xl mx-auto"
            >
              <Bell size={16} className="text-gold-500 animate-bounce" />
              <span className="font-medium">{notif}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Horizontal Navigation for available screens based on permission */}
        <div className="flex border-b border-white/5 gap-4 overflow-x-auto pb-1 scrollbar-none">
          {user.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`pb-3 text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'admin' ? 'border-b-2 border-gold-500 text-gold-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              💼 Admin Command
            </button>
          )}
          {(user.role === 'chef' || user.role === 'admin') && (
            <button
              onClick={() => setActiveTab('chef')}
              className={`pb-3 text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'chef' ? 'border-b-2 border-gold-500 text-gold-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              👨‍🍳 Chef Kitchen
            </button>
          )}
          {(user.role === 'waiter' || user.role === 'admin') && (
            <button
              onClick={() => setActiveTab('waiter')}
              className={`pb-3 text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'waiter' ? 'border-b-2 border-gold-500 text-gold-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              🤵 Waiter Service
            </button>
          )}
          {(user.role === 'owner' || user.role === 'admin') && (
            <button
              onClick={() => setActiveTab('owner')}
              className={`pb-3 text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'owner' ? 'border-b-2 border-gold-500 text-gold-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              👑 Owner Analytics
            </button>
          )}
        </div>

        {/* --- MAIN TAB CONTENTS --- */}
        <div className="pt-2">

          {/* ===================================== */}
          {/* 1. ADMIN PANEL VIEW                  */}
          {/* ===================================== */}
          {activeTab === 'admin' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Add menu item form */}
              <div className="lg:col-span-4 space-y-6">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">
                    {editingDishId ? 'Edit Menu Creation' : 'Add Menu Creation'}
                  </h3>
                  <form onSubmit={handleCreateDish} className="space-y-3.5 text-xs">
                    <div>
                      <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Creation Name</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g., Truffle Tagliolini"
                        value={newDish.name}
                        onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Description</label>
                      <textarea
                        required
                        placeholder="Detailed organic ingredients description..."
                        value={newDish.description}
                        onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                        rows={2}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 resize-none ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Price (ETB)</label>
                        <input
                          type="number"
                          required
                          value={newDish.price}
                          onChange={(e) => setNewDish({ ...newDish, price: parseFloat(e.target.value) })}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Category</label>
                        <select
                          value={newDish.category}
                          onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        >
                          <option value="Appetizers" className="text-black">Appetizers</option>
                          <option value="Mains" className="text-black">Mains</option>
                          <option value="Desserts" className="text-black">Desserts</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Prep Time (mins)</label>
                        <input
                          type="number"
                          required
                          value={newDish.prepTime}
                          onChange={(e) => setNewDish({ ...newDish, prepTime: parseInt(e.target.value) })}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Calories</label>
                        <input
                          type="number"
                          required
                          value={newDish.calories}
                          onChange={(e) => setNewDish({ ...newDish, calories: parseInt(e.target.value) })}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Bespoke Ingredients (comma-separated)</label>
                      <input
                        type="text"
                        placeholder="Caviar, Champagne, Saffron"
                        value={newDish.ingredients}
                        onChange={(e) => setNewDish({ ...newDish, ingredients: e.target.value })}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-gold-500 ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div className="flex gap-4 py-2">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={newDish.isChefSpecial}
                          onChange={(e) => setNewDish({ ...newDish, isChefSpecial: e.target.checked })}
                          className="w-4 h-4 rounded text-gold-500 focus:ring-gold-500 accent-gold-500"
                        />
                        <span>Chef Special</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={newDish.isPopular}
                          onChange={(e) => setNewDish({ ...newDish, isPopular: e.target.checked })}
                          className="w-4 h-4 rounded text-gold-500 focus:ring-gold-500 accent-gold-500"
                        />
                        <span>Popular Item</span>
                      </label>
                    </div>

                    <div className="flex gap-2 pt-2">
                      {editingDishId && (
                        <button
                          type="button"
                          onClick={handleCancelEditDish}
                          className="flex-1 py-3 bg-slate-500 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all cursor-pointer text-center text-xs"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-semibold rounded-lg hover:from-gold-500 transition-all cursor-pointer flex items-center justify-center gap-1.5 text-xs"
                      >
                        {editingDishId ? <Check size={14} /> : <Plus size={14} />}
                        <span>{editingDishId ? 'Save Changes' : 'Release Creation'}</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Menu manager grid & system logs */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Menu editor list */}
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-md'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Dish Manager</h3>
                  <div className="overflow-x-auto max-h-72">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-white/5 opacity-60">
                          <th className="pb-2">Dish</th>
                          <th className="pb-2">Category</th>
                          <th className="pb-2">Price</th>
                          <th className="pb-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {menuItems.map((item) => (
                          <tr key={item.id} className="hover:bg-white/5">
                            <td className="py-2.5 font-medium">{item.name}</td>
                            <td className="py-2.5 opacity-80">{item.category}</td>
                            <td className="py-2.5 font-bold text-gold-500">{item.price} ETB</td>
                            <td className="py-2.5 text-right space-x-1.5">
                              <button
                                onClick={() => handleStartEditDish(item)}
                                className="p-1.5 text-gold-500 hover:bg-gold-500/10 rounded transition-colors cursor-pointer inline-flex items-center"
                                title="Edit Dish Details"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                onClick={() => handleDeleteDish(item.id)}
                                className="p-1.5 text-red-500 hover:bg-red-500/10 rounded transition-colors cursor-pointer inline-flex items-center"
                                title="Delete Dish"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Reservation registry and action updates */}
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-md'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Reservation Registry Approvals</h3>
                  <div className="overflow-x-auto max-h-60">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-white/5 opacity-60">
                          <th className="pb-2">Guest Name</th>
                          <th className="pb-2">Table & Guests</th>
                          <th className="pb-2">Time</th>
                          <th className="pb-2">Status</th>
                          <th className="pb-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {reservations.map((res) => (
                          <tr key={res.id} className="hover:bg-white/5">
                            {editingResId === res.id ? (
                              <>
                                <td className="py-2.5">
                                  <input
                                    type="text"
                                    value={editingResFields.userName || ''}
                                    onChange={(e) => setEditingResFields({ ...editingResFields, userName: e.target.value })}
                                    className={`w-28 px-1.5 py-1 border rounded focus:outline-none text-[11px] ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  />
                                </td>
                                <td className="py-2.5 font-mono">
                                  <div className="flex items-center gap-1">
                                    <span className="opacity-60 text-[10px]">T-</span>
                                    <input
                                      type="number"
                                      value={editingResFields.tableNumber || ''}
                                      onChange={(e) => setEditingResFields({ ...editingResFields, tableNumber: parseInt(e.target.value) })}
                                      className={`w-10 px-1 py-0.5 border rounded focus:outline-none text-[10px] ${
                                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                      }`}
                                    />
                                    <span className="opacity-60 text-[10px]">G-</span>
                                    <input
                                      type="number"
                                      value={editingResFields.guestsCount || ''}
                                      onChange={(e) => setEditingResFields({ ...editingResFields, guestsCount: parseInt(e.target.value) })}
                                      className={`w-10 px-1 py-0.5 border rounded focus:outline-none text-[10px] ${
                                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                      }`}
                                    />
                                  </div>
                                </td>
                                <td className="py-2.5">
                                  <div className="flex gap-1">
                                    <input
                                      type="date"
                                      value={editingResFields.date || ''}
                                      onChange={(e) => setEditingResFields({ ...editingResFields, date: e.target.value })}
                                      className={`w-24 px-1.5 py-1 border rounded focus:outline-none text-[10px] ${
                                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                      }`}
                                    />
                                    <input
                                      type="text"
                                      placeholder="7:00 PM"
                                      value={editingResFields.time || ''}
                                      onChange={(e) => setEditingResFields({ ...editingResFields, time: e.target.value })}
                                      className={`w-16 px-1.5 py-1 border rounded focus:outline-none text-[10px] ${
                                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                      }`}
                                    />
                                  </div>
                                </td>
                                <td className="py-2.5">
                                  <select
                                    value={editingResFields.status || 'pending'}
                                    onChange={(e) => setEditingResFields({ ...editingResFields, status: e.target.value as Reservation['status'] })}
                                    className={`px-1 py-1 border rounded focus:outline-none text-[10px] ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  >
                                    <option value="pending" className="text-black">pending</option>
                                    <option value="confirmed" className="text-black">confirmed</option>
                                    <option value="cancelled" className="text-black">cancelled</option>
                                  </select>
                                </td>
                                <td className="py-2.5 text-right space-x-1">
                                  <button
                                    onClick={() => handleSaveReservationEdit(res.id)}
                                    className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Save reservation"
                                  >
                                    <Check size={11} />
                                  </button>
                                  <button
                                    onClick={() => setEditingResId(null)}
                                    className="p-1.5 bg-slate-500 hover:bg-slate-600 text-white rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Cancel"
                                  >
                                    <X size={11} />
                                  </button>
                                </td>
                              </>
                            ) : (
                              <>
                                <td className="py-2.5 font-semibold">{res.userName}</td>
                                <td className="py-2.5 font-mono">T-{res.tableNumber} • {res.guestsCount} Guests</td>
                                <td className="py-2.5 opacity-85">{res.date} • {res.time}</td>
                                <td className="py-2.5">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono capitalize ${
                                    res.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-500'
                                  }`}>
                                    {res.status}
                                  </span>
                                </td>
                                <td className="py-2.5 text-right space-x-1 inline-flex items-center mt-1">
                                  <button
                                    onClick={() => handleStartEditRes(res)}
                                    className="p-1 bg-gold-500/10 hover:bg-gold-500/20 text-gold-400 rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Edit Reservation details"
                                  >
                                    <Pencil size={11} />
                                  </button>
                                  {res.status === 'pending' && (
                                    <button
                                      onClick={() => handleUpdateReservationStatus(res.id, 'confirmed')}
                                      className="p-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded transition-all cursor-pointer inline-flex items-center"
                                      title="Approve Placement"
                                    >
                                      <Check size={11} />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleUpdateReservationStatus(res.id, 'cancelled')}
                                    className="p-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Cancel reservation"
                                  >
                                    <X size={11} />
                                  </button>
                                </td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Order Management Registry and action updates */}
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-md'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Order Management Registry</h3>
                  <div className="overflow-x-auto max-h-72">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="border-b border-white/5 opacity-60">
                          <th className="pb-2">Order ID</th>
                          <th className="pb-2">Table</th>
                          <th className="pb-2">Items</th>
                          <th className="pb-2">Total</th>
                          <th className="pb-2">Status</th>
                          <th className="pb-2">Payment</th>
                          <th className="pb-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {orders.map((order) => (
                          <tr key={order.id} className="hover:bg-white/5">
                            {editingOrderId === order.id ? (
                              <>
                                <td className="py-2.5 font-mono font-bold text-gold-500">{order.id}</td>
                                <td className="py-2.5">
                                  <input
                                    type="number"
                                    value={editingOrderFields.tableNumber || ''}
                                    onChange={(e) => setEditingOrderFields({ ...editingOrderFields, tableNumber: parseInt(e.target.value) })}
                                    className={`w-14 px-1.5 py-1 border rounded focus:outline-none text-xs ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  />
                                </td>
                                <td className="py-2.5 max-w-[120px] truncate">
                                  <input
                                    type="text"
                                    value={editingOrderFields.notes || ''}
                                    placeholder="Order notes/adjustments"
                                    onChange={(e) => setEditingOrderFields({ ...editingOrderFields, notes: e.target.value })}
                                    className={`w-full px-1.5 py-1 border rounded focus:outline-none text-xs ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  />
                                </td>
                                <td className="py-2.5 font-bold text-gold-500">
                                  <input
                                    type="number"
                                    value={editingOrderFields.total || ''}
                                    onChange={(e) => setEditingOrderFields({ ...editingOrderFields, total: parseFloat(e.target.value) })}
                                    className={`w-16 px-1.5 py-1 border rounded focus:outline-none text-xs ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  />
                                </td>
                                <td className="py-2.5">
                                  <select
                                    value={editingOrderFields.status || 'pending'}
                                    onChange={(e) => setEditingOrderFields({ ...editingOrderFields, status: e.target.value as Order['status'] })}
                                    className={`px-1 py-1 border rounded focus:outline-none text-[10px] ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  >
                                    <option value="pending" className="text-black">pending</option>
                                    <option value="cooking" className="text-black">cooking</option>
                                    <option value="ready" className="text-black">ready</option>
                                    <option value="delivered" className="text-black">delivered</option>
                                    <option value="cancelled" className="text-black">cancelled</option>
                                  </select>
                                </td>
                                <td className="py-2.5">
                                  <select
                                    value={editingOrderFields.paymentStatus || 'pending'}
                                    onChange={(e) => setEditingOrderFields({ ...editingOrderFields, paymentStatus: e.target.value as Order['paymentStatus'] })}
                                    className={`px-1 py-1 border rounded focus:outline-none text-[10px] ${
                                      isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                                    }`}
                                  >
                                    <option value="pending" className="text-black">pending</option>
                                    <option value="paid" className="text-black">paid</option>
                                    <option value="refunded" className="text-black">refunded</option>
                                  </select>
                                </td>
                                <td className="py-2.5 text-right space-x-1">
                                  <button
                                    onClick={() => handleSaveOrderEdit(order.id)}
                                    className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Save order details"
                                  >
                                    <Check size={11} />
                                  </button>
                                  <button
                                    onClick={() => setEditingOrderId(null)}
                                    className="p-1.5 bg-slate-500 hover:bg-slate-600 text-white rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Cancel"
                                  >
                                    <X size={11} />
                                  </button>
                                </td>
                              </>
                            ) : (
                              <>
                                <td className="py-2.5 font-mono font-bold text-gold-500">{order.id}</td>
                                <td className="py-2.5 font-mono">T-{order.tableNumber || 'N/A'}</td>
                                <td className="py-2.5 max-w-[120px] truncate" title={order.items.map(it => `${it.quantity}x ${it.name}`).join(', ')}>
                                  {order.items.map(it => `${it.quantity}x ${it.name}`).join(', ')}
                                </td>
                                <td className="py-2.5 font-bold text-gold-500">{order.total} ETB</td>
                                <td className="py-2.5">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono capitalize ${
                                    order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-500'
                                  }`}>
                                    {order.status}
                                  </span>
                                </td>
                                <td className="py-2.5">
                                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono capitalize ${
                                    order.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                  }`}>
                                    {order.paymentStatus}
                                  </span>
                                </td>
                                <td className="py-2.5 text-right space-x-1">
                                  <button
                                    onClick={() => handleStartEditOrder(order)}
                                    className="p-1 bg-gold-500/10 hover:bg-gold-500/20 text-gold-400 rounded transition-all cursor-pointer inline-flex items-center"
                                    title="Edit Order details"
                                  >
                                    <Pencil size={11} />
                                  </button>
                                </td>
                              </>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Interactive Audit Logs list */}
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-md'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">SaaS Security & Audit Logs</h3>
                  <div className="overflow-y-auto max-h-56 divide-y divide-white/5 pr-2">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="py-2.5 text-xs flex justify-between gap-4">
                        <div>
                          <span className="font-semibold text-gold-500 font-mono">[{log.action}]</span>{' '}
                          <span className="opacity-80">{log.details}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ===================================== */}
          {/* 2. CHEF PANEL VIEW                   */}
          {/* ===================================== */}
          {activeTab === 'chef' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Chef order cooking steps */}
              <div className="lg:col-span-8 space-y-6">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Active Kitchen Orders Pipeline</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {orders.filter(o => o.status === 'pending' || o.status === 'cooking').map((order) => (
                      <div
                        key={order.id}
                        className={`p-4 rounded-xl border flex flex-col justify-between space-y-4 ${
                          isDark ? 'bg-black/40 border-white/5' : 'bg-slate-50 border-slate-100 shadow-sm'
                        }`}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-mono font-bold text-gold-500">Selection {order.id}</span>
                          <span className="opacity-75">{new Date(order.createdAt).toLocaleTimeString()}</span>
                        </div>

                        <div className="space-y-1.5 text-xs">
                          {order.items.map((it, i) => (
                            <div key={i} className="flex justify-between">
                              <span className="font-semibold font-mono">{it.quantity}x {it.name}</span>
                            </div>
                          ))}
                          {order.notes && (
                            <p className="text-[10px] italic text-gold-400 mt-1">Notes: {order.notes}</p>
                          )}
                        </div>

                        <div className="flex gap-2">
                          {order.status === 'pending' ? (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'cooking')}
                              className="flex-1 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-lg transition-all cursor-pointer"
                            >
                              👨‍🍳 Fire Cooking
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'ready')}
                              className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-all cursor-pointer"
                            >
                              🍽️ Plate & Dispatch
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    {orders.filter(o => o.status === 'pending' || o.status === 'cooking').length === 0 && (
                      <div className="text-center py-12 md:col-span-2 space-y-2">
                        <span className="text-3xl block">🧑‍🍳</span>
                        <h4 className="font-serif text-sm tracking-wide">Excellent! No pending cooking tickets</h4>
                        <p className="text-[11px] text-slate-400">All kitchen entrees have been successfully completed.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Chef inventory requests panel */}
              <div className="lg:col-span-4 space-y-6">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Stock & Inventory Requests</h3>
                  
                  <form onSubmit={handleCreateInvReq} className="flex gap-2 mb-4 text-xs">
                    <input
                      type="text"
                      placeholder="Request Saffron threads, eggs, bass..."
                      value={newInvReq}
                      onChange={(e) => setNewInvReq(e.target.value)}
                      className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none ${
                        isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-gold-600 hover:bg-gold-500 text-white text-xs font-semibold rounded-lg transition-all cursor-pointer"
                    >
                      Request
                    </button>
                  </form>

                  <div className="space-y-2.5 max-h-60 overflow-y-auto">
                    {inventoryRequests.map((req, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-lg border text-xs leading-relaxed ${
                          isDark ? 'bg-black/20 border-white/5 text-slate-300' : 'bg-slate-50 border-slate-100 text-slate-600 shadow-sm'
                        }`}
                      >
                        🚨 {req}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ===================================== */}
          {/* 3. WAITER PANEL VIEW                 */}
          {/* ===================================== */}
          {activeTab === 'waiter' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Waiter room tables map */}
              <div className="lg:col-span-7 space-y-6">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-2">Dining Table Map Status</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest block mb-4">Update table cleanups or billing stages manually</p>
                  
                  <div className="grid grid-cols-3 gap-4">
                    {tables.map((table) => (
                      <div
                        key={table.number}
                        className={`p-4 rounded-xl border flex flex-col justify-between space-y-4 ${
                          table.status === 'available'
                            ? 'border-emerald-500/20 bg-emerald-500/5'
                            : table.status === 'billing'
                              ? 'border-amber-500/20 bg-amber-500/5 text-amber-500'
                              : table.status === 'cleanup'
                                ? 'border-sky-500/20 bg-sky-500/5 text-sky-400'
                                : 'border-white/5 bg-black/20'
                        }`}
                      >
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-mono font-bold">T-{table.number}</span>
                          <span className="font-semibold text-[10px] capitalize font-mono">{table.status}</span>
                        </div>

                        {editingTableNumber === table.number ? (
                          <div className="flex items-center gap-1 text-[10px]">
                            <span className="opacity-70">Cap:</span>
                            <input
                              type="number"
                              value={editingTableCapacity}
                              onChange={(e) => setEditingTableCapacity(parseInt(e.target.value))}
                              className={`w-12 px-1 py-0.5 border rounded focus:outline-none text-[10px] ${
                                isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                              }`}
                            />
                            <button
                              onClick={() => handleSaveTableCapacity(table.number)}
                              className="p-1 text-emerald-400 hover:bg-emerald-500/10 rounded cursor-pointer inline-flex items-center"
                              title="Save Table Capacity"
                            >
                              <Check size={10} />
                            </button>
                            <button
                              onClick={() => setEditingTableNumber(null)}
                              className="p-1 text-red-400 hover:bg-red-500/10 rounded cursor-pointer inline-flex items-center"
                              title="Cancel"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex justify-between items-center text-[10px] opacity-80">
                            <span>Capacity: {table.capacity} guests</span>
                            {user.role === 'admin' && (
                              <button
                                onClick={() => handleStartEditTable(table)}
                                className="p-1 text-gold-500 hover:bg-gold-500/10 rounded cursor-pointer inline-flex items-center"
                                title="Edit capacity"
                              >
                                <Pencil size={10} />
                              </button>
                            )}
                          </div>
                        )}

                        {/* Status updates buttons */}
                        <div className="grid grid-cols-2 gap-1.5 text-[9px] font-semibold">
                          {table.status === 'occupied' && (
                            <button
                              onClick={() => handleUpdateTableStatus(table.number, 'billing')}
                              className="py-1 bg-amber-500/15 hover:bg-amber-500/25 text-amber-500 rounded transition-all cursor-pointer"
                            >
                              Billing
                            </button>
                          )}
                          {table.status === 'billing' && (
                            <button
                              onClick={() => handleUpdateTableStatus(table.number, 'cleanup')}
                              className="py-1 bg-sky-500/15 hover:bg-sky-500/25 text-sky-400 rounded transition-all cursor-pointer"
                            >
                              Cleanup
                            </button>
                          )}
                          {(table.status === 'cleanup' || table.status === 'available') && (
                            <button
                              onClick={() => handleUpdateTableStatus(table.number, table.status === 'available' ? 'occupied' : 'available')}
                              className={`py-1 rounded transition-all cursor-pointer ${
                                table.status === 'available'
                                  ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400'
                                  : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              {table.status === 'available' ? 'Occupy' : 'Available'}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Waiter manual table ordering */}
              <div className="lg:col-span-5 space-y-6">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow-lg'}`}>
                  <h3 className="font-serif text-lg font-semibold tracking-wide mb-4">Direct Table Order</h3>
                  
                  <form onSubmit={handleTakeManualOrder} className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Select Table</label>
                        <select
                          value={waiterTable}
                          onChange={(e) => setWaiterTable(parseInt(e.target.value))}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        >
                          {Array.from({ length: 12 }, (_, i) => (
                            <option key={i} value={i + 1} className="text-black">Table {i + 1}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Dish Quantity</label>
                        <input
                          type="number"
                          required
                          min="1"
                          value={waiterQty}
                          onChange={(e) => setWaiterQty(parseInt(e.target.value))}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none ${
                            isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Select Dish creation</label>
                      <select
                        required
                        value={waiterDishId}
                        onChange={(e) => setWaiterDishId(e.target.value)}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <option value="" className="text-black">Choose Food Item...</option>
                        {menuItems.map(m => (
                          <option key={m.id} value={m.id} className="text-black">{m.name} ({m.price} ETB)</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-slate-400 uppercase tracking-wider block font-semibold mb-1">Bespoke instructions</label>
                      <textarea
                        placeholder="E.g. Extra dry, medium rare, immediate appetizer handover..."
                        value={waiterNotes}
                        onChange={(e) => setWaiterNotes(e.target.value)}
                        rows={2}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none resize-none ${
                          isDark ? 'bg-black/40 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-semibold rounded-lg hover:from-gold-500 transition-all cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Send size={14} />
                      <span>Dispatch Table Order</span>
                    </button>
                  </form>
                </div>
              </div>

            </div>
          )}

          {/* ===================================== */}
          {/* 4. OWNER PANEL VIEW                  */}
          {/* ===================================== */}
          {activeTab === 'owner' && ownerStats && (
            <div className="space-y-6">
              
              {/* Financial cards statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'}`}>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">Monthly Gross Revenue</span>
                  <span className="font-serif text-3xl font-semibold text-gold-500">{ownerStats.totalRevenue.toLocaleString()} ETB</span>
                  <span className="block text-[10px] text-emerald-400 mt-2 font-mono font-bold">+{ownerStats.growthPercent}% Year Over Year</span>
                </div>

                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'}`}>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">Net Fine-Dining profit</span>
                  <span className="font-serif text-3xl font-semibold text-gold-500">{ownerStats.netProfit.toLocaleString()} ETB</span>
                  <span className="block text-[10px] text-emerald-400 mt-2 font-mono font-bold">44.4% Profit Margin</span>
                </div>

                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'}`}>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">Ingredients & Utilities Expenses</span>
                  <span className="font-serif text-3xl font-semibold text-gold-500">{ownerStats.expensesTotal.toLocaleString()} ETB</span>
                  <span className="block text-[10px] text-slate-400 mt-2 font-mono font-bold">Optimized via local farm hubs</span>
                </div>

                <div className={`p-6 rounded-2xl border ${isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'}`}>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">VIP Retention index</span>
                  <span className="font-serif text-3xl font-semibold text-gold-500">{ownerStats.customerGrowth.returning}%</span>
                  <span className="block text-[10px] text-emerald-400 mt-2 font-mono font-bold">68% Returning Regulars</span>
                </div>
              </div>

              {/* Graphical Profit & Revenue report and Busy times heatmaps */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* SVG Visual Revenue Chart */}
                <div className={`lg:col-span-8 p-6 rounded-2xl border flex flex-col justify-between ${
                  isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'
                }`}>
                  <div>
                    <h3 className="font-serif text-lg font-semibold tracking-wide mb-1">Gastronomic Financial Growth</h3>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block mb-4">Historical Revenue vs Net Profit</span>
                  </div>

                  {/* High fidelity SVG graph */}
                  <div className="h-60 w-full relative flex items-end justify-between px-4 pb-4 border-b border-l border-white/10 font-mono text-[9px]">
                    <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 500 200" preserveAspectRatio="none">
                      {/* Grid Lines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="5,5" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="5,5" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="5,5" />
                      {/* Connecting gold curves representing revenue growth */}
                      <path d="M 10 150 Q 80 120 150 110 T 290 80 T 430 40 T 490 20" fill="none" stroke="#d4af37" strokeWidth="2.5" />
                    </svg>

                    {ownerStats.profitLogs.map((log: any, i: number) => (
                      <div key={i} className="flex flex-col items-center gap-2 z-10">
                        <div className="flex flex-col gap-0.5 text-center">
                          <span className="text-gold-500 font-bold">{log.revenue / 1000}k ETB</span>
                          <span className="opacity-60 text-[8px]">{log.profit / 1000}k ETB</span>
                        </div>
                        {/* Graphical pill represent */}
                        <div className="h-28 w-4 bg-gold-500/20 hover:bg-gold-500/40 rounded-full transition-all overflow-hidden flex items-end">
                          <div className="w-full bg-gold-500 rounded-full" style={{ height: `${(log.revenue / 90000) * 100}%` }} />
                        </div>
                        <span className="text-slate-400 uppercase tracking-wider">{log.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rush Hour & Busy Times Heatmap representation */}
                <div className={`lg:col-span-4 p-6 rounded-2xl border flex flex-col justify-between ${
                  isDark ? 'bg-royal-card border-white/5' : 'bg-white border-slate-200 shadow shadow-md'
                }`}>
                  <div>
                    <h3 className="font-serif text-lg font-semibold tracking-wide mb-1">Weekly Rush Heatmap</h3>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold block mb-4">Salon density index per weekday</span>
                  </div>

                  <div className="space-y-3.5">
                    {ownerStats.busyTimes.map((item: any, i: number) => (
                      <div key={i} className="space-y-1 text-xs">
                        <div className="flex justify-between items-center text-[10px] font-semibold">
                          <span>{item.day} (Weekly density)</span>
                          <span className="font-mono font-bold text-gold-500">{item.rushIndex}% Density</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-gold-600 to-gold-500 rounded-full" style={{ width: `${item.rushIndex}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
