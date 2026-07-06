/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Router, Request, Response } from 'express';
import { db } from './db';
import { UserRole } from '../src/types';

export const apiRouter = Router();

// Helper to log actions
const logAction = (userId: string, userName: string, role: UserRole, action: string, details: string) => {
  db.auditLogs.add({
    userId,
    userName,
    userRole: role,
    action,
    details
  });
};

// --- AUTHENTICATION ---
apiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    res.status(400).json({ error: 'Email and password are required' });
    return;
  }

  const existingUser = db.users.getByEmail(email);
  
  if (existingUser) {
    // If the user has a password in DB, check it
    if (existingUser.password && existingUser.password !== password) {
      res.status(401).json({ error: 'Incorrect password' });
      return;
    }
    logAction(existingUser.id, existingUser.name, existingUser.role, 'Login', `User logged in from web client.`);
    res.json({ user: existingUser, token: `mock-jwt-token-${existingUser.id}` });
    return;
  }

  res.status(401).json({ error: 'No account found with this email. Please register first.' });
});

apiRouter.post('/auth/register', (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    res.status(400).json({ error: 'Name, email, and password are required' });
    return;
  }

  const existingUser = db.users.getByEmail(email);
  if (existingUser) {
    res.status(400).json({ error: 'An account with this email already exists.' });
    return;
  }

  // Auto-assign roles based on email domain keywords
  let role: UserRole = 'customer';
  if (email.includes('admin')) role = 'admin';
  else if (email.includes('chef')) role = 'chef';
  else if (email.includes('waiter')) role = 'waiter';
  else if (email.includes('owner')) role = 'owner';

  const newUser = db.users.add({
    email,
    name,
    role,
    password,
    isVerified: true,
    avatar: `https://images.unsplash.com/photo-${role === 'customer' ? '1534528741775-53994a69daeb' : '1500648767791-00dcc994a43e'}?auto=format&fit=crop&q=80&w=150`
  });

  logAction(newUser.id, newUser.name, newUser.role, 'Registration', `User registered.`);
  res.json({ user: newUser, token: `mock-jwt-token-${newUser.id}` });
});

