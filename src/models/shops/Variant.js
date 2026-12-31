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
