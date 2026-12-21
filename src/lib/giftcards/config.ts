// Christmas 2026 gift card: a 20-minute outdoor mini session that a client
// buys for someone else. Sold on /[locale]/gift-card until the end of
// Dec 31, 2026 (New York time); each sale creates a one-use discount code
// worth the card's price, valid for bookings until the end of Dec 31, 2027.
//
// The amount is never shown to the recipient: their card reads "valid for
// one mini session". Buyers see the price on the purchase page.

export const GIFT_CARD = {
  /** Price the buyer pays, and the value of the code they get, in cents. */
  priceCents: 10000,
  currency: 'usd',
  /** Sales close at the end of Dec 31, 2026 in New York (UTC-5). */
  salesEndAt: '2027-01-01T05:00:00Z',
  /** Codes work for bookings until the end of Dec 31, 2027 in New York. */
  codeExpiresAt: '2028-01-01T05:00:00Z',
  codePrefix: 'DOPA26-',
  minutes: 20,
  maxPeople: 5,
  photos: 10,
} as const;

export function giftCardSalesOpen(at: number = Date.now()): boolean {
  return at < Date.parse(GIFT_CARD.salesEndAt);
}
