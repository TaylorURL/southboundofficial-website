import { useSyncExternalStore } from 'react';
import { DROP } from '@constants/shops/ShopConstants.js';

// The cart is kept in this browser only, as [{ id, quantity }]. Every tab and every
// component reads the same copy, so the header count and the cart page never disagree.
const KEY = 'cart';
const EMPTY = [];
const listeners = new Set();
let lines = null;

function read() {
  if (lines) return lines;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    lines = Array.isArray(saved) ? saved : EMPTY;
  } catch {
    lines = EMPTY;
  }
  return lines;
}

function write(next) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode: the cart holds for this page only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (event) => {
    if (event.key !== KEY) return;
    lines = null;
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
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

export function clearCart() {
  write(EMPTY);
}

// Lines whose product is gone or has no price are left out, so the cart only
// shows what checkout will accept.
export function useCart() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);
  const items = saved
    .map((line) => ({ ...line, product: DROP.find((entry) => entry.id === line.id) }))
    .filter((line) => line.product && line.product.price);
  const count = items.reduce((sum, line) => sum + line.quantity, 0);
  return { items, count };
}
