// Fall-toned gradient placeholders, ported 1:1 from the original design's
// .ph-1..ph-13 background definitions. Used whenever a gallery/hero slot
// doesn't have a real photo yet (e.g. a landing page an admin hasn't
// finished uploading images for) so the page still reads as fully designed.
const GRADIENTS = [
  'radial-gradient(120% 90% at 30% 20%, #515151 0%, #202020 60%), linear-gradient(160deg,#353535,#151515)',
  'linear-gradient(150deg,#646464 0%, #292929 70%)',
  'radial-gradient(100% 100% at 70% 30%, #757575 0%, #2b2b2b 65%)',
  'linear-gradient(200deg,#434343 0%, #171717 75%)',
  'radial-gradient(120% 90% at 20% 80%, #8d8d8d 0%, #202020 65%)',
  'linear-gradient(135deg,#545454 0%, #1b1b1b 70%)',
  'radial-gradient(100% 100% at 50% 50%, #666666 0%, #1e1e1e 70%)',
  'linear-gradient(170deg,#7f7f7f 0%, #242424 70%)',
  'radial-gradient(110% 90% at 80% 20%, #575757 0%, #1a1a1a 65%)',
  'linear-gradient(160deg,#9f9f9f 0%, #292929 75%)',
  'radial-gradient(100% 100% at 25% 75%, #6b6b6b 0%, #171717 65%)',
  'linear-gradient(140deg,#4d4d4d 0%, #121212 70%)',
  'radial-gradient(120% 90% at 60% 30%, #8d8d8d 0%, #1b1b1b 65%)',
];

export function placeholderGradient(seed: number): string {
  const idx = ((seed % GRADIENTS.length) + GRADIENTS.length) % GRADIENTS.length;
  return GRADIENTS[idx];
}

export function PhotoPlaceholder({ seed, label }: { seed: number; label?: string }) {
  return (
    <div className="relative h-full w-full" style={{ backgroundImage: placeholderGradient(seed) }}>
      {label && (
        <span className="absolute inset-0 flex items-center justify-center px-3 text-center font-body text-[10px] uppercase tracking-[0.18em] text-white/55">
          {label}
        </span>
      )}
    </div>
  );
}
