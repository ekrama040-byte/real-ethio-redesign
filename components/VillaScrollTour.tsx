"use client";

import { useEffect, useRef, useState } from "react";

const START_FRAME = 3; // Starts at ezgif-frame-003.webp (full-brightness opening title)
const END_FRAME = 272; // Includes every frame through ezgif-frame-272.webp
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1; // 270 active frames

const FRAME_PREFIX = "/frames/ezgif-frame-";
const FRAME_EXT = ".webp"; // change to ".webp" or ".png" if needed

function getFrameSrc(index: number) {
  return `${FRAME_PREFIX}${String(START_FRAME + index).padStart(3, "0")}${FRAME_EXT}`;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.min(Math.max(v, min), max);
}

export default function VillaScrollTour() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array(TOTAL_FRAMES).fill(null)
  );
  const frameRef = useRef(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [progress, setProgress] = useState(0);

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const imgs = imagesRef.current;
    let img = imgs[index];

    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = imgs[index - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          img = prev;
          break;
        }
        const next = imgs[index + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          img = next;
          break;
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawH = width / imgRatio;
      offsetY = (height - drawH) / 2;
    } else {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Preload all 270 frames (003 -> 272)
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    let cursor = 0;
    const CONCURRENCY = 20;

    const loadNext = () => {
      if (cancelled || cursor >= TOTAL_FRAMES) return;
      const i = cursor++;
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameSrc(i);

      const done = () => {
        if (cancelled) return;
        imagesRef.current[i] = img;
        loaded++;
        setLoadedCount(loaded);
        if (i === frameRef.current || i === 0) drawFrame(frameRef.current);
        loadNext();
      };

      img.onload = done;
      img.onerror = done;
    };

    for (let c = 0; c < CONCURRENCY; c++) loadNext();
    return () => {
      cancelled = true;
    };
  }, []);

  // Scroll -> exact frame sync
  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        const p = clamp(-rect.top / Math.max(scrollable, 1));

        const frameIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.round(p * (TOTAL_FRAMES - 1))
        );

        frameRef.current = frameIndex;
        setProgress(p);
        drawFrame(frameIndex);
      });
    };

    const onResize = () => drawFrame(frameRef.current);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const loaderPct = Math.min(
    100,
    Math.round((loadedCount / TOTAL_FRAMES) * 100)
  );
  const isReady = loadedCount >= TOTAL_FRAMES;

  return (
    <section
      ref={sectionRef}
      aria-label="Real Ethio Virtual Villa Tour"
      className="relative h-[860vh] w-full bg-[#2b000c]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#000000]">
        {/* Full-bleed 272-frame tour canvas */}
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* La Vida–style veil preloader (#2b000c background, Mulish tight display, breathing mark) */}
        {!isReady && (
          <div className="absolute inset-0 z-40 flex flex-col justify-between bg-[#2b000c] p-8 text-[#ffffff] sm:p-14">
            <div className="flex items-center justify-between text-[17.5px] leading-[1.48]">
              <span className="lv-veil-breathe inline-flex h-[44px] w-[36px] items-center justify-center border border-[#ffffff]/40 text-[14.5px] font-semibold tracking-[-0.04em]">
                RE
              </span>
              <span className="text-[14.5px] text-[#80666d]">Addis Ababa</span>
            </div>

            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <p className="max-w-xl text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[92px]">
                The detail is the difference
              </p>
              <span className="text-[55.5px] font-semibold leading-[1.02] tracking-[-0.04em] tabular-nums sm:text-[92px]">
                {String(loaderPct).padStart(2, "0")}
              </span>
            </div>
          </div>
        )}

        {/* Signature La Vida vertical scroll cue (fades as soon as scrolling begins) */}
        <a
          href="#about"
          className="absolute bottom-8 right-8 z-10 flex items-center gap-4 text-[17.5px] text-[#f5f2ee] transition-opacity duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ opacity: Math.max(0, 1 - progress * 20) }}
        >
          <span>Scroll</span>
          <span className="relative block h-10 w-[1px] overflow-hidden bg-[#f5f2ee]/30">
            <span className="scroll-cue__bar absolute left-0 top-0 block h-4 w-[1px] bg-[#f5f2ee]" />
          </span>
        </a>

        {/* Minimal 2px bottom progress track in #2b000c / #ffffff */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-[#ffffff]/20">
          <div
            className="h-full bg-[#ffffff]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
}
