import { Link } from 'react-router-dom';
import { BRAND } from '@constants/brand/BrandConstants.js';
import { LIVE } from '@constants/giveaways/GiveawayConstants.js';
import InstagramIcon from '@components/icons/InstagramIcon.jsx';

// Shared by the home page's first screen and the Giveaway page, so both say the same thing.
export function GiveawayActions() {
  return (
    <div className="mt-8 flex w-full max-w-md flex-col gap-3">
      <Link
        to="/shop"
        className="btn-signal h-14 text-sm cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 hover:opacity-90"
      >
        Shop to Enter
      </Link>
      <Link
        to="/rules"
        className="btn-signal-line h-14 text-sm cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 hover:opacity-90"
      >
        Official Rules
      </Link>
      {LIVE ? null : (
        <a
          href={BRAND.instagram.url}
          target="_blank"
          rel="noreferrer"
          className="btn-line h-14 text-sm cursor-pointer active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-500 hover:opacity-90"
        >
          <InstagramIcon />@{BRAND.instagram.handle}
        </a>
      )}
    </div>
  );
}
