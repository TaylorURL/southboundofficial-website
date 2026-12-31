import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Page from '@components/layout/Page.jsx';
import { usePageTitle } from '@app/hooks/chrome/usePageTitle.js';
import { clearOrder } from '@app/hooks/carts/useCart.js';

export default function ThanksView() {
  usePageTitle('Order Placed | SouthBound Truck Merch');
  const session = useSearchParams()[0].get('session_id');
  useEffect(() => clearOrder(session), [session]);

  return (
    <Page title="Order Placed">
      <p className="text-lg text-bone-300">
        Thanks for your order. It is entered in the giveaway open at checkout.
      </p>
      <Link
        to="/giveaway"
        className="btn-signal mt-8 h-12 px-6 hover:opacity-90 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
      >
        See the Giveaway
      </Link>
    </Page>
  );
}
