/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import { initializeApp } from 'firebase/app';
import { initializeFirestore, collection, doc, getDocs, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';
import { MenuItem, Order, Reservation, DiningTable, Review, Coupon, AuditLog, User } from '../src/types';

// Load Firebase configuration
const CONFIG_PATH = path.join(process.cwd(), 'firebase-applet-config.json');
let firestoreDb: any = null;
let config: any = null;

// 1. Try to load from environment variable FIREBASE_CONFIG (JSON string)
if (process.env.FIREBASE_CONFIG) {
  try {
    config = JSON.parse(process.env.FIREBASE_CONFIG);
    console.log('🔥 Loading Firebase config from FIREBASE_CONFIG environment variable...');
  } catch (err) {
    console.error('❌ Failed to parse FIREBASE_CONFIG environment variable:', err);
  }
}

// 2. Try to load from individual environment variables
if (!config && process.env.FIREBASE_API_KEY) {
  config = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    appId: process.env.FIREBASE_APP_ID,
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    firestoreDatabaseId: process.env.FIREBASE_FIRESTORE_DATABASE_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  };
  console.log('🔥 Loading Firebase config from individual environment variables...');
}

// 3. Fallback to local file
if (!config && fs.existsSync(CONFIG_PATH)) {
  try {
    config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
    console.log('🔥 Loading Firebase config from local firebase-applet-config.json...');
  } catch (err) {
    console.error('❌ Failed to parse local firebase-applet-config.json:', err);
  }
}

if (config) {
  // Sanitize config strings to remove any accidental leading/trailing whitespace, newlines, carriage returns, or tabs
  for (const key of Object.keys(config)) {
    if (typeof config[key] === 'string') {
      config[key] = config[key].trim().replace(/[\r\n\t ]/g, '');
    }
  }

  try {
    const app = initializeApp(config);
    firestoreDb = initializeFirestore(app, {
      experimentalForceLongPolling: true,
    }, config.firestoreDatabaseId);
    console.log('🔥 Server-side Firebase Firestore initialized successfully with Long-Polling enabled and sanitized config!');
  } catch (err) {
    console.error('❌ Failed to initialize Firebase Firestore:', err);
  }
} else {
  console.warn('⚠️ No Firebase configuration found (no environment variables or firebase-applet-config.json). Operating in local-only mode.');
}

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface DatabaseSchema {
  users: User[];
  menuItems: MenuItem[];
  orders: Order[];
  reservations: Reservation[];
  tables: DiningTable[];
  reviews: Review[];
  coupons: Coupon[];
  auditLogs: AuditLog[];
}

