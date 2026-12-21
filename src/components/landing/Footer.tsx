import { BrandLogo } from '@/components/BrandLogo';

export function Footer({ studioName, tagline }: { studioName: string; tagline: string }) {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 bg-ink px-[6vw] py-11 text-center font-body text-[11px] tracking-[0.06em] text-[#9e9e9e] sm:flex-row sm:text-left">
      <span className="text-parchment">
        <BrandLogo alt={studioName} className="h-7" />
      </span>
      <span>{tagline}</span>
    </footer>
  );
}
