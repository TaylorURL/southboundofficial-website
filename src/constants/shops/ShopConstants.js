// Decal art in /public/shop has no background, so it sits on any theme.
const photo = (name, height) => ({ src: `/shop/${name}-640.webp`, width: 640, height });

const CLASSIC = {
  black: photo('decal-classic-black', 274),
  blue: photo('decal-classic-blue', 270),
  red: photo('decal-classic-red', 273),
  white: photo('decal-classic-white', 272),
};

const RACING = [
  {
    id: 'white-black',
    label: 'White and Black, Red Script',
    swatch: 'linear-gradient(135deg, #ffffff 50%, #0a0a0a 50%)',
    image: { src: '/shop/decal-racing-white-black-800.webp', width: 800, height: 252 },
  },
  {
    id: 'black-red',
    label: 'Black, Red Script',
    swatch: 'linear-gradient(135deg, #0a0a0a 50%, #e30b0b 50%)',
    image: { src: '/shop/decal-racing-black-red-800.webp', width: 800, height: 241 },
  },
  {
    id: 'white-red',
    label: 'White and Red',
    swatch: 'linear-gradient(135deg, #ffffff 50%, #e8211d 50%)',
    image: { src: '/shop/decal-racing-white-red-800.webp', width: 800, height: 254 },
  },
  {
    id: 'white-navy',
    label: 'White and Navy',
    swatch: 'linear-gradient(135deg, #ffffff 50%, #04205f 50%)',
    image: { src: '/shop/decal-racing-white-navy-800.webp', width: 800, height: 260 },
  },
  {
    id: 'light-blue',
    label: 'Light Blue',
    swatch: '#a6c9e6',
    image: { src: '/shop/decal-racing-light-blue-800.webp', width: 800, height: 244 },
  },
  {
    id: 'mexico',
    label: 'Mexican Flag',
    swatch: 'linear-gradient(90deg, #a81c2c 34%, #ffffff 34% 66%, #0b4a2c 66%)',
    image: { src: '/shop/decal-racing-mexico-800.webp', width: 800, height: 253 },
  },
  {
    id: 'camo',
    label: 'Camo',
    swatch: 'conic-gradient(#8a937c 25%, #5f4a3b 25% 50%, #d9cbb8 50% 75%, #2a2a28 75%)',
    image: { src: '/shop/decal-racing-camo-800.webp', width: 800, height: 255 },
  },
  {
    id: 'glitter',
    label: 'Pink and Blue Glitter',
    swatch: 'linear-gradient(90deg, #ee6f9f, #8e93b8, #3f7f92)',
    image: { src: '/shop/decal-racing-glitter-800.webp', width: 800, height: 247 },
  },
];

const SUERTE = [
  {
    id: 'holographic',
    label: 'Holographic Letters',
    swatch: 'linear-gradient(135deg, #7de3f4, #f7ee5a, #f06ad0)',
    image: { src: '/shop/decal-suerte-holographic-800.webp', width: 800, height: 527 },
  },
  {
    id: 'black',
    label: 'Black Letters',
    swatch: 'linear-gradient(135deg, #0a0a0a 60%, #59d6cf 60%)',
    image: { src: '/shop/decal-suerte-black-800.webp', width: 800, height: 527 },
  },
];

// The apparel photos have a white background, so they sit on a white tile (`ground: 'white'`).
const HAT = [
  {
    ...{ src: '/shop/hat-suede-front-900.webp', width: 900, height: 600 },
    label: 'Front',
    ground: 'white',
  },
  {
    ...{ src: '/shop/hat-suede-right-900.webp', width: 900, height: 600 },
    label: 'Headed South side',
    ground: 'white',
  },
  {
    ...{ src: '/shop/hat-suede-left-900.webp', width: 900, height: 600 },
    label: 'Need $ To Be Fast side',
    ground: 'white',
  },
];
const HOODIE = [
  {
    ...{ src: '/shop/hoodie-route-front-900.webp', width: 900, height: 985 },
    label: 'Front',
    ground: 'white',
  },
  {
    ...{ src: '/shop/hoodie-route-back-900.webp', width: 900, height: 1080 },
    label: 'Back',
    ground: 'white',
  },
];
const BILLETES = [
  { ...{ src: '/shop/decal-billetes-800.webp', width: 800, height: 343 }, label: 'Decal' },
  {
    ...{ src: '/shop/decal-billetes-real-900.webp', width: 900, height: 675 },
    label: 'Printed decal',
    ground: 'photo',
  },
];

