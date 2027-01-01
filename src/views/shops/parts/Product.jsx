import { useState } from 'react';
import { Link } from 'react-router-dom';
import { variantOf } from '@app/models/shops/Variant.js';
import OptionPicker from '@views/shops/parts/OptionPicker.jsx';
import PhotoPicker from '@views/shops/parts/PhotoPicker.jsx';
import Photo from '@components/photos/Photo.jsx';
import Plate from '@components/photos/Plate.jsx';
import { usePreview } from '@app/hooks/shops/usePreview.js';
import { addToCart, useCart } from '@app/hooks/carts/useCart.js';

// Before a size is picked, a listing whose sizes differ in price shows the lowest and highest.
function priceLabel(item, size) {
  if (size?.price) return size.price;
  const prices = (item.sizes || []).map((entry) => entry.price).filter(Boolean);
  if (!prices.length) return item.price;
  const first = prices[0];
  const last = prices[prices.length - 1];
  return first === last ? first : `${first} to ${last}`;
}

// The photos are what this page is for, so they are asked for with the document rather than
// after layout: a lazy photo here would be the last request open and the first one lost.
export default function Product({ item, plate, eager, wide = false }) {
  const { colors, sizes, photos } = item;
  // Nothing is chosen for the buyer: a default color or size gets ordered by mistake.
  const [colorId, setColorId] = useState(null);
  const [sizeId, setSizeId] = useState(null);
  const [view, setView] = useState(0);
  const { items } = useCart();
  const preview = usePreview(colors ? colors.length : 0, Boolean(colorId));

  const color = colors?.find((entry) => entry.id === colorId);
  const size = sizes?.find((entry) => entry.id === sizeId);
  const shownColor = colors && (color || colors[preview]);
  const image = colors ? shownColor.image : photos?.[view];
  const detail = colors ? shownColor.label : view > 0 && photos[view].label;
  const variant = variantOf(item, color, size);
  const missing = colors && !color ? 'Pick a Color' : sizes && !size ? 'Pick a Size' : '';
  const price = priceLabel(item, size);
  const inCart = items.find((line) => line.id === variant.id)?.quantity || 0;

  return (
    <li className={wide ? 'grid gap-8 md:grid-cols-2 md:items-center md:gap-12' : 'flex flex-col'}>
      <div>
        <div
          className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl ${image?.ground === 'white' ? 'bg-white' : 'sheen bg-ink-800'} ${wide ? 'md:aspect-square' : ''}`}
        >
          {image ? (
            <Photo
              image={image}
              plate={plate}
              alt={detail ? `${item.name}, ${detail}` : item.name}
              eager={eager}
              className={
                image.ground === 'photo'
                  ? 'absolute inset-0 h-full w-full object-cover'
                  : 'absolute inset-[6%] h-[88%] w-[88%] object-contain'
              }
              plateClassName="h-3/4 w-auto"
            />
          ) : (
            <Plate name={plate} className="h-3/4 w-auto" />
          )}
        </div>
        {photos?.length > 1 ? (
          <PhotoPicker name={item.name} photos={photos} shown={view} onPick={setView} />
        ) : null}
      </div>
      <div className={wide ? '' : 'mt-4'}>
        <h2
          className={
            wide ? 'text-2xl font-semibold leading-snug' : 'text-lg font-semibold leading-snug'
          }
        >
          {item.name}
        </h2>
        {price ? <p className={`mt-2 font-mono ${wide ? 'text-xl' : 'text-sm'}`}>{price}</p> : null}
        {colors ? (
          <OptionPicker
            name={`${item.id}-color`}
            legend="Color"
            options={colors}
            value={colorId}
            onPick={setColorId}
          />
        ) : null}
        {sizes ? (
          <OptionPicker
            name={`${item.id}-size`}
            legend="Size"
            options={sizes}
            value={sizeId}
            onPick={setSizeId}
          />
        ) : null}
        <p className="label mt-6 inline-flex w-fit bg-signal-500 px-2 py-1 font-bold text-on-signal">
          Earns Entries
        </p>
        <button
          type="button"
          disabled={!item.onSale || Boolean(missing)}
          onClick={() => addToCart(variant.id)}
          className="btn-line mt-4 w-full disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 hover:opacity-90"
        >
          {!item.onSale ? 'Drops Soon' : missing || 'Add to Cart'}
        </button>
        {inCart ? (
          <Link
            to="/cart"
            className="tap label mt-2 flex min-h-11 items-center justify-center text-bone-300 underline underline-offset-2 hover:text-bone-50 cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500"
          >
            {inCart} in Cart, View Cart
          </Link>
        ) : null}
      </div>
    </li>
  );
}
