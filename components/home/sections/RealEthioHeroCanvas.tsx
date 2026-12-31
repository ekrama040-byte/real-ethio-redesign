"use client";

import { useEffect, useRef } from "react";

const START_FRAME = 3; // Skip frames 001–002 to avoid initial fade-in
const END_FRAME = 272;
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1;

function frameSrc(index: number): string {
  const num = String(START_FRAME + index).padStart(3, "0");
  return `/frames/ezgif-frame-${num}.webp`;
}

export default function RealEthioHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loaded: boolean[] = new Array(TOTAL_FRAMES).fill(false);
    let currentFrame = 0;
    let lastDrawn = -1;
    let rafId = 0;
    let destroyed = false;

    const drawFrame = (idx: number, force = false) => {
      if (!force && idx === lastDrawn && loaded[idx]) return;

      let img = loaded[idx] ? images[idx] : null;
      if (!img) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          if (idx - offset >= 0 && loaded[idx - offset]) {
            img = images[idx - offset];
            break;
          }
          if (idx + offset < TOTAL_FRAMES && loaded[idx + offset]) {
            img = images[idx + offset];
            break;
          }
        }
      }
      if (!img || !img.naturalWidth || !img.naturalHeight) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.clientWidth || window.innerWidth;
      const ch = canvas.clientHeight || window.innerHeight;
      const pw = Math.round(cw * dpr);
      const ph = Math.round(ch * dpr);

      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = pw / ph;
      let drawW = pw;
      let drawH = ph;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawH = ph;
        drawW = ph * imgRatio;
        offsetX = (pw - drawW) * 0.5;
      } else {
        drawW = pw;
        drawH = pw / imgRatio;
        offsetY = (ph - drawH) * 0.5;
      }

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawn = idx;
    };

    const loadSingle = (idx: number) => {
      if (images[idx]) return;
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(idx);
      images[idx] = img;
      img.onload = () => {
        if (destroyed) return;
        loaded[idx] = true;
        if (idx === Math.round(currentFrame) || lastDrawn === -1) {
          drawFrame(Math.round(currentFrame), true);
        }
      };
    };

    // Load frame 003 immediately, then keyframes, then fill in the rest
    loadSingle(0);
    const loadQueue: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i += 6) if (i !== 0) loadQueue.push(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) if (i % 6 !== 0) loadQueue.push(i);

    let queueCursor = 0;
    const pumpQueue = () => {
      if (destroyed) return;
      for (let b = 0; b < 8 && queueCursor < loadQueue.length; b++) {
        loadSingle(loadQueue[queueCursor++]);
      }
      if (queueCursor < loadQueue.length) {
        window.setTimeout(pumpQueue, 30);
      }
    };
    pumpQueue();

    const computeScrollProgress = (): number => {
      const stage = canvas.closest(".hero-stage") as HTMLElement | null;
      if (!stage) {
        const maxScroll = Math.max(window.innerHeight * 3, 1);
        return Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(stage.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      return scrolled / scrollable;
    };

    const tick = () => {
      if (destroyed) return;
      const targetFrame = computeScrollProgress() * (TOTAL_FRAMES - 1);
      currentFrame += (targetFrame - currentFrame) * 0.2;
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame)));
      drawFrame(idx);
      rafId = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      drawFrame(Math.round(currentFrame), true);
    };

    window.addEventListener("resize", onResize, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero__video is-drawn"
      style={{ opacity: 1 }}
      aria-hidden="true"
    />
  );
}
