'use client';

import { useEffect, useRef } from 'react';

export interface ForestTreeProps {
  seed?: number;
  className?: string;
  interactive?: boolean;
  speed?: number;
  sway?: number;
}

type Leaf = { x: number; y: number; radius: number; tone: number; phase: number };

/** A reusable, softly animated dotted tree for the component library. */
export default function ForestTree({
  seed = 17,
  className = '',
  interactive = true,
  speed = 1,
  sway: swayAmount = 1,
}: ForestTreeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const ctx = context;
    const random = (() => {
      let state = seed >>> 0;
      return () => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return state / 4294967296;
      };
    })();
    const leaves: Leaf[] = [];
    const branches: { x: number; y: number; angle: number; length: number; width: number; depth: number }[] = [];

    const grow = (x: number, y: number, angle: number, length: number, width: number, depth: number) => {
      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;
      branches.push({ x, y, angle, length, width, depth });
      if (depth <= 2) {
        const count = depth === 0 ? 42 : depth === 1 ? 26 : 16;
        for (let i = 0; i < count; i += 1) {
          const a = random() * Math.PI * 2;
          const radius = Math.sqrt(random()) * (depth === 0 ? 52 : depth === 1 ? 40 : 28);
          leaves.push({
            x: endX + Math.cos(a) * radius,
            y: endY + Math.sin(a) * radius * 0.78,
            radius: 1 + random() * 2,
            tone: random(),
            phase: random() * Math.PI * 2,
          });
        }
      }
      if (depth === 0) return;
      const split = 0.38 + random() * 0.18;
      grow(endX, endY, angle - split, length * 0.72, width * 0.68, depth - 1);
      grow(endX, endY, angle + split, length * 0.72, width * 0.68, depth - 1);
      if (depth > 2 && random() > 0.45) {
        grow(endX, endY, angle + (random() - 0.5) * 0.2, length * 0.62, width * 0.58, depth - 1);
      }
    };

    grow(0, 0, -Math.PI / 2, 76, 10, 5);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let targetSway = 0;
    let currentSway = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw(performance.now());
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(width / 250, height / 270, 1.2);
      const scale = unit;
      currentSway += (targetSway - currentSway) * 0.035;
      const rootX = width / 2;
      const rootY = height * 0.93;
      const tilt = reducedMotion
        ? 0
        : Math.sin(time * 0.00045 * speed) * 0.018 * swayAmount + currentSway;
      ctx.save();
      ctx.translate(rootX, rootY);
      ctx.rotate(tilt);
      ctx.scale(scale, scale);

      branches.forEach((branch) => {
        const startX = branch.x;
        const startY = branch.y;
        const endX = startX + Math.cos(branch.angle) * branch.length;
        const endY = startY + Math.sin(branch.angle) * branch.length;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(
          (startX + endX) / 2 - Math.sin(branch.angle) * 3,
          (startY + endY) / 2 + Math.cos(branch.angle) * 3,
          endX,
          endY,
        );
        ctx.strokeStyle = branch.depth > 3 ? '#71826e' : '#506b56';
        ctx.lineWidth = Math.max(0.8, branch.width);
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      leaves.forEach((leaf) => {
        const shimmer = reducedMotion ? 0.82 : 0.62 + (Math.sin(time * 0.0012 * speed + leaf.phase) + 1) * 0.12;
        const colors = ['#c5e8a1', '#8fce85', '#4caa78', '#286a55', '#d8edb2'];
        ctx.globalAlpha = shimmer;
        ctx.beginPath();
        ctx.arc(leaf.x, leaf.y, leaf.radius, 0, Math.PI * 2);
        ctx.fillStyle = colors[Math.min(colors.length - 1, Math.floor(leaf.tone * colors.length))];
        ctx.fill();
      });
      ctx.restore();
      ctx.globalAlpha = 1;
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const pointerX = (event.clientX - bounds.left - bounds.width / 2) / Math.max(1, bounds.width / 2);
      targetSway = interactive
        ? Math.max(-0.16, Math.min(0.16, pointerX * 0.08 * swayAmount))
        : 0;
    };
    const onPointerLeave = () => { targetSway = 0; };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    if (interactive) {
      canvas.addEventListener('pointermove', onPointerMove);
      canvas.addEventListener('pointerleave', onPointerLeave);
    }
    draw(performance.now());

    return () => {
      observer.disconnect();
      if (interactive) {
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerleave', onPointerLeave);
      }
      cancelAnimationFrame(frame);
    };
  }, [seed, interactive, speed, swayAmount]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', touchAction: 'pan-y' }}
      aria-label="Animated dotted forest tree"
      role="img"
    />
  );
}
