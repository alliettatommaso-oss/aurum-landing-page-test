"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { tokens, labelStyle } from "../tokens";

const FRAME_COUNT = 144;
const framePath = (i: number) => `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`;

export default function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentIdxRef = useRef(0);
  const dimsRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;

    const drawFrame = (idx: number) => {
      const img = imagesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const { w: cw, h: ch } = dimsRef.current;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cw, ch);
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
      currentIdxRef.current = idx;
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      dimsRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(currentIdxRef.current);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i);
      imagesRef.current[i] = img;
      if (i === 0) {
        img.onload = () => {
          if (!cancelled) drawFrame(0);
        };
      }
    }

    let rafId = requestAnimationFrame(function loop() {
      const top = container.getBoundingClientRect().top;
      const progress = Math.max(
        0,
        Math.min(1, -top / (container.offsetHeight - window.innerHeight))
      );
      const target = Math.round(progress * (FRAME_COUNT - 1));
      if (target !== currentIdxRef.current) {
        drawFrame(target);
      }
      rafId = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ height: "300vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          width: "100vw",
          height: "100vh",
          overflow: "hidden",
          background: tokens.background,
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: "block", width: "100%", height: "100%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            background:
              "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 50%, transparent 100%)",
            padding: "clamp(1.5rem, 5vw, 5rem)",
            paddingBottom: "clamp(3rem, 8vw, 6rem)",
          }}
        >
          <motion.span
            style={{ ...labelStyle, marginBottom: "1.25rem" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            ESTABLISHED 2024
          </motion.span>
          <motion.h1
            style={{
              fontFamily: tokens.fontDisplay,
              fontWeight: 400,
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              color: tokens.textPrimary,
              marginBottom: "1.25rem",
              lineHeight: 1.05,
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
          >
            AURUM
          </motion.h1>
          <motion.p
            style={{
              fontFamily: tokens.fontBody,
              fontWeight: 300,
              fontSize: "1.05rem",
              color: tokens.textBody,
              maxWidth: "460px",
              marginBottom: "2rem",
              lineHeight: 1.6,
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          >
            Precision-crafted eyewear for those who see the world differently.
          </motion.p>
          <motion.a
            href="#features"
            style={{
              display: "inline-block",
              width: "fit-content",
              background: tokens.accent,
              color: "#000",
              fontFamily: tokens.fontBody,
              fontWeight: 500,
              fontSize: "0.7rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "0.9rem 2.6rem",
              pointerEvents: "auto",
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease: "easeOut" }}
            whileHover={{ backgroundColor: tokens.accentHover }}
          >
            Shop the Collection
          </motion.a>
        </div>
      </div>
    </div>
  );
}