const DEFAULT_MENU: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'Sambusa Duet',
    description: 'Crisp golden hand-wrapped pastries filled with spiced brown lentils, minced highland beef, and aromatic Ethiopian green chilies.',
    price: 150,
    category: 'Appetizers',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=1200',
    rating: 4.8,
    reviewsCount: 34,
    prepTime: 10,
    calories: 210,
    ingredients: ['Wheat Pastry', 'Minced Beef', 'Brown Lentils', 'Green Chili', 'Ethiopian Spices'],
    nutrition: { protein: '12g', carbs: '18g', fat: '8g' },
    allergens: ['Gluten'],
    isChefSpecial: false,
    isPopular: true
  },
  {
    id: 'menu-2',
    name: 'Habesha Coffee & Chechebsa Duo',
    description: 'A premium morning ritual pairing: warm traditional Chechebsa (torn flatbread hand-kneaded with spiced clarified butter and berbere) served with wild forest honey, accompanied by a cup of clay-pot brewed traditional coffee.',
    price: 280,
    category: 'Appetizers',
    image: '/src/assets/images/ethiopian_coffee_ceremony_woman_1783169804250.jpg',
    rating: 4.9,
    reviewsCount: 52,
    prepTime: 12,
    calories: 340,
    ingredients: ['Kitta Flatbread', 'Niter Kibe Butter', 'Berbere Spice', 'Organic Honey', 'Freshly Brewed Arabica Coffee'],
    nutrition: { protein: '8g', carbs: '50g', fat: '16g' },
    allergens: ['Dairy', 'Gluten'],
    isChefSpecial: true,
    isPopular: false
  },
  {
    id: 'menu-3',
    name: 'Highland Enkulal Firfir',
    description: 'Traditional Ethiopian fluffy scrambled eggs sautéed with organic red onions, diced sweet tomatoes, and aromatic green chilies in pure highland spiced clarified butter (Niter Kibe). served with warm crusty bread.',
    price: 240,
    category: 'Appetizers',
    image: '/src/assets/images/enkulal_firfir_1783168888738.jpg',
    rating: 4.8,
    reviewsCount: 41,
    prepTime: 10,
    calories: 280,
    ingredients: ['Organic Eggs', 'Red Onion', 'Tomatoes', 'Green Chili', 'Niter Kibe Butter', 'Warm Bread'],
    nutrition: { protein: '14g', carbs: '12g', fat: '18g' },
    allergens: ['Eggs', 'Dairy', 'Gluten'],
    isChefSpecial: false,
    isPopular: true
  },
  {
    id: 'menu-4',
    name: 'Raman Signature Tibs',
    description: 'Sizzling pan-seared organic beef tenderloin strips sautéed in authentic spiced clarified butter, red onions, garlic, rosemary, and green chilies. Served with fresh teff injera.',
    price: 620,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200',
    rating: 5.0,
    reviewsCount: 142,
    prepTime: 18,
    calories: 620,
    ingredients: ['Beef Tenderloin', 'Niter Kibe', 'Rosemary', 'Onion', 'Fresh Teff Injera'],
    nutrition: { protein: '38g', carbs: '24g', fat: '28g' },
    allergens: ['Dairy'],
    isChefSpecial: true,
    isPopular: true
  },
  {
    id: 'menu-5',
    name: 'Debre Birhan Kitfo Special',
    description: 'Premium finely minced lean beef warmed in rich spiced clarified butter and aromatic Mitmita. Accompanied by herbed Ayib (cottage cheese) and minced Gomen (collard greens).',
    price: 720,
    category: 'Mains',
    image: '/src/assets/images/ethiopian_kitfo_1783168864617.jpg',
    rating: 4.9,
    reviewsCount: 89,
    prepTime: 15,
    calories: 580,
    ingredients: ['Minced Beef', 'Mitmita Spice', 'Niter Kibe', 'Ayib Cheese', 'Gomen Greens'],
    nutrition: { protein: '42g', carbs: '8g', fat: '32g' },
    allergens: ['Dairy'],
    isChefSpecial: true,
    isPopular: true
  },
  {
    id: 'menu-8',
    name: 'Highland Siga Firfir',
    description: 'Delectable shredded teff injera mixed thoroughly with spicy beef key wat stew, simmered with berbere, garlic, onions, and spiced butter. Topped with fresh green chilies.',
    price: 580,
    category: 'Mains',
    image: '/src/assets/images/siga_firfir_1783168876523.jpg',
    rating: 4.9,
    reviewsCount: 76,
    prepTime: 20,
    calories: 690,
    ingredients: ['Teff Injera', 'Beef Sirloin', 'Berbere', 'Niter Kibe', 'Garlic', 'Red Onion'],
    nutrition: { protein: '32g', carbs: '45g', fat: '24g' },
    allergens: ['Dairy'],
    isChefSpecial: false,
    isPopular: true
  },
  {
    id: 'menu-9',
    name: 'Royal Doro Wat Feast',
    description: 'The slow-cooked king of Ethiopian cuisine. Tender chicken drumsticks simmered in a deep, rich red onion and berbere stew, spiced with cardamom and sacred mountain herbs. Served with a hardboiled egg and fresh teff injera.',
    price: 850,
    category: 'Mains',
    image: '/src/assets/images/doro_wat_1783168912124.jpg',
    rating: 5.0,
    reviewsCount: 112,
    prepTime: 30,
    calories: 780,
    ingredients: ['Chicken Drumsticks', 'Berbere Spice', 'Onion purée', 'Hardboiled Egg', 'Niter Kibe', 'Teff Injera'],
    nutrition: { protein: '45g', carbs: '28g', fat: '35g' },
    allergens: ['Dairy', 'Eggs'],
    isChefSpecial: true,
    isPopular: true
  },
  {
    id: 'menu-6',
    name: 'Jebena Bunna Coffee Ceremony',
    description: 'Rich, full-bodied Ethiopian highland Arabica coffee roasted live, ground, and brewed in a traditional clay Jebena pot. Served with cardamom, popcorn (Kolo), and premium frankincense smoke.',
    price: 150,
    category: 'Drinks',
    image: '/src/assets/images/ethiopian_coffee_ceremony_woman_1783169804250.jpg',
    rating: 5.0,
    reviewsCount: 164,
    prepTime: 10,
    calories: 120,
    ingredients: ['Ethiopian Arabica Beans', 'Spices', 'Popcorn', 'Roasted Barley', 'Frankincense Aroma'],
    nutrition: { protein: '2g', carbs: '15g', fat: '4g' },
    allergens: [],
    isChefSpecial: true,
    isPopular: true
  },
  {
    id: 'menu-7',
    name: 'Espresso Macchiato & Baklava',
    description: 'A perfect shot of premium Ethiopian Sidamo espresso cut with silky steamed milk, served alongside flaky, honey-drenched walnut baklava layers.',
    price: 180,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1579372786545-d24232daf58c?auto=format&fit=crop&q=80&w=1200',
    rating: 4.8,
    reviewsCount: 39,
    prepTime: 8,
    calories: 290,
    ingredients: ['Espresso', 'Silky Milk', 'Filo Pastry', 'Walnuts', 'Organic Honey'],
    nutrition: { protein: '5g', carbs: '32g', fat: '12g' },
    allergens: ['Dairy', 'Gluten', 'Nuts'],
    isChefSpecial: false,
    isPopular: false
  }
];

