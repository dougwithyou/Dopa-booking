import { BrandLogo } from '@/components/BrandLogo';

// The gift card as the recipient sees it: black card, Hi Dopa Studio logo,
// "valid for one mini session". It never shows the price.
export function GiftCardVisual({
  locale,
  recipientName,
  fromName,
  code,
}: {
  locale: 'es' | 'en';
  recipientName?: string;
  fromName?: string;
  code?: string;
}) {
  const es = locale === 'es';
  const field = (label: string, value?: string) => (
    <div className="min-w-0">
      <div className="font-body text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45 sm:text-[10px]">{label}</div>
      <div className="mt-1 truncate border-b border-white/30 pb-1 font-display text-sm font-extrabold text-white sm:text-lg">
        {value || '\u00a0'}
      </div>
    </div>
  );
  return (
    <div className="relative w-full">
    <div className="relative aspect-[7/4] w-full overflow-hidden rounded-2xl bg-[#0b0b0b] p-[6%] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
      <img
        src="/brand/hi-dopa-studio-icon-white.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-[12%] top-[8%] h-[95%] opacity-[0.06]"
      />
      {/* Satin ribbon wrapped around the card, like a wrapped gift. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[85%] top-0 z-10 w-[5.5%] shadow-[0_0_12px_rgba(0,0,0,0.6)]"
        style={{
          background:
            'linear-gradient(90deg, #8d8d8d 0%, #e6e6e6 16%, #ffffff 34%, #d4d4d4 60%, #f2f2f2 82%, #8a8a8a 100%)',
        }}
      />
      <div className="relative flex h-full flex-col">
        <BrandLogo className="h-[9%] min-h-[14px] text-white" />
        <div className="mt-[5%] font-body text-[8px] font-semibold uppercase tracking-[0.28em] text-white/50 sm:text-[11px]">
          Gift card · Navidad 2026
        </div>
        <div className="mt-[2%] font-body text-[11px] text-white/80 sm:text-base">{es ? 'Válida para una' : 'Valid for one'}</div>
        <div className="font-display text-[clamp(26px,7vw,60px)] font-black leading-[0.95] tracking-[-0.03em]">
          {es ? 'Mini sesión' : 'Mini session'}
        </div>
        <div className="font-display text-[13px] font-extrabold sm:text-xl">{es ? 'de exteriores' : 'outdoors'}</div>
        <div className="mt-1 font-body text-[9px] text-white/60 sm:text-sm">
          {es ? '20 minutos · Hasta 5 personas · Más de 10 fotos editadas' : '20 minutes · Up to 5 people · 10+ edited photos'}
        </div>
        <div className="mt-auto grid grid-cols-[1fr_1fr_1.4fr] gap-[4%]">
          {field(es ? 'Para' : 'To', recipientName)}
          {field(es ? 'De' : 'From', fromName)}
          {field(es ? 'Código' : 'Code', code)}
        </div>
        <div className="mt-[2.5%] font-body text-[8px] text-white/45 sm:text-[11px]">
          {es ? 'Válida hasta el 31 de diciembre de 2027 · Reserva en book.hidopastudio.com' : 'Valid until December 31, 2027 · Book at book.hidopastudio.com'}
        </div>
      </div>
    </div>
      {/* Bow made from a generated satin-bow photo (cut out, transparent). */}
      <img
        src="/brand/gift-bow.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[76.25%] top-[-9%] z-20 w-[23%] drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}
