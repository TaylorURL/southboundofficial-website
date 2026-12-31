/* global process */
// Opens a Stripe checkout for the cart. Prices come from ShopConstants, never from the
// browser, and the money goes to SouthBound's connected account under TaylorURL's platform.
import { BRAND } from '../src/constants/brand/BrandConstants.js';
import { FOR_SALE, SHIPPING } from '../src/constants/shops/ShopConstants.js';

const PLATFORM_FEE_PERCENT = 0.01;
const TRANSACTION_FEE_PERCENT = 0.04;
const TEXAS_SALES_TAX_PERCENT = 0.0825;
const MAX_QUANTITY = 20;
// Well under the 100 line items Stripe takes, and under the 500 characters it takes in metadata.
const MAX_LINES = 12;
// An hour, not Stripe's default day, so a stale cart can't be paid at an old price.
const SESSION_LIFETIME_SECONDS = 60 * 60;

const toCents = (price) => Math.round(Number(String(price).replace(/[$,]/g, '')) * 100);

// Stripe's API takes nested form fields: line_items[0][price_data][currency]=usd.
function encode(params) {
  const body = new URLSearchParams();
  const add = (key, value) => {
    if (value === undefined || value === null) return;
    if (typeof value === 'object') {
      for (const [inner, child] of Object.entries(value)) add(`${key}[${inner}]`, child);
    } else {
      body.append(key, String(value));
    }
  };
  for (const [key, value] of Object.entries(params)) add(key, value);
  return body;
}

function lineItem(name, unitCents, quantity = 1) {
  return {
    price_data: { currency: 'usd', product_data: { name }, unit_amount: unitCents },
    quantity,
  };
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Use POST.' });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  const account = process.env.STRIPE_CONNECTED_ACCOUNT_ID;
  if (!secret || !account || !SHIPPING) {
    return response.status(503).json({ error: 'Checkout opens soon.' });
  }

  const items = request.body?.items;
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINES) {
    return response.status(400).json({ error: 'Your cart is empty.' });
  }

  const lines = [];
  for (const { id, quantity } of items) {
    const product = FOR_SALE.find((entry) => entry.id === id);
    if (!product) {
      return response.status(400).json({ error: 'An item in your cart is no longer for sale.' });
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      return response.status(400).json({ error: `Order 1 to ${MAX_QUANTITY} of each item.` });
    }
    if (lines.some((line) => line.product.id === id)) {
      return response.status(400).json({ error: 'Your cart lists an item twice.' });
    }
    lines.push({ product, quantity });
  }

  const subtotal = lines.reduce(
    (sum, line) => sum + toCents(line.product.price) * line.quantity,
    0,
  );
  const shipping = toCents(SHIPPING);
  const salesTax = Math.round((subtotal + shipping) * TEXAS_SALES_TAX_PERCENT);
  const platformFee = Math.round(subtotal * PLATFORM_FEE_PERCENT);
  const transactionFee = Math.round(subtotal * TRANSACTION_FEE_PERCENT) + 30 + platformFee;
  const total = subtotal + shipping + salesTax + transactionFee;
  const stripeProcessingFee = Math.round(total * 0.029) + 30;

  const lineItems = lines.map(({ product, quantity }) =>
    lineItem(product.name, toCents(product.price), quantity),
  );
  if (shipping) lineItems.push(lineItem('Shipping', shipping));
  lineItems.push(lineItem('Sales Tax', salesTax));
  lineItems.push(lineItem('Transaction Fee', transactionFee));

  const origin = BRAND.url;
  const stripe = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: encode({
      mode: 'payment',
      line_items: lineItems,
      success_url: `${origin}/thanks?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      expires_at: Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS,
      shipping_address_collection: { allowed_countries: ['US'] },
      phone_number_collection: { enabled: true },
      metadata: {
        items: lines.map((line) => `${line.product.id}x${line.quantity}`).join(','),
        subtotal: (subtotal / 100).toFixed(2),
        shipping: (shipping / 100).toFixed(2),
        sales_tax: (salesTax / 100).toFixed(2),
        platform_fee: (platformFee / 100).toFixed(2),
      },
      payment_intent_data: {
        application_fee_amount: platformFee + stripeProcessingFee,
        on_behalf_of: account,
        transfer_data: { destination: account },
      },
    }),
  });

  const session = await stripe.json();
  if (!stripe.ok) {
    console.error('Stripe checkout error:', session?.error?.message);
    return response.status(502).json({ error: 'Checkout is unavailable. Please try again.' });
  }
  return response.status(200).json({ id: session.id, url: session.url });
}
