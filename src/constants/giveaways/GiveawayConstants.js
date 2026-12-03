// Leave a detail empty until it is settled, never a stand-in: visitors read it as real.
// The hero and the Official Rules page both read these values, so they always agree.
export const GIVEAWAY = {
  number: '',
  prize: '',
  // Approximate retail value in whole dollars with no symbol, as the rules state it
  prizeValue: '',
  // A photo of the prize under /public, e.g. '/giveaway/prize.webp'
  image: '',
  // ISO 8601 with an offset, e.g. '2026-10-01T09:00:00-05:00'
  startsAt: '',
  endsAt: '',
  // Entries one order earns, and the entries one free mail-in entry earns.
  entriesPerOrder: '',
  entriesPerFreeEntry: '',
};

export const ENTRY_STEPS = ['Shop', 'Check Out', 'Entered'];

export const LIVE = Boolean(GIVEAWAY.prize && !Number.isNaN(Date.parse(GIVEAWAY.endsAt)));

export const HEADLINE = LIVE
  ? GIVEAWAY.prize
  : GIVEAWAY.number
    ? `Giveaway No. ${GIVEAWAY.number}`
    : 'Prize Reveal Soon';
