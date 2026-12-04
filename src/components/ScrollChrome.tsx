import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * Micro-detalles de navegación móvil:
 * 1. Barra de progreso fija de 2px (#D92323) en el borde superior.
 * 2. Botón flotante minimalista (↑) que aparece después de pasar el Hero.
 */
export function ScrollChrome() {
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollUI = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const heroEl = document.getElementById('hero-scrollytelling');
      const heroThreshold = heroEl
        ? Math.max(300, heroEl.offsetHeight - window.innerHeight * 0.4)
        : window.innerHeight * 2.2;

      setShowBackToTop(scrollTop > heroThreshold);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollUI);
      }
    };

    updateScrollUI();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleScrollTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Barra de progreso global ultradelgada (2px) en borde superior */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-[#D92323]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Botón flotante minimalista para volver arriba */}
      <button
        type="button"
        onClick={handleScrollTop}
        aria-label="Volver arriba"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 min-w-[44px] min-h-[44px] w-11 h-11 rounded-full bg-[#161616]/95 hover:bg-[#D92323] border border-[#262626] hover:border-[#D92323] text-neutral-200 hover:text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.85)] backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92323] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>
    </>
  );
}
