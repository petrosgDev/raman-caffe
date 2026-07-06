/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'customer' | 'admin' | 'chef' | 'waiter' | 'owner';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isVerified: boolean;
  avatar?: string;
  joinedAt: string;
  password?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewsCount: number;
  prepTime: number; // in minutes
  calories: number;
  ingredients: string[];
  nutrition: {
    protein: string;
    carbs: string;
    fat: string;
  };
  allergens: string[];
  isChefSpecial: boolean;
  isPopular: boolean;
  isWishlisted?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  selectedNotes?: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  couponCode?: string;
  status: 'pending' | 'cooking' | 'ready' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: string;
  tableNumber?: number;
  notes?: string;
}

export interface Reservation {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  tableNumber: number;
  guestsCount: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  specialRequests?: string;
  createdAt: string;
}

export interface DiningTable {
  number: number;
  capacity: number;
  status: 'available' | 'occupied' | 'billing' | 'cleanup';
  currentOrderId?: string;
  waiterName?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  dishName?: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minSpend: number;
  description: string;
  expiryDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  details: string;
}
