import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type Stripe from 'stripe';
import { BrandLogo } from '@/components/BrandLogo';
import { GiftCardVisual } from '@/components/giftcards/GiftCardVisual';
import { PrintButton } from '@/components/giftcards/PrintButton';
import { APP_METADATA_KEY, APP_METADATA_VALUE, getStripe, studioStripeOptions } from '@/lib/stripe';
import { adminDb, fetchStudio } from '@/app/api/_lib/payments';
import { fulfillGiftCard, isGiftCardSession } from '@/lib/giftcards/server';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

const COPY = {
  es: {
    title: '¡Gracias! Tu gift card está lista.',
    body: 'También te la enviamos por email. Puedes imprimirla o guardarla desde aquí.',
    print: 'Imprimir o guardar como PDF',
    pendingTitle: 'Estamos confirmando tu pago',
    pendingBody: 'En cuanto Stripe lo confirme, te llega la gift card por email. Puedes recargar esta página en un minuto.',
    how: 'Para usarla: entra a book.hidopastudio.com, elige tu sesión de exteriores y escribe el código al pagar. Vale solo para sesiones de fotos (primavera, verano, otoño, Navidad y familiares), no para eventos, en uno de estos lugares de DC: Bishop’s Garden de la Catedral Nacional, Rock Creek Park, el Tidal Basin o los monumentos de DC.',
  },
  en: {
    title: 'Thank you! Your gift card is ready.',
    body: 'We also emailed it to you. You can print it or save it from here.',
    print: 'Print or save as PDF',
    pendingTitle: "We're confirming your payment",
    pendingBody: 'As soon as Stripe confirms it, the gift card arrives by email. You can reload this page in a minute.',
    how: 'To use it: go to book.hidopastudio.com, choose an outdoor session and enter the code at checkout. Photo sessions only (spring, summer, fall, Christmas and family), not events, at one of these DC locations: Bishop’s Garden at the National Cathedral, Rock Creek Park, the Tidal Basin or the DC monuments.',
  },
} as const;

/**
 * Thank-you page after paying for a gift card (Stripe success_url), and the
 * "view and print" link in the gift card email. Reads the Checkout Session
 * from Stripe; if it's paid, makes sure the code exists (the webhook may not
 * have arrived yet) and shows the card.
 */
export default async function GiftCardThanksPage({
  params,
  searchParams,
}: {
  params: { locale: string };
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams.session_id;
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) notFound();

  const db = adminDb();
  const { data: studioRow } = await db.from('studios').select('id').order('created_at', { ascending: true }).limit(1).maybeSingle();
  const studio = studioRow ? await fetchStudio(db, (studioRow as { id: string }).id) : null;
  const target = studio ? studioStripeOptions(studio.stripe_account_id) : null;
  if (!target) notFound();

  let session: Stripe.Checkout.Session;
  try {
    session = await getStripe().checkout.sessions.retrieve(sessionId, undefined, target.options);
  } catch {
    notFound();
  }
  if (!isGiftCardSession(session) || session.metadata?.[APP_METADATA_KEY] !== APP_METADATA_VALUE) notFound();

  const locale = params.locale === 'en' ? 'en' : 'es';
  const t = COPY[locale];
  const card = await fulfillGiftCard(db, session);

  return (
    <main className="min-h-screen bg-parchment px-[6vw] py-10 text-ink">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 print:hidden">
          <BrandLogo className="h-7 text-ink" />
        </div>
        {card ? (
          <>
            <div className="print:hidden">
              <h1 className="font-display text-[clamp(30px,5vw,48px)] font-black leading-[1.05] tracking-[-0.02em]">{t.title}</h1>
              <p className="mt-3 font-body text-[15px] text-ink/70">{t.body}</p>
            </div>
            <div className="mt-14">
              <GiftCardVisual
                locale={card.locale}
                recipientName={card.recipientName}
                fromName={card.fromName}
                code={card.code}
              />
            </div>
            <p className="mt-5 font-body text-sm text-ink/70">{t.how}</p>
            <div className="mt-6">
              <PrintButton label={t.print} />
            </div>
          </>
        ) : (
          <>
            <h1 className="font-display text-3xl font-black">{t.pendingTitle}</h1>
            <p className="mt-3 font-body text-[15px] text-ink/70">{t.pendingBody}</p>
          </>
        )}
      </div>
    </main>
  );
}
