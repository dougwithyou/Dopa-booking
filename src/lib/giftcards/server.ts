import 'server-only';
import { createHmac } from 'crypto';
import type Stripe from 'stripe';
import type { AdminDb } from '@/app/api/_lib/payments';
import type { Locale } from '@/types/db';
import { sendGiftCardEmails } from '@/lib/email';
import { GIFT_CARD } from './config';

// No 0/O or 1/I/L, so a code read off a printed card is never ambiguous.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function codeSecret(): string {
  const secret = process.env.GIFT_CARD_SECRET || process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error('GIFT_CARD_SECRET or STRIPE_WEBHOOK_SECRET must be set');
  return secret;
}

/**
 * The gift card's code is derived from its Checkout Session, so the webhook
 * and the thank-you page always arrive at the same code for the same sale
 * (no race, no duplicate codes), and nobody can work one out without the
 * server secret.
 */
export function giftCodeForSession(sessionId: string): string {
  const digest = createHmac('sha256', codeSecret()).update(`gift-card:${sessionId}`).digest();
  let out = '';
  for (let i = 0; i < 6; i += 1) out += ALPHABET[digest[i] % ALPHABET.length];
  return `${GIFT_CARD.codePrefix}${out}`;
}

export type GiftCardDetails = {
  sessionId: string;
  code: string;
  recipientName: string;
  fromName: string;
  buyerName: string;
  buyerEmail: string | null;
  locale: Locale;
};

function meta(session: Stripe.Checkout.Session, key: string): string {
  const value = session.metadata?.[key];
  return typeof value === 'string' ? value : '';
}

export function isGiftCardSession(session: Stripe.Checkout.Session): boolean {
  return meta(session, 'type') === 'gift_card';
}

export function giftCardDetails(session: Stripe.Checkout.Session): GiftCardDetails {
  const locale = meta(session, 'locale') === 'en' ? 'en' : 'es';
  return {
    sessionId: session.id,
    code: giftCodeForSession(session.id),
    recipientName: meta(session, 'recipientName'),
    fromName: meta(session, 'fromName'),
    buyerName: meta(session, 'buyerName'),
    buyerEmail: session.customer_details?.email ?? session.customer_email ?? null,
    locale,
  };
}

/**
 * Creates the gift card's one-use discount code once its Checkout Session is
 * paid, and emails the buyer (and Doug) the first time only. Safe to call
 * from both the webhook and the thank-you page: the code is unique per
 * studio, so a second call inserts nothing and sends nothing.
 */
export async function fulfillGiftCard(
  db: AdminDb,
  session: Stripe.Checkout.Session
): Promise<GiftCardDetails | null> {
  if (!isGiftCardSession(session)) return null;
  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') return null;
  const studioId = meta(session, 'studioId');
  if (!studioId) {
    console.error('[gift-card] paid session without studioId', { sessionId: session.id });
    return null;
  }

  const details = giftCardDetails(session);
  const { data, error } = await db
    .from('discount_codes')
    .upsert(
      {
        studio_id: studioId,
        code: details.code,
        type: 'fixed',
        value: GIFT_CARD.priceCents,
        currency: GIFT_CARD.currency,
        expires_at: GIFT_CARD.codeExpiresAt,
        landing_page_id: null,
        promo_param: null,
        max_uses: 1,
        is_active: true,
      },
      { onConflict: 'studio_id,code', ignoreDuplicates: true }
    )
    .select('id');
  if (error) throw error;

  const inserted = Array.isArray(data) && data.length > 0;
  if (inserted) {
    console.info('[gift-card] code created', { sessionId: session.id });
    await sendGiftCardEmails({ ...details, amountCents: session.amount_total ?? GIFT_CARD.priceCents });
  }
  return details;
}
