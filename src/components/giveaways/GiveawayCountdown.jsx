import { GIVEAWAY, LIVE } from '@constants/giveaways/GiveawayConstants.js';
import Countdown from '@components/giveaways/Countdown.jsx';

export function GiveawayCountdown() {
  if (!LIVE) return null;
  return (
    <div className="mt-8">
      <Countdown endsAt={GIVEAWAY.endsAt} />
    </div>
  );
}
