import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, DROP } from '@constants/shops/ShopConstants.js';
import Page from '@components/layout/Page.jsx';
import Product from '@views/shops/parts/Product.jsx';
import NotFoundView from '@views/errors/NotFoundView.jsx';
import { usePageTitle } from '@app/hooks/chrome/usePageTitle.js';

export default function CategoryView() {
  const { category: id } = useParams();
  const category = CATEGORIES.find((entry) => entry.id === id);
  usePageTitle(`${category ? category.label : 'Not Found'} | SouthBound Truck Merch`);

  if (!category) return <NotFoundView />;
  const items = DROP.filter((item) => item.category === category.id);

  return (
    <Page
      wide
      title={category.label}
      lead={
        <p className="max-w-md text-xs leading-relaxed text-bone-300">
          No purchase necessary. A purchase does not improve your chances. Void where prohibited.
          See the{' '}
          <Link
            to="/rules"
            className="tap underline underline-offset-2 hover:text-bone-50 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
          >
            Official Rules
          </Link>
          .
        </p>
      }
      eyebrow={
        <Link
          to="/shop"
          className="tap label inline-flex min-h-11 items-center gap-2 text-bone-300 hover:text-bone-50 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
        >
          <span aria-hidden="true">←</span>
          Shop the Drop
        </Link>
      }
    >
      {items.length ? (
        <ul
          className={
            items.length === 1 ? 'grid' : 'grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {items.map((item, index) => (
            <Product
              key={item.id}
              item={item}
              plate={category.plate}
              eager={index < 3}
              wide={items.length === 1}
            />
          ))}
        </ul>
      ) : (
        <p className="text-lg text-bone-300">Nothing here yet. It drops soon.</p>
      )}

      <nav aria-label="More from the drop" className="mt-16 border-t border-bone-50/10 pt-10">
        <p className="label text-bone-500">More from the drop</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {CATEGORIES.filter((entry) => entry.id !== category.id).map((entry) => (
            <li key={entry.id}>
              <Link
                to={`/shop/${entry.id}`}
                className="btn-line h-12 px-5 text-sm cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 hover:opacity-90"
              >
                {entry.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Page>
  );
}