const DEFAULT_COUPONS: Coupon[] = [
  { code: 'RAMAN15', discountPercent: 15, minSpend: 50, description: '15% Off your delightful highland dining experience at Raman Cafe', expiryDate: '2027-01-01' },
  { code: 'DEBRE20', discountPercent: 20, minSpend: 80, description: 'Special 20% Off celebrating Debre Birhan traditional hospitality', expiryDate: '2027-01-01' }
];

const DEFAULT_TABLES: DiningTable[] = Array.from({ length: 12 }, (_, i) => ({
  number: i + 1,
  capacity: i < 4 ? 2 : i < 8 ? 4 : i < 10 ? 6 : 8,
  status: i === 2 ? 'occupied' : i === 5 ? 'occupied' : i === 7 ? 'billing' : 'available',
  waiterName: i === 2 || i === 5 || i === 7 ? 'Almaz Demeke' : undefined
}));

const DEFAULT_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userId: 'cust-1',
    userName: 'Selamawit Kebede',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'The Raman Signature Tibs is incredible! The rich flavor of the spiced butter combined with rosemary and fresh hot injera is absolute perfection. Truly a taste of Debre Birhan!',
    dishName: 'Raman Signature Tibs',
    createdAt: '2026-06-28T19:30:00Z'
  },
  {
    id: 'rev-2',
    userId: 'cust-2',
    userName: 'Yonas Dereje',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    rating: 5,
    comment: 'The traditional clay-pot Jebena Bunna coffee ceremony was absolute perfection. The frankincense aroma made it a beautiful, spiritual afternoon experience. Five stars!',
    dishName: 'Jebena Bunna Coffee Ceremony',
    createdAt: '2026-07-02T20:15:00Z'
  }
];

function initializeDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    console.warn('⚠️ Cannot create local DATA_DIR, proceeding in-memory fallback:', err);
  }

  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      console.error('Error reading DB file, re-initializing database', e);
    }
  }

  const initialData: DatabaseSchema = {
    users: [
      {
        id: 'usr-admin',
        email: 'admin@ramancafe.com',
        name: 'Yared Raman',
        role: 'admin',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
        joinedAt: new Date().toISOString(),
        password: 'Raman123'
      },
      {
        id: 'usr-chef',
        email: 'chef@ramancafe.com',
        name: 'Chef Tariku Wolde',
        role: 'chef',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=150',
        joinedAt: new Date().toISOString(),
        password: 'Raman123'
      },
      {
        id: 'usr-waiter',
        email: 'waiter@ramancafe.com',
        name: 'Almaz Demeke',
        role: 'waiter',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        joinedAt: new Date().toISOString(),
        password: 'Raman123'
      },
      {
        id: 'usr-owner',
        email: 'owner@ramancafe.com',
        name: 'Yared Raman',
        role: 'owner',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        joinedAt: new Date().toISOString(),
        password: 'Raman123'
      }
    ],
    menuItems: DEFAULT_MENU,
    orders: [
      {
        id: 'ord-1001',
        userId: 'cust-1',
        userName: 'Selamawit Kebede',
        items: [
          { menuItemId: 'menu-4', name: 'Raman Signature Tibs', price: 620, quantity: 2 },
          { menuItemId: 'menu-6', name: 'Jebena Bunna Coffee Ceremony', price: 150, quantity: 1 }
        ],
        subtotal: 1390,
        discount: 208.5,
        tax: 139,
        total: 1320.5,
        couponCode: 'RAMAN15',
        status: 'delivered',
        paymentStatus: 'paid',
        createdAt: '2026-07-03T18:45:00Z',
        tableNumber: 3
      },
      {
        id: 'ord-1002',
        userId: 'cust-2',
        userName: 'Yonas Dereje',
        items: [
          { menuItemId: 'menu-5', name: 'Debre Birhan Kitfo Special', price: 720, quantity: 1 },
          { menuItemId: 'menu-1', name: 'Sambusa Duet', price: 150, quantity: 1 }
        ],
        subtotal: 870,
        discount: 0,
        tax: 87,
        total: 957,
        status: 'cooking',
        paymentStatus: 'paid',
        createdAt: '2026-07-04T11:30:00Z',
        tableNumber: 5
      }
    ],
    reservations: [
      {
        id: 'res-101',
        userId: 'cust-1',
        userName: 'Selamawit Kebede',
        userEmail: 'selam@kebede.com',
        tableNumber: 3,
        guestsCount: 2,
        date: '2026-07-04',
        time: '19:00',
        status: 'confirmed',
        specialRequests: 'Prefers a table close to the traditional coffee ceremony set.',
        createdAt: '2026-07-03T10:15:00Z'
      },
      {
        id: 'res-102',
        userId: 'cust-2',
        userName: 'Yonas Dereje',
        userEmail: 'yonas@dereje.com',
        tableNumber: 5,
        guestsCount: 4,
        date: '2026-07-04',
        time: '20:30',
        status: 'confirmed',
        specialRequests: 'Family gathering from Debre Birhan.',
        createdAt: '2026-07-03T12:00:00Z'
      }
    ],
    tables: DEFAULT_TABLES,
    reviews: DEFAULT_REVIEWS,
    coupons: DEFAULT_COUPONS,
    auditLogs: [
      {
        id: 'log-1',
        timestamp: '2026-07-04T08:00:00Z',
        userId: 'usr-admin',
        userName: 'Yared Raman',
        userRole: 'admin',
        action: 'System Boot',
        details: 'Raman Cafe database and order system booted successfully.'
      }
    ]
  };

  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
  } catch (err) {
    console.warn('⚠️ Cannot write initial DB_FILE, running with in-memory state:', err);
  }
  return initialData;
}

let dbCache = initializeDb();

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), 'utf-8');
  } catch (e) {
    console.error('Error writing to DB file', e);
  }
}

// Helper to push document changes to Firestore in the background
async function syncDoc(collectionName: string, docId: string, data: any) {
  if (!firestoreDb) return;
  try {
    const docRef = doc(firestoreDb, collectionName, String(docId));
    await setDoc(docRef, data);
    console.log(`[Firestore] Synced ${collectionName}/${docId}`);
  } catch (err) {
    console.error(`[Firestore] Error syncing ${collectionName}/${docId}:`, err);
  }
}

// Helper to remove document from Firestore in the background
async function removeDoc(collectionName: string, docId: string) {
  if (!firestoreDb) return;
  try {
    const docRef = doc(firestoreDb, collectionName, String(docId));
    await deleteDoc(docRef);
    console.log(`[Firestore] Deleted ${collectionName}/${docId}`);
  } catch (err) {
    console.error(`[Firestore] Error deleting ${collectionName}/${docId}:`, err);
  }
}

// Helper to query Firestore with a safety timeout so it never blocks startup
function getDocsWithTimeout(colRef: any, ms = 2000): Promise<any> {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error(`Operation timed out after ${ms}ms`));
    }, ms);
    getDocs(colRef)
      .then((snapshot) => {
        clearTimeout(timeoutId);
        resolve(snapshot);
      })
      .catch((err) => {
        clearTimeout(timeoutId);
        reject(err);
      });
  });
}

