import { GIVEAWAY, LIVE } from '@constants/giveaways/GiveawayConstants.js';

export function PrizePhoto() {
  if (!LIVE || !GIVEAWAY.image) return null;
  return (
    <img
      src={GIVEAWAY.image}
      alt={GIVEAWAY.prize}
      width="1200"
      height="800"
      className="mt-8 aspect-[3/2] w-full max-w-3xl rounded-2xl object-cover shadow-[0_30px_80px_rgb(var(--ink-950)/0.7)]"
    />
  );
}
