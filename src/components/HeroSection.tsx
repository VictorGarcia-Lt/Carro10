import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { HERO_MEDIA } from '../data/menuData';

const TOTAL_FRAMES = 120; // 10 fotogramas por segundo (12.0s)
const LERP_FACTOR = 0.15;

type FrameSource = ImageBitmap | HTMLCanvasElement;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getFrameStageOpacity(
  frame: number,
  startFrame: number,
  endFrame: number,
  options?: { isFirst?: boolean; isLast?: boolean }
): number {
  const fade = 4;

  if (options?.isFirst) {
    if (frame <= endFrame - fade) return 1;
    if (frame >= endFrame) return 0;
    return clamp((endFrame - frame) / fade, 0, 1);
  }

  if (options?.isLast) {
    if (frame < startFrame) return 0;
    if (frame >= startFrame + fade) return 1;
    return clamp((frame - startFrame) / fade, 0, 1);
  }

  if (frame < startFrame || frame > endFrame) return 0;
  if (frame < startFrame + fade) return clamp((frame - startFrame) / fade, 0, 1);
  if (frame > endFrame - fade) return clamp((endFrame - frame) / fade, 0, 1);
  return 1;
}

function seekVideoFrame(
  video: HTMLVideoElement,
  timeSec: number,
  isCancelled: () => boolean
): Promise<void> {
  return new Promise((resolve) => {
    if (isCancelled()) {
      resolve();
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      video.removeEventListener('seeked', onSeeked);
      window.clearTimeout(timer);
      resolve();
    };

    const onSeeked = () => finish();
    const timer = window.setTimeout(finish, 450);

    video.addEventListener('seeked', onSeeked, { once: true });
    try {
      video.currentTime = timeSec;
    } catch {
      finish();
    }
  });
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stage1Ref = useRef<HTMLDivElement | null>(null);
  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const stage3Ref = useRef<HTMLDivElement | null>(null);
  const layerCounterRef = useRef<HTMLSpanElement | null>(null);

  const [canvasReady, setCanvasReady] = useState(false);

  const framesRef = useRef<(FrameSource | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnIndexRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const canvas = canvasRef.current;
    if (!section || !sticky || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getAvailableFrame = (targetIdx: number): FrameSource | null => {
      const list = framesRef.current;
      const exact = list[targetIdx];
      if (exact) return exact;

      for (let i = targetIdx - 1; i >= 0; i--) {
        if (list[i]) return list[i];
      }
      for (let i = targetIdx + 1; i < TOTAL_FRAMES; i++) {
        if (list[i]) return list[i];
      }
      return null;
    };

    const drawFrameOnCanvas = (frameFloat: number, force = false) => {
      const frameIdx = clamp(Math.round(frameFloat), 0, TOTAL_FRAMES - 1);
      if (!force && frameIdx === lastDrawnIndexRef.current) return;

      const source = getAvailableFrame(frameIdx);
      if (!source) return;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      const fw = source.width;
      const fh = source.height;
      if (fw === 0 || fh === 0) return;

      const cssWidth = sticky.clientWidth || window.innerWidth;
      const isMobile = cssWidth < 768;

      const scale = isMobile ? (cw / fw) * 1.35 : Math.max(cw / fw, ch / fh);
      const drawW = fw * scale;
      const drawH = fh * scale;
      const offsetX = (cw - drawW) / 2;
      const offsetY = (ch - drawH) / 2;

      // Fondo absoluto #050505 para fusión óptica matemática con mix-blend-mode: lighten
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(source, offsetX, offsetY, drawW, drawH);

      lastDrawnIndexRef.current = frameIdx;
    };

    const updateStages = (frameFloat: number) => {
      const progress = clamp(frameFloat / (TOTAL_FRAMES - 1), 0, 1);

      // Contador dinámico de capas (01 al 05) según el scroll
      if (layerCounterRef.current) {
        const layerNum = clamp(Math.floor(progress * 4.99) + 1, 1, 5);
        layerCounterRef.current.textContent = `0${layerNum}`;
      }

      const op1 = getFrameStageOpacity(frameFloat, 0, 38, { isFirst: true });
      const op2 = getFrameStageOpacity(frameFloat, 42, 78);
      const op3 = getFrameStageOpacity(frameFloat, 82, 119, { isLast: true });

      const syncStage = (
        el: HTMLDivElement | null,
        opacity: number,
        allowPointerWhenVisible: boolean
      ) => {
        if (!el) return;
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
        const yOffset = prefersReducedMotion ? 0 : (1 - opacity) * 12;
        el.style.transform = `translate3d(0, ${yOffset.toFixed(2)}px, 0)`;
        el.style.pointerEvents =
          allowPointerWhenVisible && opacity > 0.3 ? 'auto' : 'none';
        el.setAttribute('aria-hidden', opacity <= 0.05 ? 'true' : 'false');
      };

      syncStage(stage1Ref.current, op1, false);
      syncStage(stage2Ref.current, op2, false);
      syncStage(stage3Ref.current, op3, true);
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayW = sticky.clientWidth || window.innerWidth;
      const displayH = sticky.clientHeight || window.innerHeight;
      const nextW = Math.max(1, Math.round(displayW * dpr));
      const nextH = Math.max(1, Math.round(displayH * dpr));

      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      drawFrameOnCanvas(currentFrameRef.current, true);
    };

    const tick = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;
      const factor = prefersReducedMotion ? 1 : LERP_FACTOR;
      const next = current + (target - current) * factor;

      if (Math.abs(target - next) < 0.05) {
        currentFrameRef.current = target;
        drawFrameOnCanvas(target);
        updateStages(target);
        rafIdRef.current = null;
        return;
      }

      currentFrameRef.current = next;
      drawFrameOnCanvas(next);
      updateStages(next);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight || window.innerHeight;
      const maxScrollable = Math.max(1, section.offsetHeight - stickyHeight);
      const progress = clamp(-rect.top / maxScrollable, 0, 1);

      targetFrameRef.current = progress * (TOTAL_FRAMES - 1);

      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      resizeCanvas();
      handleScroll();
    };

    resizeCanvas();
    updateStages(0);
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const hiddenVideo = document.createElement('video');
    hiddenVideo.src = HERO_MEDIA.videoSrc;
    hiddenVideo.muted = true;
    hiddenVideo.playsInline = true;
    hiddenVideo.preload = 'auto';
    hiddenVideo.crossOrigin = 'anonymous';

    const extractAllFrames = async () => {
      if (cancelled) return;

      const rawDuration =
        Number.isFinite(hiddenVideo.duration) && hiddenVideo.duration > 0
          ? hiddenVideo.duration
          : HERO_MEDIA.durationSeconds;

      const vw = hiddenVideo.videoWidth || 1280;
      const vh = hiddenVideo.videoHeight || 720;

      const maxExtractW = window.innerWidth < 768 ? 720 : 1080;
      const extractScale = Math.min(1, maxExtractW / vw);
      const extractW = Math.max(1, Math.round(vw * extractScale));
      const extractH = Math.max(1, Math.round(vh * extractScale));

      const scratchCanvas = document.createElement('canvas');
      scratchCanvas.width = extractW;
      scratchCanvas.height = extractH;
      const scratchCtx = scratchCanvas.getContext('2d', {
        willReadFrequently: false,
      });
      if (!scratchCtx) return;

      const captureCurrentFrame = async (index: number) => {
        scratchCtx.drawImage(hiddenVideo, 0, 0, extractW, extractH);

        let frameObj: FrameSource;
        if (typeof window.createImageBitmap === 'function') {
          frameObj = await window.createImageBitmap(scratchCanvas);
        } else {
          const fallbackCanvas = document.createElement('canvas');
          fallbackCanvas.width = extractW;
          fallbackCanvas.height = extractH;
          const fbCtx = fallbackCanvas.getContext('2d');
          fbCtx?.drawImage(scratchCanvas, 0, 0);
          frameObj = fallbackCanvas;
        }

        if (cancelled) {
          if ('close' in frameObj) frameObj.close();
          return;
        }

        framesRef.current[index] = frameObj;

        if (index === 0) {
          setCanvasReady(true);
          drawFrameOnCanvas(currentFrameRef.current, true);
        } else if (Math.round(currentFrameRef.current) === index) {
          drawFrameOnCanvas(currentFrameRef.current, true);
        }
      };

      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (cancelled) break;

        const targetTime =
          i === 0
            ? 0.01
            : clamp(
                (i / (TOTAL_FRAMES - 1)) * (rawDuration - 0.04),
                0.01,
                rawDuration - 0.04
              );

        await seekVideoFrame(hiddenVideo, targetTime, () => cancelled);
        if (cancelled) break;

        await captureCurrentFrame(i);
      }
    };

    let extractionStarted = false;
    const startExtraction = () => {
      if (extractionStarted) return;
      if (hiddenVideo.readyState < 1) return;
      extractionStarted = true;
      void extractAllFrames();
    };

    hiddenVideo.addEventListener('loadeddata', startExtraction, { once: true });
    hiddenVideo.addEventListener('loadedmetadata', startExtraction, {
      once: true,
    });
    hiddenVideo.load();

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }

      hiddenVideo.removeEventListener('loadeddata', startExtraction);
      hiddenVideo.removeEventListener('loadedmetadata', startExtraction);
      hiddenVideo.src = '';
      hiddenVideo.load();

      for (let i = 0; i < framesRef.current.length; i++) {
        const frame = framesRef.current[i];
        if (frame && 'close' in frame) {
          frame.close();
        }
        framesRef.current[i] = null;
      }
    };
  }, []);

  return (
    <section
      id="hero-scrollytelling"
      ref={sectionRef}
      aria-label="Historia visual de EL CARRO 10"
      className="relative h-[360vh] bg-[#050505]"
    >
      {/* Contenedor Sticky 100svh sobre negro absoluto #050505 */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#050505]"
      >
        {/* Resplandor ambiental brasa (#D92323 al 10%) detrás del canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(217, 35, 35, 0.10) 0%, transparent 66%)',
          }}
        />

        {/* Canvas HTML5 con fusión óptica mix-blend-mode: lighten + máscara radial */}
        <canvas
          id="hero-canvas"
          ref={canvasRef}
          aria-hidden="true"
          style={{
            mixBlendMode: 'lighten',
            maskImage:
              'radial-gradient(circle at 50% 50%, black 40%, transparent 82%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 50%, black 40%, transparent 82%)',
          }}
          className={`absolute inset-0 w-full h-full md:translate-x-[10%] lg:translate-x-[12%] contrast-[1.06] brightness-[0.97] pointer-events-none transition-opacity duration-500 ease-out ${
            canvasReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Legibilidad de texto lateral en desktop y fundido inferior hacia #0D0D0D */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/50 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 md:h-40 bg-gradient-to-t from-[#0D0D0D] via-[#050505]/65 to-transparent pointer-events-none"
        />

        {/* 4 marcas de mira minimalistas (1px, estilo visor de cámara) + coordenadas y contador de capas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-16 bottom-3 sm:inset-x-6 sm:top-20 sm:bottom-6 z-20"
        >
          {/* Esquina superior izquierda */}
          <div className="absolute top-0 left-0 flex items-center gap-2">
            <span className="w-3 h-3 border-t border-l border-white/25" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase">
              36°30&apos;S · SAN NICOLÁS
            </span>
          </div>

          {/* Esquina superior derecha: contador dinámico de capas (01 al 05) */}
          <div className="absolute top-0 right-0 flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-[0.16em] text-neutral-400 uppercase tabular-nums">
              CAPA{' '}
              <span ref={layerCounterRef} className="text-[#FBC02D]">
                01
              </span>{' '}
              / 05
            </span>
            <span className="w-3 h-3 border-t border-r border-white/25" />
          </div>

          {/* Esquina inferior izquierda */}
          <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/25" />

          {/* Esquina inferior derecha */}
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/25" />
        </div>

        {/* Los 3 mensajes flotantes sincronizados */}
        <div className="relative z-10 h-full max-w-6xl mx-auto px-4 sm:px-6">
          {/* ETAPA 1: Frames 0 al 38 */}
          <div
            ref={stage1Ref}
            className="absolute inset-0 px-4 sm:px-6 pt-24 pb-8 md:pt-20 md:pb-0 flex flex-col justify-between md:justify-center will-change-[opacity,transform]"
            style={{
              opacity: 1,
              visibility: 'visible',
              transform: 'translate3d(0, 0, 0)',
            }}
          >
            <div className="max-w-xl lg:max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-md bg-[#D92323]/20 border border-[#D92323]/55 text-[#ff6b6b] text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase mb-2.5 sm:mb-4">
                EL CARRO 10 · SAN NICOLÁS
              </span>

              <h1 className="font-display text-[clamp(2.35rem,7.8vw,5.25rem)] leading-[0.94] tracking-wide text-white uppercase [text-wrap:balance]">
                NO ES SOLO COMIDA AL PASO.
              </h1>
            </div>

            <div className="max-w-lg md:mt-5">
              <p className="text-sm sm:text-lg text-neutral-200 leading-relaxed mb-3 sm:mb-6">
                Desliza para descubrir cómo armamos el verdadero sabor de la
                plaza.
              </p>

              <div
                aria-hidden="true"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#FBC02D]"
              >
                <span>Desliza</span>
                <ArrowDown className="w-4 h-4 animate-gentle-float" />
              </div>
            </div>
          </div>

          {/* ETAPA 2: Frames 42 al 78 */}
          <div
            ref={stage2Ref}
            aria-hidden="true"
            className="absolute inset-0 px-4 sm:px-6 pt-24 pb-8 md:pt-20 md:pb-0 flex flex-col justify-between md:justify-center will-change-[opacity,transform] pointer-events-none"
            style={{
              opacity: 0,
              visibility: 'hidden',
              transform: 'translate3d(0, 12px, 0)',
            }}
          >
            <div className="max-w-xl lg:max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-md bg-[#7CB342]/15 border border-[#7CB342]/45 text-[#9ccc65] text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase mb-2.5 sm:mb-4">
                INGREDIENTES AL MOMENTO
              </span>

              <h2 className="font-display text-[clamp(2.15rem,7.2vw,4.75rem)] leading-[0.94] tracking-wide text-white uppercase [text-wrap:balance]">
                MECHADA JUGOSA.{' '}
                <span className="text-[#7CB342]">PALTA FRESCA.</span>{' '}
                <span className="text-[#FBC02D]">MAYO CASERA.</span>
              </h2>
            </div>

            <div className="max-w-lg md:mt-5">
              <p className="text-sm sm:text-lg text-neutral-200 leading-relaxed">
                Pan frica dorado en plancha y porciones generosas sin atajos.
              </p>
            </div>
          </div>

          {/* ETAPA 3: Frames 82 al 119 */}
          <div
            ref={stage3Ref}
            aria-hidden="true"
            className="absolute inset-0 px-4 sm:px-6 pt-24 pb-8 md:pt-20 md:pb-0 flex flex-col justify-between md:justify-center will-change-[opacity,transform] pointer-events-none"
            style={{
              opacity: 0,
              visibility: 'hidden',
              transform: 'translate3d(0, 12px, 0)',
            }}
          >
            <div className="max-w-xl lg:max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-md bg-[#D92323] text-white text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase mb-2.5 sm:mb-4">
                ATENCIÓN EN PUNTO FIJO
              </span>

              <h2 className="font-display text-[clamp(2.3rem,7.4vw,5rem)] leading-[0.94] tracking-wide text-white uppercase [text-wrap:balance]">
                CALIDAD, SABOR Y RAPIDEZ EN CADA BOCADO.
              </h2>
            </div>

            <div className="max-w-lg md:mt-7">
              <a
                href="#carta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-[#D92323] hover:bg-[#b91c1c] active:scale-[0.99] text-white text-sm sm:text-base font-semibold transition-all whitespace-nowrap shrink-0 shadow-[0_12px_32px_-8px_rgba(217,35,35,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explorar la Carta</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
