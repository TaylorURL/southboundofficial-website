import { useSyncExternalStore } from 'react';
import { FOR_SALE } from '@constants/shops/ShopConstants.js';

// The cart is kept in this browser only, as [{ id, quantity }], one copy for every tab.
const KEY = 'cart';
const ORDER_PREFIX = 'cart-order:';
// A day: a checkout can be paid for an hour, so an older entry was cancelled.
const ORDER_KEPT_MS = 24 * 60 * 60 * 1000;
const EMPTY = [];
const listeners = new Set();
let lines = EMPTY;
let stored = null;

// Storage is read every time, because another tab can change the cart while this page is
// paused and hears no event. The same array comes back until the stored text changes.
function read() {
  try {
    const text = localStorage.getItem(KEY);
    if (text !== stored) {
      stored = text;
      const saved = JSON.parse(text);
      lines = Array.isArray(saved) ? saved : EMPTY;
    }
  } catch {
    // Unreadable storage: the cart held in memory stands.
  }
  return lines;
}

function write(next) {
  lines = next;
  try {
    const text = JSON.stringify(next);
    localStorage.setItem(KEY, text);
    stored = text;
  } catch {
    // Private mode: the cart holds for this page only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  // A page brought back with the Back button missed every storage event while it was away.
  window.addEventListener('storage', listener);
  window.addEventListener('pageshow', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
    window.removeEventListener('pageshow', listener);
  };
}

export const MAX_QUANTITY = 20;

export function setQuantity(id, quantity) {
  const rest = read().filter((line) => line.id !== id);
  const clamped = Math.min(Math.max(quantity, 0), MAX_QUANTITY);
  write(clamped ? [...rest, { id, quantity: clamped }] : rest);
}

export function addToCart(id) {
  const line = read().find((entry) => entry.id === id);
  setQuantity(id, (line ? line.quantity : 0) + 1);
}

// Keeps the lines sent to checkout until the order is placed, one entry for each Stripe session,
// so any tab can finish an order and one order never touches another's.
export function holdOrder(session, items) {
  if (!session) return;
  try {
    const now = Date.now();
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(ORDER_PREFIX)) continue;
      if (now - Number(JSON.parse(localStorage.getItem(key))?.at || 0) > ORDER_KEPT_MS) {
        localStorage.removeItem(key);
      }
    }
    localStorage.setItem(ORDER_PREFIX + session, JSON.stringify({ at: now, items }));
  } catch {
    // Private mode: the cart does not outlive the page either.
  }
}

// Takes out only what that session ordered, once, so an item added during payment stays.
export function clearOrder(session) {
  let items;
  try {
    const key = ORDER_PREFIX + session;
    items = JSON.parse(localStorage.getItem(key))?.items;
    localStorage.removeItem(key);
  } catch {
    return;
  }
  if (!Array.isArray(items)) return;
  const bought = new Map(items.map((line) => [line.id, line.quantity]));
  write(
    read()
      .map((line) => ({ ...line, quantity: line.quantity - (bought.get(line.id) || 0) }))
      .filter((line) => line.quantity > 0),
  );
}

// Lines whose product is no longer for sale are left out, so the cart only
// shows what checkout will accept.
export function useCart() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  const items = saved
    .map((line) => ({ ...line, product: FOR_SALE.find((entry) => entry.id === line.id) }))
    .filter((line) => line.product);
  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  return { items, count };
}