apiRouter.post('/auth/verify-email', (req: Request, res: Response) => {
  const { email } = req.body;
  const user = db.users.getByEmail(email);
  if (user) {
    db.users.update(user.id, { isVerified: true });
    res.json({ message: 'Email verified successfully!' });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

apiRouter.post('/auth/reset-password', (req: Request, res: Response) => {
  const { email } = req.body;
  const user = db.users.getByEmail(email);
  if (user) {
    logAction(user.id, user.name, user.role, 'Password Reset Request', `Requested password recovery code.`);
    res.json({ message: 'A password recovery code has been sent to your email.' });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// --- MENU ITEMS ---
apiRouter.get('/menu', (req: Request, res: Response) => {
  res.json(db.menuItems.getAll());
});

apiRouter.post('/menu', (req: Request, res: Response) => {
  const { item, userId, userName, userRole } = req.body;
  if (!item || userRole !== 'admin') {
    res.status(403).json({ error: 'Unauthorized configuration change' });
    return;
  }
  const newItem = db.menuItems.add(item);
  logAction(userId, userName, userRole, 'Create Menu Item', `Created new menu item: ${newItem.name}`);
  res.json(newItem);
});

apiRouter.patch('/menu/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { updates, userId, userName, userRole } = req.body;
  if (userRole !== 'admin') {
    res.status(403).json({ error: 'Unauthorized' });
    return;
  }
  const updated = db.menuItems.update(id, updates);
  if (updated) {
    logAction(userId, userName, userRole, 'Update Menu Item', `Modified details of: ${updated.name}`);
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

apiRouter.delete('/menu/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { userId, userName, userRole } = req.query;
  if (userRole !== 'admin') {
    res.status(403).json({ error: 'Unauthorized' });
    return;
  }
  const item = db.menuItems.getById(id);
  if (item) {
    db.menuItems.delete(id);
    logAction(userId as string, userName as string, userRole as UserRole, 'Delete Menu Item', `Deleted item: ${item.name}`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

// --- ORDERS ---
apiRouter.get('/orders', (req: Request, res: Response) => {
  res.json(db.orders.getAll());
});

apiRouter.post('/orders', (req: Request, res: Response) => {
  const { order, userId, userName, userRole } = req.body;
  if (!order) {
    res.status(400).json({ error: 'Order details missing' });
    return;
  }
  const newOrder = db.orders.add(order);
  logAction(userId, userName, userRole as UserRole, 'Place Order', `Placed order ${newOrder.id} totaling ${newOrder.total} ETB`);
  
  // If order was associated with a table, mark table occupied
  if (order.tableNumber) {
    db.tables.updateStatus(order.tableNumber, 'occupied', newOrder.id, 'Jean-Luc Belmont');
  }

  res.json(newOrder);
});

apiRouter.patch('/orders/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, paymentStatus, userId, userName, userRole } = req.body;
  
  const updated = db.orders.updateStatus(id, status, paymentStatus);
  if (updated) {
    logAction(userId, userName, userRole as UserRole, 'Update Order Status', `Updated order ${id} to: ${status} (Payment: ${paymentStatus || updated.paymentStatus})`);
    
    // Auto-update table mapping if table number exists
    if (updated.tableNumber) {
      if (status === 'delivered') {
        db.tables.updateStatus(updated.tableNumber, 'billing', id);
      }
    }
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

apiRouter.patch('/orders/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { updates, userId, userName, userRole } = req.body;
  if (userRole !== 'admin') {
    res.status(403).json({ error: 'Unauthorized' });
    return;
  }
  const updated = db.orders.update(id, updates);
  if (updated) {
    logAction(userId, userName, userRole as UserRole, 'Update Order Details', `Admin modified details for order ${id}.`);
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

// --- RESERVATIONS ---
apiRouter.get('/reservations', (req: Request, res: Response) => {
  res.json(db.reservations.getAll());
});

apiRouter.post('/reservations', (req: Request, res: Response) => {
  const { reservation, userId, userName, userRole } = req.body;
  if (!reservation) {
    res.status(400).json({ error: 'Reservation details missing' });
    return;
  }
  const newRes = db.reservations.add(reservation);
  logAction(userId, userName, userRole as UserRole, 'Create Reservation', `Booked Table ${newRes.tableNumber} for ${newRes.guestsCount} guests on ${newRes.date} at ${newRes.time}`);
  res.json(newRes);
});

apiRouter.patch('/reservations/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, userId, userName, userRole } = req.body;
  const updated = db.reservations.updateStatus(id, status);
  if (updated) {
    logAction(userId, userName, userRole as UserRole, 'Update Reservation', `Changed reservation ${id} status to: ${status}`);
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Reservation not found' });
  }
});

apiRouter.patch('/reservations/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { updates, userId, userName, userRole } = req.body;
  if (userRole !== 'admin') {
    res.status(403).json({ error: 'Unauthorized' });
    return;
  }
  const updated = db.reservations.update(id, updates);
  if (updated) {
    logAction(userId, userName, userRole as UserRole, 'Update Reservation details', `Modified reservation ${id} details.`);
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Reservation not found' });
  }
});

// --- TABLES ---
apiRouter.get('/tables', (req: Request, res: Response) => {
  res.json(db.tables.getAll());
});

apiRouter.patch('/tables/:number', (req: Request, res: Response) => {
  const { number } = req.params;
  const { status, currentOrderId, waiterName, updates, userId, userName, userRole } = req.body;
  
  let updated;
  if (updates) {
    if (userRole !== 'admin') {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }
    updated = db.tables.update(parseInt(number), updates);
    if (updated) {
      logAction(userId, userName, userRole as UserRole, 'Update Table Details', `Table ${number} details updated.`);
    }
  } else {
    updated = db.tables.updateStatus(parseInt(number), status, currentOrderId, waiterName);
    if (updated) {
      logAction(userId, userName, userRole as UserRole, 'Update Table Status', `Table ${number} set to ${status}.`);
    }
  }
  
  if (updated) {
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Table not found' });
  }
});

// --- REVIEWS ---
apiRouter.get('/reviews', (req: Request, res: Response) => {
  res.json(db.reviews.getAll());
});

apiRouter.post('/reviews', (req: Request, res: Response) => {
  const { review, userId, userName } = req.body;
  if (!review) {
    res.status(400).json({ error: 'Review details missing' });
    return;
  }
  const newReview = db.reviews.add(review);
  logAction(userId, userName, 'customer', 'Add Review', `Submitted review with rating ${newReview.rating} for dish ${newReview.dishName || 'General'}`);
  res.json(newReview);
});

// --- COUPONS ---
apiRouter.post('/coupons/validate', (req: Request, res: Response) => {
  const { code, spend } = req.body;
  if (!code) {
    res.status(400).json({ error: 'Code is required' });
    return;
  }
  const coupon = db.coupons.getByCode(code);
  if (!coupon) {
    res.status(404).json({ error: 'Invalid invitation or coupon code' });
    return;
  }
  if (spend < coupon.minSpend) {
    res.status(400).json({ error: `Minimum luxury spend for this coupon is ${coupon.minSpend} ETB` });
    return;
  }
  res.json(coupon);
});

// --- AUDIT LOGS ---
apiRouter.get('/logs', (req: Request, res: Response) => {
  res.json(db.auditLogs.getAll());
});

// --- OWNER ANALYTICS ---
apiRouter.get('/owner/analytics', (req: Request, res: Response) => {
  // Rich analytics mock metrics
  const profitLogs = [
    { month: 'Jan', revenue: 45000, profit: 18000, expenses: 27000 },
    { month: 'Feb', revenue: 52000, profit: 21000, expenses: 31000 },
    { month: 'Mar', revenue: 61000, profit: 26000, expenses: 35000 },
    { month: 'Apr', revenue: 58000, profit: 24000, expenses: 34000 },
    { month: 'May', revenue: 68000, profit: 29000, expenses: 39000 },
    { month: 'Jun', revenue: 74000, profit: 34000, expenses: 40000 },
    { month: 'Jul', revenue: 82000, profit: 39000, expenses: 43000 }
  ];

  const expensesBreakdown = {
    ingredients: 45, // %
    staff: 30,
    marketing: 10,
    utilities: 10,
    miscellaneous: 5
  };

  const busyTimes = [
    { day: 'Mon', rushIndex: 45 },
    { day: 'Tue', rushIndex: 50 },
    { day: 'Wed', rushIndex: 65 },
    { day: 'Thu', rushIndex: 78 },
    { day: 'Fri', rushIndex: 95 },
    { day: 'Sat', rushIndex: 100 },
    { day: 'Sun', rushIndex: 85 }
  ];

  const customerGrowth = {
    returning: 68, // %
    new: 32
  };

  res.json({
    profitLogs,
    expensesBreakdown,
    busyTimes,
    customerGrowth,
    totalRevenue: 430000,
    netProfit: 191000,
    growthPercent: 18.4,
    expensesTotal: 239000
  });
});
