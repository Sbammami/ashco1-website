// ============================================================================
//  Lightweight local data store (browser localStorage).
//  Lets the app recognise returning customers and remember their details,
//  with no server or database required. Perfect for a live demo.
//  When you're ready for a real backend, swap these functions for API calls.
// ============================================================================

import type { ProductId } from './pricing';

const CUSTOMERS_KEY = 'ashco.customers.v1';
const ORDERS_KEY = 'ashco.orders.v1';

export interface Customer {
  phone: string;
  name: string;
  company?: string;
  address: string;
  city: string;
  orderCount: number;
  createdAt: string;
  lastOrderAt: string;
}

export interface Order {
  id: string;
  phone: string;
  name: string;
  company?: string;
  address: string;
  city: string;
  productId: ProductId;
  productName: string;
  litres: number;
  total: number;
  deliveryDate: string;
  notes?: string;
  createdAt: string;
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full / disabled — fail quietly */
  }
}

export function normalisePhone(phone: string): string {
  return phone.replace(/\D/g, '').replace(/^234/, '0');
}

export function findCustomer(phone: string): Customer | null {
  const key = normalisePhone(phone);
  if (key.length < 7) return null;
  const all = readJSON<Record<string, Customer>>(CUSTOMERS_KEY, {});
  return all[key] ?? null;
}

export function isReturning(phone: string): boolean {
  const c = findCustomer(phone);
  return !!c && c.orderCount > 0;
}

export function generateOrderId(): string {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate()
  ).padStart(2, '0')}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ASH-${stamp}-${rand}`;
}

export function saveOrder(order: Order) {
  // Store the order
  const orders = readJSON<Order[]>(ORDERS_KEY, []);
  orders.unshift(order);
  writeJSON(ORDERS_KEY, orders.slice(0, 100));

  // Upsert the customer so next time they're recognised as returning
  const key = normalisePhone(order.phone);
  const customers = readJSON<Record<string, Customer>>(CUSTOMERS_KEY, {});
  const existing = customers[key];
  customers[key] = {
    phone: key,
    name: order.name,
    company: order.company,
    address: order.address,
    city: order.city,
    orderCount: (existing?.orderCount ?? 0) + 1,
    createdAt: existing?.createdAt ?? order.createdAt,
    lastOrderAt: order.createdAt,
  };
  writeJSON(CUSTOMERS_KEY, customers);
}

export function getOrders(): Order[] {
  return readJSON<Order[]>(ORDERS_KEY, []);
}

// ============================================================================
//  Online order record (Supabase `orders` table) — so Ashco sees every order
//  on the Admin page and customers see it under My Account, even if they never
//  tap "Send on WhatsApp".
// ============================================================================
import { supabase, supabaseReady } from './supabase';

/** Saves the order to the database. Resolves true if it was stored. */
export async function saveOrderOnline(order: Order, userId: string | null): Promise<boolean> {
  if (!supabaseReady) return false;

  // The columns the Admin and Account pages already read.
  const core: Record<string, unknown> = {
    ref: order.id,
    name: order.name,
    phone: order.phone,
    product_name: order.productName,
    litres: order.litres,
    total: order.total,
    city: order.city,
    delivery_date: order.deliveryDate,
    status: 'pending',
  };
  if (userId) core.user_id = userId;

  // Extra detail, kept if the table has these columns.
  const full: Record<string, unknown> = {
    ...core,
    product_id: order.productId,
    address: order.address,
    company: order.company ?? null,
    notes: order.notes ?? null,
  };

  try {
    const first = await supabase.from('orders').insert(full);
    if (!first.error) return true;
    // An unknown column (PGRST204) or similar: retry with the core columns only.
    const second = await supabase.from('orders').insert(core);
    return !second.error;
  } catch {
    return false;
  }
}
