import { BrandLogo } from '@/components/BrandLogo';

// The gift card as the recipient sees it: black card, Hi Dopa Studio logo,
// "valid for one mini session", a gift bow on the corner. It never shows the
// price. Text is sized in container units (cqw) so the whole card scales with
// its width and nothing is cut off on a phone.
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
      <div className="font-body text-[length:1.5cqw] font-semibold uppercase tracking-[0.22em] text-white/45">{label}</div>
      <div className="mt-[0.6cqw] truncate border-b border-white/30 pb-[0.6cqw] font-display text-[length:2.8cqw] font-extrabold text-white">
        {value || '\u00a0'}
      </div>
    </div>
  );
  return (
    <div className="relative w-full" style={{ containerType: 'inline-size' }}>
      <div className="relative aspect-[7/4] w-full overflow-hidden rounded-2xl bg-[#0b0b0b] px-[6cqw] pb-[7.5cqw] pt-[5.5cqw] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
        <img
          src="/brand/hi-dopa-studio-icon-white.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-[12%] top-[8%] h-[95%] opacity-[0.06]"
        />
        <div className="relative flex h-full flex-col">
          <BrandLogo className="h-[4cqw] text-white" />
          <div className="mt-[3cqw] font-body text-[length:1.6cqw] font-semibold uppercase tracking-[0.28em] text-white/50">
            {es ? 'Gift card · Navidad 2026' : 'Gift card · Christmas 2026'}
          </div>
          <div className="mt-[1cqw] font-body text-[length:2.6cqw] text-white/80">{es ? 'Válida para una' : 'Valid for one'}</div>
          <div className="font-display text-[length:9cqw] font-black leading-[0.95] tracking-[-0.03em]">
            {es ? 'Mini sesión' : 'Mini session'}
          </div>
          <div className="font-display text-[length:3.4cqw] font-extrabold leading-tight">{es ? 'de exteriores' : 'outdoors'}</div>
          <div className="mt-[0.5cqw] font-body text-[length:2.1cqw] text-white/60">
            {es ? '20 minutos · Hasta 5 personas · Más de 10 fotos editadas' : '20 minutes · Up to 5 people · 10+ edited photos'}
          </div>
          <div className="mt-auto grid grid-cols-[1fr_1fr_1.4fr] gap-[4%]">
            {field(es ? 'Para' : 'To', recipientName)}
            {field(es ? 'De' : 'From', fromName)}
            {field(es ? 'Código' : 'Code', code)}
          </div>
          <div className="mt-[1.8cqw] font-body text-[length:1.6cqw] text-white/45">
            {es
              ? 'Válida hasta el 31 de diciembre de 2027 · Reserva en book.hidopastudio.com'
              : 'Valid until December 31, 2027 · Book at book.hidopastudio.com'}
          </div>
        </div>
      </div>
      {/* Gift bow on the top-right corner (generated satin-bow photo, cut out). */}
      <img
        src="/brand/gift-bow.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-3%] top-[-11%] z-20 w-[22%] rotate-[14deg] drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}
