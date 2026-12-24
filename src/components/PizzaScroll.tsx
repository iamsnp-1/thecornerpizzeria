"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import {
  PIZZA_FRAMES_COUNT,
  getPizzaFramePath,
} from "@/data/pizzaStory";
import { PizzaTextOverlays } from "./PizzaTextOverlays";

/**
 * Seamless terracotta wash matching the exact left-to-right gradient of
 * `Frames assests/ezgif-frame-*.jpg` (#691805 → #a63417 → #bc4722).
 */
const FRAME_MATCHED_BG =
  "radial-gradient(ellipse 68% 72% at 62% 52%, rgba(206, 92, 46, 0.85) 0%, rgba(169, 50, 21, 0) 68%), linear-gradient(108deg, #691805 0%, #862210 26%, #a63417 58%, #bc4722 86%, #b23d1c 100%)";

export function PizzaScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(PIZZA_FRAMES_COUNT).fill(null)
  );
  const currentFrameRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Gentle spring keeps scrubbing velvety without sluggish lag
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.0005,
  });

  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const drawFrame = useCallback((requestedIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images = imagesRef.current;
    let img = images[requestedIndex];

    // If user scrubs ahead before a frame loads, show the nearest loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      let fallback: HTMLImageElement | null = null;
      for (let d = 1; d < PIZZA_FRAMES_COUNT; d++) {
        const lower = requestedIndex - d;
        const upper = requestedIndex + d;
        if (
          lower >= 0 &&
          images[lower]?.complete &&
          images[lower]!.naturalWidth > 0
        ) {
          fallback = images[lower];
          break;
        }
        if (
          upper < PIZZA_FRAMES_COUNT &&
          images[upper]?.complete &&
          images[upper]!.naturalWidth > 0
        ) {
          fallback = images[upper];
          break;
        }
      }
      img = fallback;
    }

    if (!img) return;

    const cssWidth = canvas.clientWidth;
    const cssHeight = canvas.clientHeight;
    if (cssWidth === 0 || cssHeight === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // Responsive "contain" fit centered cleanly inside the canvas box
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.min(cssWidth / iw, cssHeight / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const offsetX = (cssWidth - drawW) / 2;
    const offsetY = (cssHeight - drawH) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = requestedIndex;
  }, []);

  const scheduleDraw = useCallback(
    (index: number) => {
      currentFrameRef.current = index;
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        drawFrame(currentFrameRef.current);
      });
    },
    [drawFrame]
  );

  // Preload frame 0 immediately, then progressively load remaining 95 frames
  useEffect(() => {
    let cancelled = false;
    const images = imagesRef.current;

    const loadSingle = (idx: number) =>
      new Promise<void>((resolve) => {
        if (cancelled) return resolve();
        const img = new window.Image();
        img.decoding = "async";
        img.src = getPizzaFramePath(idx);
        img.onload = () => {
          if (cancelled) return resolve();
          images[idx] = img;
          if (idx === 0) {
            setFirstFrameReady(true);
            scheduleDraw(0);
          } else if (idx === currentFrameRef.current) {
            scheduleDraw(idx);
          }
          resolve();
        };
        img.onerror = () => resolve();
      });

    // Load opening frame first, then fill the rest in parallel batches
    loadSingle(0).then(async () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion || cancelled) return;

      const batchSize = 8;
      for (let start = 1; start < PIZZA_FRAMES_COUNT; start += batchSize) {
        if (cancelled) break;
        const batch: Promise<void>[] = [];
        for (
          let j = start;
          j < Math.min(start + batchSize, PIZZA_FRAMES_COUNT);
          j++
        ) {
          batch.push(loadSingle(j));
        }
        await Promise.all(batch);
      }
    });

    return () => {
      cancelled = true;
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [scheduleDraw]);

  // Keep canvas sharp and centered across window resizes / orientation changes
  useEffect(() => {
    const handleResize = () => {
      lastDrawnFrameRef.current = -1;
      scheduleDraw(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [scheduleDraw]);

  // Map scroll progress (0 → 1) to frame index (0 → 95)
  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      const frameIndex = Math.round(clamped * (PIZZA_FRAMES_COUNT - 1));
      if (frameIndex !== lastDrawnFrameRef.current) {
        scheduleDraw(frameIndex);
      }
    });
  }, [smoothProgress, scheduleDraw]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Sourdough pizza scroll experience"
      className="relative h-[500vh] w-full text-[#f5e6d3] on-dark"
      style={{ background: FRAME_MATCHED_BG }}
    >
      {/* Screen-reader semantic heading without cluttering the visual canvas */}
      <h1 className="sr-only">
        The Corner Pizzeria — Our Special Sourdough Pizza in Dhule
      </h1>

      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center"
        style={{ background: FRAME_MATCHED_BG }}
      >
        {/* Top ambient legibility scrim so fixed navbar reads crisply */}
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-28 z-10 bg-gradient-to-b from-[#4d1103]/45 to-transparent"
          aria-hidden="true"
        />

        {/* Responsive centered canvas wrapper:
            shrink-0 prevents flex shrinking so on phones the pizza (~35% of the 16:9 frame)
            scales cleanly to ~50% of screen width while edges feather invisibly into the backdrop. */}
        <div className="relative z-0 shrink-0 w-[142vw] max-w-none sm:w-[96vw] md:w-full md:max-w-[1440px] aspect-[16/9] max-h-[100svh] flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className={`w-full h-full block transition-opacity duration-500 ${
              firstFrameReady ? "opacity-100" : "opacity-0"
            }`}
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Synchronized editorial typography overlays */}
        <PizzaTextOverlays progress={smoothProgress} />

        {/* Subtle scroll prompt on frame 1 — lifted on mobile to clear the floating list bar */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute bottom-24 sm:bottom-14 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#f5e6d3]/90"
          aria-hidden="true"
        >
          <span className="font-subdisplay text-[10px] uppercase tracking-[0.28em] font-semibold">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </motion.div>

        {/* Minimal hairline progress track along bottom viewport edge */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-[#f5e6d3]/15 z-30"
          aria-hidden="true"
        >
          <motion.div
            style={{ scaleX: progressBarScaleX, transformOrigin: "0% 50%" }}
            className="h-full w-full bg-[#f7c89b]"
          />
        </div>
      </div>
    </section>
  );
}
