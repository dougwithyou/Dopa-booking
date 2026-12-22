import type { Metadata } from 'next';
import { BrandLogo } from '@/components/BrandLogo';
import { GiftCardVisual } from '@/components/giftcards/GiftCardVisual';
import { GiftCardForm } from '@/components/giftcards/GiftCardForm';
import { giftCardSalesOpen } from '@/lib/giftcards/config';

export const dynamic = 'force-dynamic';

const COPY = {
  es: {
    eyebrow: 'Gift card · Navidad 2026',
    title: 'Regala un recuerdo.',
    lead: 'Una mini sesión de exteriores con Hi Dopa Studio para quien más quieres. Cómprala antes del 31 de diciembre y la usan cuando quieran en 2027.',
    price: '$100',
    priceNote: 'pago único',
    realValue: 'Quien la recibe obtiene una sesión con un valor real de $250.',
    includesTitle: 'Incluye',
    includes: [
      'Sesión de 20 minutos en exteriores',
      'En Bishop’s Garden (Catedral Nacional), Rock Creek Park, el Tidal Basin o los monumentos de DC',
      'Hasta 5 personas',
      'Más de 10 fotos editadas en galería digital',
      'Válida para sesiones hasta el 31 de diciembre de 2027',
      'Valor real de la sesión: $250',
    ],
    howTitle: 'Cómo funciona',
    how: [
      'Escribe para quién es y de parte de quién.',
      'Te llega por email la tarjeta con su código, lista para regalar o imprimir.',
      'La persona reserva en book.hidopastudio.com y escribe el código al pagar.',
    ],
    terms:
      'Solo para sesiones de fotos (primavera, verano, otoño, Navidad y familiares), no para eventos, en uno de estos lugares de DC: Bishop’s Garden de la Catedral Nacional, Rock Creek Park, el Tidal Basin o los monumentos de DC. Un solo uso, no canjeable por efectivo. Si prefieren una sesión más larga, la tarjeta cubre el valor de la mini sesión y pagan la diferencia. Sujeta a disponibilidad; si llueve, cambiamos la fecha sin costo.',
    form: {
      recipientName: 'Para (quien la recibe)',
      fromName: 'De parte de',
      buyerName: 'Tu nombre',
      buyerEmail: 'Tu email (ahí te enviamos la tarjeta)',
      submit: 'Comprar gift card · $100',
      processing: 'Abriendo el pago…',
      error: 'No pudimos abrir el pago. Intenta de nuevo en un momento.',
      closed: 'La venta de gift cards de Navidad ya terminó.',
    },
    closedTitle: 'La venta de gift cards terminó',
    closedBody: 'Las gift cards de Navidad se vendieron hasta el 31 de diciembre de 2026. Si ya tienes una, reserva en book.hidopastudio.com con tu código.',
  },
  en: {
    eyebrow: 'Gift card · Christmas 2026',
    title: 'Give a memory.',
    lead: 'An outdoor mini session with Hi Dopa Studio for someone you love. Buy it before December 31 and they can use it any time in 2027.',
    price: '$100',
    priceNote: 'one-time payment',
    realValue: 'The person who receives it gets a session with a real value of $250.',
    includesTitle: 'Includes',
    includes: [
      '20-minute outdoor session',
      'At Bishop’s Garden (National Cathedral), Rock Creek Park, the Tidal Basin or the DC monuments',
      'Up to 5 people',
      '10+ edited photos in a digital gallery',
      'Valid for sessions until December 31, 2027',
      'Real value of the session: $250',
    ],
    howTitle: 'How it works',
    how: [
      'Tell us who it is for and who it is from.',
      'We email you the card with its code, ready to give or print.',
      'They book at book.hidopastudio.com and enter the code at checkout.',
    ],
    terms:
      'Photo sessions only (spring, summer, fall, Christmas and family), not events, at one of these DC locations: Bishop’s Garden at the National Cathedral, Rock Creek Park, the Tidal Basin or the DC monuments. One use, not redeemable for cash. If they prefer a longer session, the card covers the mini session and they pay the difference. Subject to availability; if it rains, we reschedule at no cost.',
    form: {
      recipientName: 'To (who receives it)',
      fromName: 'From',
      buyerName: 'Your name',
      buyerEmail: 'Your email (we send the card here)',
      submit: 'Buy gift card · $100',
      processing: 'Opening checkout…',
      error: "We couldn't open checkout. Please try again in a moment.",
      closed: 'Christmas gift card sales have ended.',
    },
    closedTitle: 'Gift card sales have ended',
    closedBody: 'Christmas gift cards were on sale until December 31, 2026. If you have one, book at book.hidopastudio.com with your code.',
  },
} as const;

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const es = params.locale !== 'en';
  return {
    title: es ? 'Gift card de Navidad · Hi Dopa Studio' : 'Christmas gift card · Hi Dopa Studio',
    description: es
      ? 'Regala una mini sesión de exteriores de 20 minutos, válida todo 2027.'
      : 'Give a 20-minute outdoor mini session, valid all of 2027.',
  };
}

export default function GiftCardPage({ params }: { params: { locale: string } }) {
  const locale = params.locale === 'en' ? 'en' : 'es';
  const t = COPY[locale];
  const open = giftCardSalesOpen();

  return (
    <main className="min-h-screen bg-parchment text-ink">
      <div className="flex items-center justify-between px-[6vw] py-[22px]">
        <a href={`/${locale}`} aria-label="Hi Dopa Studio">
          <BrandLogo className="h-7 text-ink" />
        </a>
        <a
          href={locale === 'es' ? '/en/gift-card' : '/es/gift-card'}
          className="font-body text-[11px] uppercase tracking-[0.18em] text-ink/60 hover:text-ink"
        >
          {locale === 'es' ? 'English' : 'Español'}
        </a>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-[6vw] pb-20 pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <section>
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{t.eyebrow}</span>
          <h1 className="mt-3 font-display text-[clamp(40px,7vw,76px)] font-black leading-[1] tracking-[-0.03em]">{t.title}</h1>
          <p className="mt-4 max-w-[46ch] font-body text-[15px] font-light leading-[1.7] text-ink/70">{t.lead}</p>
          <div className="mt-14 -rotate-2">
            <GiftCardVisual locale={locale} />
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/50">{t.includesTitle}</h2>
              <ul className="mt-3 space-y-2 font-body text-sm text-ink">
                {t.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/50">{t.howTitle}</h2>
              <ol className="mt-3 space-y-2 font-body text-sm text-ink">
                {t.how.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-ink text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="lg:pt-24">
          <div className="border border-ink/10 bg-white p-6 sm:p-8">
            {open ? (
              <>
                <div className="mb-6 border-b border-ink/10 pb-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-4xl font-black tracking-[-0.02em]">{t.price}</span>
                    <span className="font-body text-xs uppercase tracking-[0.14em] text-ink/50">{t.priceNote}</span>
                  </div>
                  <p className="mt-2 font-body text-sm font-semibold text-ink">{t.realValue}</p>
                </div>
                <GiftCardForm locale={locale} copy={t.form} />
              </>
            ) : (
              <>
                <h2 className="font-display text-2xl font-black">{t.closedTitle}</h2>
                <p className="mt-3 font-body text-sm text-ink/70">{t.closedBody}</p>
              </>
            )}
          </div>
          <p className="mt-5 font-body text-xs leading-relaxed text-ink/50">{t.terms}</p>
        </section>
      </div>
    </main>
  );
}
