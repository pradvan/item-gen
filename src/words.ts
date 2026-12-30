export type WordKind = 'gun' | 'worn' | 'pocket';

/** Names for an epic or a legendary, which has one of its own. */
export const OWN_NAMES: Record<'gun' | 'worn', readonly string[]> = {
  gun: [
    'Last Word', 'Quiet Argument', 'Customs Declaration', 'Second Opinion', 'Long Goodbye', 'Dry Dock', 'Paid In Full', 'Kind Regards', 'Return To Sender', 'Hard Vacuum', 'Closing Time', 'Cold Shoulder',
    'Loose Change', 'Night Shift', 'Dead Reckoning', 'The Understudy', 'Red Ledger', 'Fair Warning', 'Widow Maker\'s Mark', 'Polite Request', 'Overdue Notice', 'Grave Mistake', 'North Star', 'Open Door Policy',
  ],
  worn: [
    'Borrowed Time', 'Old Faithful', 'Thick Skin', 'Second Wind', 'The Long Coat', 'Hull Plate Nine', 'Good Standing', 'Rainy Day', 'Safe Harbour', 'Iron Lung', 'Lucky Number', 'The Bulkhead',
    'Storm Shutter', 'Hard Landing', 'Quiet Night In', 'Captain\'s Table', 'Nine Lives', 'The Undertow',
  ],
};

/** One line on the card. What it does is in the numbers; this is who it is. */
export const WORDS: Record<WordKind, readonly string[]> = {
  gun: [
    'Somebody filed the number off.', 'It pulls a little to the left. You get used to it.', 'The grip is worn to another hand.', 'Factory grease still in the action.', 'Three notches. The fourth was never finished.',
    'It was issued, lost, sold and found.', 'Smells of coolant and pennies.', 'The safety is a suggestion.', 'A sticker says THIS WAY UP.', 'It has been under water. It did not mind.',
    'Kept clean by someone who had time.', 'The manual was longer than the war.', 'Rebuilt twice, from the same parts.', 'It hums when nobody is talking.', 'A dock crew had a raffle for it.',
    'Signed on the inside, where it hurts to look.',
  ],
  worn: [
    'The dent is from before.', 'It fits better after the first hit.', 'Patched by a careful hand.', 'Somebody else\'s name on the collar.', 'It has stopped worse than you will meet.', 'A size too honest.',
    'The lining is newer than the outside.', 'Smells of rain on hot metal.', 'It was somebody\'s good one.', 'Certified by an office that no longer exists.', 'Warm, even in the cold sections.', 'It creaks when you lie.',
  ],
  pocket: [
    'Best before a date nobody can read.', 'One use. Read nothing, press here.', 'Not for resale. Resold.', 'The seal is good. Probably.', 'Every crew has a drawer of these.', 'Keep away from children and captains.',
    'It works faster than it should.', 'Tastes of tin.',
  ],
};
