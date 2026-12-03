import Hero from '@views/home/parts/Hero.jsx';
import Shop from '@components/shop/Shop.jsx';

// The giveaway, then the tiles. The page ends on the tiles, and each one opens
// its own page rather than scrolling further down this one.
export default function HomeView() {
  return (
    <>
      <Hero />
      <Shop />
    </>
  );
}
