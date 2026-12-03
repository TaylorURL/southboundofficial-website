import Shop from '@components/shop/Shop.jsx';
import { usePageTitle } from '@app/hooks/chrome/usePageTitle.js';

export default function ShopPage() {
  usePageTitle('Shop | SouthBound Truck Merch');

  return <Shop page />;
}
