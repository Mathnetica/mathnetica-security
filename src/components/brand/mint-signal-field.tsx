"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type MintSignalFieldProps = {
  className?: string;
  label?: string;
};

/**
 * Editorial technical field — Tokenex-inspired network motion,
 * rendered in Mathnetica mint / graphite (no decorative gradients).
 */
export function MintSignalField({
  className,
  label = "Mathnetica signal field visualisation",
}: MintSignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const nodes = Array.from({ length: 28 }, (_, i) => ({
      x: 0.08 + ((i * 0.137) % 0.84),
      y: 0.18 + ((i * 0.211) % 0.64),
      r: 1.2 + (i % 4) * 0.45,
      pulse: i * 0.37,
    }));

    const links: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        if (dx * dx + dy * dy < 0.045) links.push([i, j]);
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(t: number) {
      if (!ctx || !width || !height) return;

      // Graphite ground
      ctx.fillStyle = "#151a18";
      ctx.fillRect(0, 0, width, height);

      // Soft mint wash (flat, no gradient stack)
      ctx.fillStyle = "rgba(159, 212, 192, 0.06)";
      ctx.fillRect(0, 0, width, height);

      // Fine technical grid
      ctx.strokeStyle = "rgba(183, 223, 200, 0.08)";
      ctx.lineWidth = 1;
      const step = Math.max(36, Math.floor(width / 28));
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      const cx = width * 0.62;
      const cy = height * 0.48;
      const phase = reduceMotion ? 0 : t * 0.00035;

      // Concentric scan rings (Tokenex-like focal system)
      for (let i = 0; i < 4; i++) {
        const radius =
          Math.min(width, height) * (0.12 + i * 0.09) +
          Math.sin(phase * 2 + i) * (reduceMotion ? 0 : 6);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(131, 200, 170, ${0.22 - i * 0.04})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Sweep arc
      if (!reduceMotion) {
        const sweep = (phase * 1.4) % (Math.PI * 2);
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(width, height) * 0.28, sweep, sweep + 0.55);
        ctx.strokeStyle = "rgba(183, 223, 200, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Crosshair
      ctx.strokeStyle = "rgba(232, 238, 234, 0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 18, cy);
      ctx.lineTo(cx + 18, cy);
      ctx.moveTo(cx, cy - 18);
      ctx.lineTo(cx, cy + 18);
      ctx.stroke();
      ctx.strokeRect(cx - 5, cy - 5, 10, 10);

      // Network links
      for (const [a, b] of links) {
        const na = nodes[a];
        const nb = nodes[b];
        const ax = na.x * width;
        const ay = na.y * height;
        const bx = nb.x * width;
        const by = nb.y * height;
        const live =
          reduceMotion
            ? 0.35
            : 0.2 + 0.35 * Math.abs(Math.sin(phase * 3 + na.pulse));
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(131, 200, 170, ${live})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Nodes
      for (const node of nodes) {
        const x = node.x * width;
        const y = node.y * height;
        const glow = reduceMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(phase * 4 + node.pulse);
        ctx.beginPath();
        ctx.arc(x, y, node.r * glow, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(183, 223, 200, 0.85)";
        ctx.fill();
      }

      // Horizon tick marks
      ctx.strokeStyle = "rgba(183, 223, 200, 0.25)";
      const hy = height * 0.78;
      ctx.beginPath();
      ctx.moveTo(width * 0.06, hy);
      ctx.lineTo(width * 0.94, hy);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const x = width * (0.08 + i * 0.075);
        ctx.beginPath();
        ctx.moveTo(x, hy - 4);
        ctx.lineTo(x, hy + 4);
        ctx.stroke();
      }
    }

    function loop(now: number) {
      draw(now);
      if (!reduceMotion) raf = requestAnimationFrame(loop);
    }

    resize();
    draw(0);
    if (!reduceMotion) raf = requestAnimationFrame(loop);

    const onResize = () => {
      resize();
      draw(performance.now());
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className={cn(
        "relative aspect-[2.35/1] w-full overflow-hidden bg-hero-graphite",
        className,
      )}
      role="img"
      aria-label={label}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />
    </div>
  );
}
