import Hero from '@views/home/parts/Hero.jsx';
import Videos from '@components/videos/Videos.jsx';
import Shop from '@components/shops/Shop.jsx';

export default function HomeView() {
  return (
    <>
      <Hero />
      <Shop />
      <Videos />
    </>
  );
}