// Initialization routine to sync state with Cloud Firestore at boot time
export async function initDb() {
  if (!firestoreDb) {
    console.log('Using local file fallback for database operations.');
    return;
  }

  console.log('🔄 Syncing server database cache with Google Cloud Firestore in parallel...');

  const collections = [
    { name: 'users', key: 'id', defaults: dbCache.users },
    { name: 'menuItems', key: 'id', defaults: dbCache.menuItems },
    { name: 'orders', key: 'id', defaults: dbCache.orders },
    { name: 'reservations', key: 'id', defaults: dbCache.reservations },
    { name: 'tables', key: 'number', defaults: dbCache.tables, isNumKey: true },
    { name: 'reviews', key: 'id', defaults: dbCache.reviews },
    { name: 'coupons', key: 'code', defaults: dbCache.coupons },
    { name: 'auditLogs', key: 'id', defaults: dbCache.auditLogs }
  ];

  await Promise.all(
    collections.map(async (colInfo) => {
      try {
        const colRef = collection(firestoreDb, colInfo.name);
        const snapshot = await getDocsWithTimeout(colRef, 2000);
        
        if (snapshot.empty) {
          console.log(`🌱 Seeding Firestore collection "${colInfo.name}" with initial mock records...`);
          const batch = writeBatch(firestoreDb);
          for (const item of colInfo.defaults) {
            const docId = String(colInfo.isNumKey ? item[colInfo.key] : item[colInfo.key]);
            const docRef = doc(firestoreDb, colInfo.name, docId);
            batch.set(docRef, item);
          }
          await batch.commit();
          console.log(`✅ Seeding "${colInfo.name}" completed successfully.`);
        } else {
          const items: any[] = [];
          snapshot.forEach(docSnapshot => {
            items.push(docSnapshot.data());
          });
          
          // Populate local cache
          (dbCache as any)[colInfo.name] = items;
          console.log(`📈 Synced ${items.length} records for "${colInfo.name}" from Firestore.`);
        }
      } catch (err) {
        console.error(`❌ Failed to synchronize Firestore collection "${colInfo.name}":`, err);
      }
    })
  );

  // Write merged cache back to local file
  saveDb();
  console.log('🎉 Firestore parallel sync completed. Database state is unified.');
}

