import { BUSINESS_INFO } from '../data/menuData';

export function MarqueeRibbon() {
  return (
    <div
      aria-label="Sello de identidad EL CARRO 10"
      className="marquee-wrapper relative z-20 overflow-hidden bg-gradient-to-r from-[#140707] via-[#220A0A] to-[#140707] border-y border-[#D92323]/25 py-2.5 select-none"
    >
      <div className="marquee-track">
        {[0, 1, 2, 3].map((copyIndex) => (
          <span
            key={copyIndex}
            aria-hidden={copyIndex > 0}
            className="font-display text-xs sm:text-sm tracking-[0.14em] text-neutral-200 uppercase whitespace-nowrap px-4"
          >
            {BUSINESS_INFO.marqueeText}
          </span>
        ))}
      </div>
    </div>
  );
}
