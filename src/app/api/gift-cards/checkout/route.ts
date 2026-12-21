import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { APP_METADATA_KEY, APP_METADATA_VALUE, getStripe, siteUrl, studioStripeOptions } from '@/lib/stripe';
import { adminDb, jsonError } from '@/app/api/_lib/payments';
import type { Studio } from '@/types/db';
import { GIFT_CARD, giftCardSalesOpen } from '@/lib/giftcards/config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const RequestSchema = z.object({
  buyerName: z.string().trim().min(1).max(80),
  buyerEmail: z.string().trim().email().max(200),
  recipientName: z.string().trim().min(1).max(60),
  fromName: z.string().trim().min(1).max(60),
  locale: z.enum(['es', 'en']).default('es'),
  website: z.string().optional(), // honeypot
});

/**
 * POST /api/gift-cards/checkout — "Buy gift card" on /[locale]/gift-card.
 * Creates a Stripe Checkout Session for the gift card price on the studio's
 * account. The webhook (or the thank-you page, whichever comes first) creates
 * the one-use code and emails the card.
 * 200: { url }   400: invalid_request   409: sales_closed
 */
export async function POST(request: NextRequest) {
  let payload: z.infer<typeof RequestSchema>;
  try {
    payload = RequestSchema.parse(await request.json());
  } catch {
    return jsonError(400, 'invalid_request');
  }
  if (payload.website) return jsonError(400, 'invalid_request');
  if (!giftCardSalesOpen()) return jsonError(409, 'sales_closed');

  const db = adminDb();
  const { data: studioRow } = await db
    .from('studios')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle();
  const studio = studioRow as Studio | null;
  if (!studio) return jsonError(500, 'no_studio');
  const target = studioStripeOptions(studio.stripe_account_id);
  if (!target) return jsonError(400, 'stripe_not_connected');

  const es = payload.locale === 'es';
  const base = `${siteUrl()}/${payload.locale}/gift-card`;
  try {
    const session = await getStripe().checkout.sessions.create(
      {
        mode: 'payment',
        locale: payload.locale,
        customer_email: payload.buyerEmail,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: GIFT_CARD.currency,
              unit_amount: GIFT_CARD.priceCents,
              product_data: {
                name: es
                  ? 'Gift card: mini sesión de exteriores (20 min)'
                  : 'Gift card: outdoor mini session (20 min)',
                description: es
                  ? `Para ${payload.recipientName}, de ${payload.fromName}. Válida todo 2027.`.slice(0, 250)
                  : `For ${payload.recipientName}, from ${payload.fromName}. Valid all of 2027.`.slice(0, 250),
              },
            },
          },
        ],
        metadata: {
          type: 'gift_card',
          studioId: studio.id,
          buyerName: payload.buyerName,
          recipientName: payload.recipientName,
          fromName: payload.fromName,
          locale: payload.locale,
          [APP_METADATA_KEY]: APP_METADATA_VALUE,
        },
        payment_intent_data: {
          description: `Gift card — ${payload.recipientName} (de ${payload.fromName})`.slice(0, 1000),
          metadata: { type: 'gift_card' },
        },
        success_url: `${base}/gracias?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: base,
      },
      target.options
    );
    if (!session.url) return jsonError(502, 'stripe_session_failed');
    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('[gift-cards/checkout] Stripe session failed', error);
    return jsonError(502, 'stripe_session_failed');
  }
}
