import { useState } from 'react';
import { Link } from 'react-router-dom';
import Page from '@components/layout/Page.jsx';
import { usePageTitle } from '@app/hooks/chrome/usePageTitle.js';
import { holdOrder, MAX_QUANTITY, setQuantity, useCart } from '@app/hooks/carts/useCart.js';

const FOCUS =
  'cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500';

const toCents = (price) => Math.round(Number(String(price).replace(/[$,]/g, '')) * 100);
const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;

function Line({ line }) {
  const { product, quantity } = line;
  return (
    <li className="flex flex-wrap items-center justify-between gap-4 border-b border-bone-50/10 py-5">
      <div>
        <p className="font-semibold">{product.name}</p>
        <p className="mt-1 font-mono text-sm text-bone-300">{product.price} each</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`One fewer ${product.name}`}
          onClick={() => setQuantity(product.id, quantity - 1)}
          className={`btn-line h-11 w-11 px-0 hover:opacity-90 ${FOCUS}`}
        >
          −
        </button>
        <span className="w-8 text-center font-mono" aria-label="Quantity">
          {quantity}
        </span>
        <button
          type="button"
          aria-label={`One more ${product.name}`}
          disabled={quantity >= MAX_QUANTITY}
          onClick={() => setQuantity(product.id, quantity + 1)}
          className={`btn-line h-11 w-11 px-0 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${FOCUS}`}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => setQuantity(product.id, 0)}
          className={`tap label ml-2 min-h-11 px-2 text-bone-300 underline underline-offset-2 hover:text-bone-50 ${FOCUS}`}
        >
          Remove
        </button>
      </div>
    </li>
  );
}

export default function CartView() {
  usePageTitle('Cart | SouthBound Truck Merch');
  const { items } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const subtotal = items.reduce(
    (sum, line) => sum + toCents(line.product.price) * line.quantity,
    0,
  );

  const checkout = async () => {
    setBusy(true);
    setError('');
    const order = items.map(({ id, quantity }) => ({ id, quantity }));
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: order }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.url) {
        holdOrder(data.id, order);
        window.location.assign(data.url);
        return;
      }
      setError(data.error || 'Checkout is unavailable. Please try again.');
    } catch {
      setError('Checkout is unavailable. Please try again.');
    }
    setBusy(false);
  };

  return (
    <Page title="Cart">
      {items.length ? (
        <>
          <ul className="border-t border-bone-50/10">
            {items.map((line) => (
              <Line key={line.id} line={line} />
            ))}
          </ul>
          <div className="mt-8 flex items-baseline justify-between">
            <p className="label text-bone-300">Subtotal</p>
            <p className="font-mono text-xl">{dollars(subtotal)}</p>
          </div>
          <p className="mt-2 text-sm text-bone-300">
            Shipping, sales tax and the transaction fee are added at checkout.
          </p>
          {error ? (
            <p role="alert" className="mt-6 font-semibold text-signal-400">
              {error}
            </p>
          ) : null}
          <button
            type="button"
            onClick={checkout}
            disabled={busy}
            className={`btn-signal mt-8 h-12 w-full hover:opacity-90 disabled:cursor-wait disabled:opacity-60 ${FOCUS}`}
          >
            {busy ? 'Opening Checkout' : 'Check Out'}
          </button>
        </>
      ) : (
        <>
          <p className="text-lg text-bone-300">Your cart is empty.</p>
          <Link to="/shop" className={`btn-line mt-8 h-12 px-6 hover:opacity-90 ${FOCUS}`}>
            Shop the Drop
          </Link>
        </>
      )}
    </Page>
  );
}