export const db = {
  get: () => dbCache,
  
  users: {
    getAll: () => dbCache.users,
    getById: (id: string) => dbCache.users.find(u => u.id === id),
    getByEmail: (email: string) => dbCache.users.find(u => u.email.toLowerCase() === email.toLowerCase()),
    add: (user: Omit<User, 'id' | 'joinedAt'>) => {
      const newUser: User = {
        ...user,
        id: `usr-${Math.random().toString(36).substr(2, 9)}`,
        joinedAt: new Date().toISOString()
      };
      dbCache.users.push(newUser);
      saveDb();
      syncDoc('users', newUser.id, newUser);
      return newUser;
    },
    update: (id: string, updates: Partial<User>) => {
      const idx = dbCache.users.findIndex(u => u.id === id);
      if (idx !== -1) {
        dbCache.users[idx] = { ...dbCache.users[idx], ...updates };
        saveDb();
        syncDoc('users', id, dbCache.users[idx]);
        return dbCache.users[idx];
      }
      return null;
    }
  },

  menuItems: {
    getAll: () => dbCache.menuItems,
    getById: (id: string) => dbCache.menuItems.find(m => m.id === id),
    add: (item: Omit<MenuItem, 'id' | 'rating' | 'reviewsCount'>) => {
      const newItem: MenuItem = {
        ...item,
        id: `menu-${Math.random().toString(36).substr(2, 9)}`,
        rating: 5.0,
        reviewsCount: 0
      };
      dbCache.menuItems.push(newItem);
      saveDb();
      syncDoc('menuItems', newItem.id, newItem);
      return newItem;
    },
    update: (id: string, updates: Partial<MenuItem>) => {
      const idx = dbCache.menuItems.findIndex(m => m.id === id);
      if (idx !== -1) {
        dbCache.menuItems[idx] = { ...dbCache.menuItems[idx], ...updates };
        saveDb();
        syncDoc('menuItems', id, dbCache.menuItems[idx]);
        return dbCache.menuItems[idx];
      }
      return null;
    },
    delete: (id: string) => {
      dbCache.menuItems = dbCache.menuItems.filter(m => m.id !== id);
      saveDb();
      removeDoc('menuItems', id);
      return true;
    }
  },

  orders: {
    getAll: () => dbCache.orders,
    getById: (id: string) => dbCache.orders.find(o => o.id === id),
    add: (order: Omit<Order, 'id' | 'createdAt'>) => {
      const newOrder: Order = {
        ...order,
        id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString()
      };
      dbCache.orders.push(newOrder);
      saveDb();
      syncDoc('orders', newOrder.id, newOrder);
      return newOrder;
    },
    updateStatus: (id: string, status: Order['status'], paymentStatus?: Order['paymentStatus']) => {
      const idx = dbCache.orders.findIndex(o => o.id === id);
      if (idx !== -1) {
        dbCache.orders[idx].status = status;
        if (paymentStatus) {
          dbCache.orders[idx].paymentStatus = paymentStatus;
        }
        saveDb();
        syncDoc('orders', id, dbCache.orders[idx]);
        return dbCache.orders[idx];
      }
      return null;
    },
    update: (id: string, updates: Partial<Order>) => {
      const idx = dbCache.orders.findIndex(o => o.id === id);
      if (idx !== -1) {
        dbCache.orders[idx] = { ...dbCache.orders[idx], ...updates };
        saveDb();
        syncDoc('orders', id, dbCache.orders[idx]);
        return dbCache.orders[idx];
      }
      return null;
    }
  },

  reservations: {
    getAll: () => dbCache.reservations,
    getById: (id: string) => dbCache.reservations.find(r => r.id === id),
    add: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => {
      const newReservation: Reservation = {
        ...reservation,
        id: `res-${Math.floor(100 + Math.random() * 900)}`,
        createdAt: new Date().toISOString()
      };
      dbCache.reservations.push(newReservation);
      saveDb();
      syncDoc('reservations', newReservation.id, newReservation);
      return newReservation;
    },
    updateStatus: (id: string, status: Reservation['status']) => {
      const idx = dbCache.reservations.findIndex(r => r.id === id);
      if (idx !== -1) {
        dbCache.reservations[idx].status = status;
        saveDb();
        syncDoc('reservations', id, dbCache.reservations[idx]);
        return dbCache.reservations[idx];
      }
      return null;
    },
    update: (id: string, updates: Partial<Reservation>) => {
      const idx = dbCache.reservations.findIndex(r => r.id === id);
      if (idx !== -1) {
        dbCache.reservations[idx] = { ...dbCache.reservations[idx], ...updates };
        saveDb();
        syncDoc('reservations', id, dbCache.reservations[idx]);
        return dbCache.reservations[idx];
      }
      return null;
    }
  },

  tables: {
    getAll: () => dbCache.tables,
    updateStatus: (tableNumber: number, status: DiningTable['status'], currentOrderId?: string, waiterName?: string) => {
      const idx = dbCache.tables.findIndex(t => t.number === tableNumber);
      if (idx !== -1) {
        dbCache.tables[idx].status = status;
        dbCache.tables[idx].currentOrderId = currentOrderId;
        dbCache.tables[idx].waiterName = waiterName;
        saveDb();
        syncDoc('tables', String(tableNumber), dbCache.tables[idx]);
        return dbCache.tables[idx];
      }
      return null;
    },
    update: (tableNumber: number, updates: Partial<DiningTable>) => {
      const idx = dbCache.tables.findIndex(t => t.number === tableNumber);
      if (idx !== -1) {
        dbCache.tables[idx] = { ...dbCache.tables[idx], ...updates };
        saveDb();
        syncDoc('tables', String(tableNumber), dbCache.tables[idx]);
        return dbCache.tables[idx];
      }
      return null;
    }
  },

  reviews: {
    getAll: () => dbCache.reviews,
    add: (review: Omit<Review, 'id' | 'createdAt'>) => {
      const newReview: Review = {
        ...review,
        id: `rev-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString()
      };
      dbCache.reviews.unshift(newReview);
      
      // Update menu item average rating & count
      if (review.dishName) {
        const item = dbCache.menuItems.find(m => m.name.toLowerCase() === review.dishName?.toLowerCase());
        if (item) {
          const totalRating = item.rating * item.reviewsCount + review.rating;
          item.reviewsCount += 1;
          item.rating = parseFloat((totalRating / item.reviewsCount).toFixed(1));
          syncDoc('menuItems', item.id, item);
        }
      }
      
      saveDb();
      syncDoc('reviews', newReview.id, newReview);
      return newReview;
    }
  },

  coupons: {
    getAll: () => dbCache.coupons,
    getByCode: (code: string) => dbCache.coupons.find(c => c.code.toUpperCase() === code.toUpperCase())
  },

  auditLogs: {
    getAll: () => dbCache.auditLogs,
    add: (log: Omit<AuditLog, 'id' | 'timestamp'>) => {
      const newLog: AuditLog = {
        ...log,
        id: `log-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString()
      };
      dbCache.auditLogs.unshift(newLog);
      
      // Keep background cleanup limit to avoid memory bloat
      if (dbCache.auditLogs.length > 200) {
        const removed = dbCache.auditLogs.pop();
        if (removed) {
          removeDoc('auditLogs', removed.id);
        }
      }
      
      saveDb();
      syncDoc('auditLogs', newLog.id, newLog);
      return newLog;
    }
  }
};