export const CATEGORIES = [
  { id: 'shirts', plate: 'tee', label: 'Shirts', image: null },
  { id: 'hoodies', plate: 'hoodie', label: 'Hoodies', image: HOODIE[0] },
  { id: 'caps', plate: 'cap', label: 'Caps', image: HAT[0] },
  { id: 'decals', plate: 'decal', label: 'Decals', image: CLASSIC.red },
];

// One entry per listing. `colors` and `sizes` are optional: a listing that has them shows a picker,
// and a size may carry its own price. `photos` are the views of a listing that has one color.
// Nothing can be bought until `onSale` is true, so a hoodie can't be ordered before its sizes are known.
export const DROP = [
  { id: 'tee', name: 'SouthBound Tee', category: 'shirts', price: '', onSale: false },
  {
    id: 'route-hoodie',
    name: 'Route to Riches Hoodie',
    category: 'hoodies',
    price: '$45',
    onSale: false,
    photos: HOODIE,
  },
  {
    id: 'suede-hat',
    name: 'SouthBound Suede Hat',
    category: 'caps',
    price: '$40',
    onSale: false,
    photos: HAT,
  },
  {
    id: 'classic-decal',
    name: 'SouthBound Classic Decal',
    category: 'decals',
    price: '',
    onSale: false,
    colors: [
      { id: 'red', label: 'Red', swatch: '#eb1c19', image: CLASSIC.red },
      { id: 'black', label: 'Black', swatch: '#000000', image: CLASSIC.black },
      { id: 'blue', label: 'Light Blue', swatch: '#88b8e1', image: CLASSIC.blue },
      { id: 'white', label: 'White', swatch: '#ffffff', image: CLASSIC.white },
    ],
  },
  {
    id: 'racing-decal',
    name: 'SouthBound Racing Decal',
    category: 'decals',
    price: '$15',
    onSale: true,
    colors: RACING,
  },
  {
    id: 'billetes-decal',
    name: 'Que Hablen Los Billetes Decal',
    category: 'decals',
    price: '$12',
    onSale: true,
    photos: BILLETES,
  },
  {
    id: 'suerte-decal',
    name: 'No Nacimos Con Suerte Decal',
    category: 'decals',
    price: '$12',
    onSale: true,
    colors: SUERTE,
  },
  {
    id: 'pay-to-play-decal',
    name: 'Pay To Play Decal',
    category: 'decals',
    price: '$8',
    onSale: true,
    photos: [
      { ...{ src: '/shop/decal-pay-to-play-800.webp', width: 800, height: 268 }, label: 'Decal' },
    ],
  },
];

// The exact thing a buyer picked. Its id is what the cart stores and what checkout prices.
export function variantOf(listing, color, size) {
  const picks = [color, size].filter(Boolean);
  return {
    id: [listing.id, ...picks.map((pick) => pick.id)].join('-'),
    name: [listing.name, ...picks.map((pick) => pick.label)].join(', '),
    price: size?.price || listing.price,
    onSale: listing.onSale,
  };
}

// Everything that can be bought right now. The cart and checkout both read this list.
export const FOR_SALE = DROP.flatMap((listing) =>
  (listing.colors || [null]).flatMap((color) =>
    (listing.sizes || [null]).map((size) => variantOf(listing, color, size)),
  ),
).filter((variant) => variant.onSale && variant.price);

// Flat shipping charged once per order, e.g. '$6', or '$0' to ship free. Checkout stays closed
// while it is empty, so an order can't go out before the client has set what shipping costs.
export const SHIPPING = '';
