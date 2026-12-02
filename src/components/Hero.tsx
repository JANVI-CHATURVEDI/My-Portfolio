'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { AVATAR_B64 } from '../lib/forest-avatar';
import { EMAIL_URL } from '../lib/socials';
import { scrollToId } from '../utils/scroll';
import { useTheme } from './ThemeProvider';

const AVATAR_SIZE = 72;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

type BrushDot = {
  x: number;
  y: number;
  r?: number;
  size?: number;
  tone: number;
  depth?: number;
};

type BranchSegment = {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  w0: number;
  w1: number;
};

type TreeSprite = {
  wood: BrushDot[];
  canopy: BrushDot[];
  segments: BranchSegment[];
  scale: number;
  x: number;
  highlight: number;
  target: number;
  angle: number;
  velocity: number;
  swaySpeed: number;
  swayPhase: number;
  boundsMinX: number;
  boundsMaxX: number;
  boundsMinY: number;
  boundsMaxY: number;
  halfWidth: number;
  originX: number;
  originY: number;
  spriteWidth: number;
  spriteHeight: number;
  base?: HTMLCanvasElement;
  lit?: HTMLCanvasElement;
};

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const terrainRef = useRef<HTMLCanvasElement>(null);
  const avatarRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const rebuildRef = useRef<() => void>(() => {});
  const { theme } = useTheme();
  const prevThemeRef = useRef(theme);

  useEffect(() => {
    const root = rootRef.current;
    const terrainCanvas = terrainRef.current;
    const avatarCanvas = avatarRef.current;
    if (!root || !terrainCanvas || !avatarCanvas) return;
    const avatarContext = avatarCanvas.getContext('2d');
    if (!avatarContext) return;
    const avatarCtx = avatarContext as CanvasRenderingContext2D;

    const terrainContext = terrainCanvas.getContext('2d');
    if (!terrainContext) return;
    const terrainCtx: CanvasRenderingContext2D = terrainContext;

    const raw = Uint8Array.from(atob(AVATAR_B64), (c) => c.charCodeAt(0));
    const readCssVar = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
    const parseHexColor = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let terrainWidth = 0;
    let terrainHeight = 0;
    let dpr = 1;
    let animationStart = performance.now();
    let primaryRgb: number[] = [];
    let secondaryRgb: number[] = [];
    let backgroundCanvas: HTMLCanvasElement | null = null;
    let fireflyColor = 'rgb(225,224,190)';
    let pointerX = -1000;
    let pointerY = -1000;
    let hover = -1;
    let rafId = 0;
    let lastNow = 0;
    let lastDraw = 0;
    let activeUntil = 0;
    let visible = true;
    const FRAME_MS = 1000 / 60;

    const colors = () => {
      primaryRgb = parseHexColor(readCssVar('--c1'));
      secondaryRgb = parseHexColor(readCssVar('--c2'));
    };
    const mix = (a: number[], b: number[], t: number) =>
      a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    const isDarkBg = () => {
      const b = parseHexColor(readCssVar('--bg'));
      return b[0] + b[1] + b[2] < 384;
    };

    function makeTree(seed: number, scale: number) {
      let state = seed >>> 0;
      let branchState = (seed * 2654435761) >>> 0;
      const rnd = () => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return state / 4294967296;
      };
      const randBranch = () => {
        branchState = (branchState * 1103515245 + 12345) >>> 0;
        return branchState / 4294967296;
      };
      const wood: BrushDot[] = [];
      const canopy: BrushDot[] = [];
      const segments: BranchSegment[] = [];

      function grow(
        x: number,
        y: number,
        angle: number,
        len: number,
        width: number,
        depth: number
      ) {
        const nx = x + Math.cos(angle) * len;
        const ny = y + Math.sin(angle) * len;
        const bend = (randBranch() - 0.5) * len * 0.36;
        segments.push({
          x0: x,
          y0: y,
          cx: (x + nx) / 2 - Math.sin(angle) * bend,
          cy: (y + ny) / 2 + Math.cos(angle) * bend,
          x1: nx,
          y1: ny,
          w0: width,
          w1: depth <= 0 ? width * 0.2 : width * 0.7,
        });
        if (depth >= 1 && depth <= 3 && randBranch() > 0.4) {
          const ta = angle + (randBranch() < 0.5 ? -1 : 1) * (0.6 + randBranch() * 0.6);
          const tl = len * (0.32 + randBranch() * 0.25);
          const tx = nx + Math.cos(ta) * tl;
          const ty = ny + Math.sin(ta) * tl;
          segments.push({
            x0: nx,
            y0: ny,
            cx: (nx + tx) / 2 + (randBranch() - 0.5) * tl * 0.4,
            cy: (ny + ty) / 2 + (randBranch() - 0.5) * tl * 0.4,
            x1: tx,
            y1: ty,
            w0: width * 0.42,
            w1: width * 0.08,
          });
        }
        const count = Math.max(2, Math.ceil((len * scale) / 5.4));
        for (let j = 0; j <= count; j++) {
          const progress = j / count;
          const spread = (rnd() - 0.5) * width * (0.9 + progress * 0.3);
          wood.push({
            x: x + (nx - x) * progress + Math.cos(angle + Math.PI / 2) * spread,
            y: y + (ny - y) * progress + Math.sin(angle + Math.PI / 2) * spread,
            r: 0.7 + rnd() * 1.15,
            tone: rnd(),
            depth,
          });
        }
        if (depth <= 3 || (depth === 4 && rnd() > 0.55)) {
          const amount = depth <= 1 ? 14 : depth === 2 ? 10 : depth === 3 ? 6 : 4;
          const radius =
            (depth <= 1 ? 0.075 : depth === 2 ? 0.061 : depth === 3 ? 0.047 : 0.034) * scale;
          for (let k = 0; k < amount; k++) {
            const a = rnd() * Math.PI * 2;
            const radiusFactor = Math.sqrt(rnd());
            canopy.push({
              x: nx + (Math.cos(a) * radius * radiusFactor) / scale,
              y: ny + (Math.sin(a) * radius * radiusFactor * 0.72) / scale,
              size: 0.7 + rnd() * 1.6,
              tone: rnd(),
            });
          }
        }
        if (depth <= 0) return;
        const spread = 0.34 + rnd() * 0.22;
        const bend2 = (rnd() - 0.5) * 0.2;
        grow(nx, ny, angle - spread + bend2, len * (0.68 + rnd() * 0.08), width * 0.69, depth - 1);
        grow(nx, ny, angle + spread + bend2, len * (0.68 + rnd() * 0.08), width * 0.69, depth - 1);
        if (depth > 3 && rnd() > 0.48) {
          grow(nx, ny, angle + (rnd() - 0.5) * 0.24, len * 0.62, width * 0.58, depth - 1);
        }
      }

      grow(0, 0, -Math.PI / 2, scale * 0.22, scale * 0.027, 6);
      return { wood, canopy, segments, scale };
    }

    const treeSpecs: [number, number][] = [
      [0.025, 0.78], [0.095, 0.92], [0.16, 0.67], [0.225, 0.86], [0.29, 0.72],
      [0.355, 0.98], [0.425, 0.74], [0.5, 0.88], [0.57, 0.7], [0.635, 0.96],
      [0.705, 0.76], [0.77, 0.91], [0.835, 0.69], [0.9, 0.87], [0.975, 0.73],
    ];

    const trees: TreeSprite[] = treeSpecs.map(([x, s], i) => ({
      ...makeTree(12 + i * 17, s),
      x,
      highlight: 0,
      target: 0,
      angle: 0,
      velocity: 0,
      swaySpeed: 0.8 + ((i * 37) % 10) / 25,
      swayPhase: i * 1.7,
      boundsMinX: 0,
      boundsMaxX: 0,
      boundsMinY: 0,
      boundsMaxY: 0,
      halfWidth: 1,
      originX: 0,
      originY: 0,
      spriteWidth: 0,
      spriteHeight: 0,
    }));

    const fireflies = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.8,
      r: 0.6 + Math.random() * 1.1,
      phase: Math.random() * 6.28,
      speed: 0.0002 + Math.random() * 0.00035,
    }));

    function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
      const c = document.createElement('canvas');
      c.width = Math.ceil(w * dpr);
      c.height = Math.ceil(h * dpr);
      const x = c.getContext('2d')!;
      x.scale(dpr, dpr);
      return [c, x];
    }

    function drawDot(x: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
      x.beginPath();
      x.arc(cx, cy, r, 0, 6.283);
      x.fill();
    }

    function buildBg() {
      backgroundCanvas = document.createElement('canvas');
      backgroundCanvas.width = Math.round(terrainWidth * dpr);
      backgroundCanvas.height = Math.round(terrainHeight * dpr);
      const c = backgroundCanvas.getContext('2d');
      if (!c) return;
      c.scale(dpr, dpr);
      const sky = c.createLinearGradient(0, 0, 0, terrainHeight);
      sky.addColorStop(0, rgba(mix(primaryRgb, secondaryRgb, 0.45), 0.16));
      sky.addColorStop(0.48, rgba(mix(primaryRgb, secondaryRgb, 0.2), 0.055));
      sky.addColorStop(1, 'transparent');
      c.fillStyle = sky;
      c.fillRect(0, 0, terrainWidth, terrainHeight);
      for (let i = 0; i < 3; i++) {
        const x = terrainWidth * (0.28 + i * 0.22);
        const y = terrainHeight * (0.22 + (i % 2) * 0.12);
        const g = c.createRadialGradient(x, y, 0, x, y, terrainHeight * 0.48);
        g.addColorStop(0, rgba(i === 1 ? secondaryRgb : primaryRgb, 0.14));
        g.addColorStop(1, 'transparent');
        c.fillStyle = g;
        c.fillRect(0, 0, terrainWidth, terrainHeight);
      }
      const v = c.createRadialGradient(terrainWidth / 2, terrainHeight * 0.43, terrainHeight * 0.18, terrainWidth / 2, terrainHeight * 0.43, terrainHeight * 0.92);
      v.addColorStop(0, 'transparent');
      v.addColorStop(1, isDarkBg() ? 'rgba(0,0,0,.24)' : 'rgba(40,30,70,.06)');
      c.fillStyle = v;
      c.fillRect(0, 0, terrainWidth, terrainHeight);
    }

    function limbPieces(
      out: number[],
      s: BranchSegment,
      sc: number,
      originX: number,
      originY: number,
      K: number,
      hl?: boolean
    ) {
      const dx = s.x1 - s.x0;
      const dy = s.y1 - s.y0;
      const L = Math.hypot(dx, dy) || 1;
      let nx = -dy / L;
      let ny = dx / L;
      if (nx > 0) {
        nx = -nx;
        ny = -ny;
      }
      const wp = s.w0 * sc * K;
      const N = wp > 3 ? 6 : wp > 1.2 ? 3 : 2;
      let lx = 0;
      let ly = 0;
      let lw = 0;
      for (let i = 0; i <= N; i++) {
        const t = i / N;
        const u = 1 - t;
        const bw = (s.w0 + (s.w1 - s.w0) * t) * sc * K;
        const w = bw * (hl ? 0.3 : 1);
        const o = hl ? bw * 0.2 : 0;
        const x = originX + (u * u * s.x0 + 2 * u * t * s.cx + t * t * s.x1) * sc + nx * o;
        const y = originY + (u * u * s.y0 + 2 * u * t * s.cy + t * t * s.y1) * sc + ny * o;
        if (i) out.push(lx, ly, x, y, (lw + w) / 2);
        lx = x;
        ly = y;
        lw = w;
      }
    }

    function strokePieces(c: CanvasRenderingContext2D, p: number[], col: string) {
      const m = new Map<number, number[]>();
      for (let i = 0; i < p.length; i += 5) {
        const k = Math.max(0.5, Math.round(p[i + 4] * 2) / 2);
        let a = m.get(k);
        if (!a) {
          a = [];
          m.set(k, a);
        }
        a.push(i);
      }
      c.lineCap = 'round';
      c.strokeStyle = col;
      m.forEach((idx, k) => {
        c.lineWidth = k;
        c.beginPath();
        idx.forEach((i) => {
          c.moveTo(p[i], p[i + 1]);
          c.lineTo(p[i + 2], p[i + 3]);
        });
        c.stroke();
      });
    }

    const fillDots = (
      ctx: CanvasRenderingContext2D,
      dots: BrushDot[],
      colorOf: (p: BrushDot) => number[],
      alpha: number,
      sc: number,
      originX: number,
      originY: number,
      radiusOf: (p: BrushDot) => number
    ) => {
      const groups = new Map<string, { color: number[]; points: BrushDot[] }>();
      for (const p of dots) {
        const color = colorOf(p);
        const key = color.join(',');
        let group = groups.get(key);
        if (!group) {
          group = { color, points: [] };
          groups.set(key, group);
        }
        group.points.push(p);
      }
      ctx.globalAlpha = alpha;
      groups.forEach((group) => {
        ctx.fillStyle = rgba(group.color, 1);
        ctx.beginPath();
        for (const p of group.points) {
          const x = originX + p.x * sc;
          const y = originY + p.y * sc;
          const r = radiusOf(p);
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, 6.283);
        }
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const ensureLitSprite = (tree: TreeSprite) => {
      if (tree.lit) return tree.lit;
      const dark = isDarkBg();
      const sc = terrainHeight * tree.scale;
      const woodC = dark ? mix(primaryRgb, secondaryRgb, 0.28) : [12, 11, 17];
      const accent = mix(primaryRgb, secondaryRgb, 0.3);
      const lit = (c: number[]) => (dark ? mix(c, [255, 255, 255], 0.5) : accent);
      const cTone = dark
        ? (p: BrushDot) => (p.tone > 0.68 ? secondaryRgb : p.tone > 0.34 ? mix(primaryRgb, secondaryRgb, 0.55) : primaryRgb)
        : (p: BrushDot) => (p.tone > 0.68 ? [46, 42, 60] : p.tone > 0.34 ? [24, 21, 32] : [9, 8, 13]);
      const [lc, lx] = createCanvas(tree.spriteWidth, tree.spriteHeight);
      const [tcv, t] = createCanvas(tree.spriteWidth, tree.spriteHeight);
      const body: number[] = [];
      tree.segments.forEach((s) => limbPieces(body, s, sc, tree.originX, tree.originY, 1.45, false));
      strokePieces(t, body, rgba(lit(woodC), 1));
      lx.globalAlpha = 0.9;
      lx.drawImage(tcv, 0, 0, tree.spriteWidth, tree.spriteHeight);
      lx.globalAlpha = 1;
      fillDots(lx, tree.canopy, (p) => lit(cTone(p)), dark ? 0.03 : 0.045, sc, tree.originX, tree.originY, (p) => (p.size ?? 1) * 4.5);
      fillDots(lx, tree.canopy, (p) => lit(cTone(p)), 0.95, sc, tree.originX, tree.originY, (p) => (p.size ?? 1) * 1.2);
      tree.lit = lc;
      return lc;
    };

    function buildSprites() {
      const dark = isDarkBg();
      const woodC = dark ? mix(primaryRgb, secondaryRgb, 0.28) : [12, 11, 17];
      const hlC = dark ? mix(woodC, [255, 255, 255], 0.42) : [66, 62, 84];
      const cTone = dark
        ? (p: BrushDot) => (p.tone > 0.68 ? secondaryRgb : p.tone > 0.34 ? mix(primaryRgb, secondaryRgb, 0.55) : primaryRgb)
        : (p: BrushDot) => (p.tone > 0.68 ? [46, 42, 60] : p.tone > 0.34 ? [24, 21, 32] : [9, 8, 13]);
      const wA = dark ? 0.62 : 0.97;
      const cA: [number, number] = dark ? [0.62, 0.3] : [0.55, 0.4];
      fireflyColor = dark ? 'rgb(225,224,190)' : rgba(primaryRgb, 1);

      trees.forEach((tree) => {
        const sc = terrainHeight * tree.scale;
        let x0 = 1e9;
        let x1 = -1e9;
        let y0 = 1e9;
        let y1 = -1e9;
        const ext = (px: number, py: number) => {
          const x = px * sc;
          const y = py * sc;
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        };
        tree.wood.forEach((p) => ext(p.x, p.y));
        tree.canopy.forEach((p) => ext(p.x, p.y));
        tree.segments.forEach((s) => {
          ext(s.x1, s.y1);
          ext(s.cx, s.cy);
        });
        tree.boundsMinX = x0;
        tree.boundsMaxX = x1;
        tree.boundsMinY = y0;
        tree.boundsMaxY = y1;
        tree.halfWidth = (x1 - x0) / 2;
        const pad = 18;
        const originX = pad - x0;
        const originY = pad - y0;
        const w = x1 - x0 + pad * 2;
        const h = y1 - y0 + pad * 2;
        tree.originX = originX;
        tree.originY = originY;
        tree.spriteWidth = w;
        tree.spriteHeight = h;
        const [bc, bx] = createCanvas(w, h);
        const [tcv, t] = createCanvas(w, h);
        const body: number[] = [];
        const shine: number[] = [];
        tree.segments.forEach((s) => {
          limbPieces(body, s, sc, originX, originY, 1.3, false);
          if (s.w0 * sc * 1.3 > 2.2) limbPieces(shine, s, sc, originX, originY, 1.3, true);
        });
        strokePieces(t, body, rgba(woodC, 1));
        strokePieces(t, shine, rgba(hlC, 1));
        bx.globalAlpha = wA;
        bx.drawImage(tcv, 0, 0, w, h);
        bx.globalAlpha = 1;

        fillDots(
          bx,
          tree.wood.filter((p) => (p.depth ?? 0) >= 5),
          () => hlC,
          dark ? 0.2 : 0.28,
          sc,
          originX,
          originY,
          (p) => Math.max(0.4, ((p.r ?? 1) * sc) / 330)
        );
        fillDots(
          bx,
          tree.canopy,
          cTone,
          cA[0] + cA[1] * 0.5,
          sc,
          originX,
          originY,
          (p) => p.size ?? 1
        );
        tree.base = bc;
        tree.lit = undefined;
      });
    }

    function inside(tree: TreeSprite, k: number) {
      const ax = tree.x * terrainWidth;
      const by = terrainHeight * 1.04;
      const cx = ax + (tree.boundsMinX + tree.boundsMaxX) / 2;
      const cy = by + (tree.boundsMinY + tree.boundsMaxY) / 2;
      const nx = (pointerX - cx) / (tree.halfWidth * k);
      const ny = (pointerY - cy) / (((tree.boundsMaxY - tree.boundsMinY) / 2) * k);
      return nx * nx + ny * ny <= 1;
    }

    function wake(ms = 2200) {
      activeUntil = Math.max(activeUntil, performance.now() + ms);
      kick();
    }

    function pick(clicked: boolean) {
      let best = -1;
      if (pointerX > -500) {
        if (hover >= 0 && inside(trees[hover], 1.12)) best = hover;
        else {
          let bd = 1e9;
          trees.forEach((t, i) => {
            if (inside(t, 1)) {
              const d = Math.abs(pointerX - t.x * terrainWidth);
              if (d < bd) {
                bd = d;
                best = i;
              }
            }
          });
        }
      }
      const changed = best !== hover;
      if (changed) {
        hover = best;
        if (best >= 0) {
          const t = trees[best];
          t.velocity += (pointerX > t.x * terrainWidth ? -1 : 1) * 0.45;
        }
      }
      if (clicked && best >= 0) {
        const t = trees[best];
        t.velocity += (pointerX > t.x * terrainWidth ? -1 : 1) * 0.9;
      }
      trees.forEach((t, i) => {
        t.target = i === hover ? 1 : 0;
      });
      if (changed || clicked) wake(best >= 0 ? 2600 : 1200);
    }

    function setPointer(e: PointerEvent) {
      const r = terrainCanvas!.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        pointerX = pointerY = -1000;
      } else {
        pointerX = x;
        pointerY = y;
        wake(2000);
      }
      pick(e.type === 'pointerdown');
    }

    function update(dt: number) {
      let moving = false;
      const kh = 1 - Math.exp(-dt * 8);
      trees.forEach((t) => {
        t.highlight += (t.target - t.highlight) * kh;
        if (Math.abs(t.target - t.highlight) < 0.002) t.highlight = t.target;
        else moving = true;
        const rest = t.target ? clamp((pointerX - t.x * terrainWidth) / t.halfWidth, -1, 1) * 0.025 : 0;
        t.velocity += (-60 * (t.angle - rest) - 7 * t.velocity) * dt;
        t.angle += t.velocity * dt;
        if (Math.abs(t.velocity) > 0.002 || Math.abs(t.angle - rest) > 0.0004) moving = true;
        else {
          t.velocity = 0;
          t.angle = rest;
        }
      });
      return moving;
    }

    function drawTree(tree: TreeSprite, t: number) {
      if (!tree.base) return;
      const sway = reducedMotion
        ? 0
        : Math.sin(t * 0.00055 * tree.swaySpeed + tree.swayPhase) * 0.011 +
          Math.sin(t * 0.0014 * tree.swaySpeed + tree.swayPhase * 2.3) * 0.004;
      const a = sway + tree.angle;
      const s = 1 + 0.045 * tree.highlight;
      const cs = Math.cos(a) * s * dpr;
      const sn = Math.sin(a) * s * dpr;
      terrainCtx.setTransform(cs, sn, -sn, cs, tree.x * terrainWidth * dpr, terrainHeight * 1.04 * dpr);
      terrainCtx.globalAlpha = 1;
      terrainCtx.drawImage(tree.base, -tree.originX, -tree.originY, tree.spriteWidth, tree.spriteHeight);
      if (tree.highlight > 0.02) {
        const litCanvas = ensureLitSprite(tree);
        terrainCtx.globalAlpha = Math.min(1, tree.highlight);
        terrainCtx.drawImage(litCanvas, -tree.originX, -tree.originY, tree.spriteWidth, tree.spriteHeight);
      }
    }

    function draw(now: number) {
      const t = now - animationStart;
      terrainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      terrainCtx.clearRect(0, 0, terrainWidth, terrainHeight);
      terrainCtx.globalAlpha = 1;
      if (backgroundCanvas) terrainCtx.drawImage(backgroundCanvas, 0, 0, terrainWidth, terrainHeight);
      trees.forEach((tr) => {
        if (tr.highlight < 0.02) drawTree(tr, t);
      });
      trees.forEach((tr) => {
        if (tr.highlight >= 0.02) drawTree(tr, t);
      });
      terrainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      terrainCtx.fillStyle = fireflyColor;
      fireflies.forEach((f) => {
        terrainCtx.globalAlpha = 0.16 + 0.42 * (0.5 + 0.5 * Math.sin(t * 0.001 + f.phase));
        drawDot(
          terrainCtx,
          f.x * terrainWidth + Math.sin(t * f.speed + f.phase) * 4,
          f.y * terrainHeight + Math.cos(t * f.speed * 0.8 + f.phase) * 3,
          f.r
        );
      });
      terrainCtx.globalAlpha = 1;
    }

    function frame(now: number) {
      rafId = 0;
      if (now - lastDraw < FRAME_MS) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      lastDraw = now;
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0.001), 0.05);
      lastNow = now;
      const moving = update(dt);
      draw(now);
      const awake = !reducedMotion && now < activeUntil;
      if (visible && (moving || awake)) rafId = requestAnimationFrame(frame);
    }

    function kick() {
      if (rafId || !visible) return;
      lastNow = performance.now();
      lastDraw = lastNow - FRAME_MS;
      rafId = requestAnimationFrame(frame);
    }

    function avatar() {
      const c = avatarCtx;
      const n = 30;
      const p = 192 / n;
      const dark = theme === 'dark';
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, 192, 192);
      c.fillStyle = readCssVar('--fg');
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const sx = Math.floor((x + 0.5) * (AVATAR_SIZE / n));
          const sy = Math.floor((y + 0.5) * (AVATAR_SIZE / n));
          const v = raw[sy * AVATAR_SIZE + sx] / 255;
          const norm = dark ? v : 1 - v;
          const a = Math.pow(norm, 1.8);
          const r = p * 0.62 * (0.08 + 0.92 * a);
          if (r < 0.4) continue;
          c.beginPath();
          c.arc((x + 0.5) * p, (y + 0.5) * p, r, 0, 6.283);
          c.fill();
        }
      }
    }

    function rebuild() {
      colors();
      avatar();
      buildBg();
      buildSprites();
      draw(performance.now());
      kick();
    }
    rebuildRef.current = rebuild;

    function fit() {
      const r = terrainCanvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      terrainWidth = r.width;
      terrainHeight = r.height;
      terrainCanvas!.width = Math.round(terrainWidth * dpr);
      terrainCanvas!.height = Math.round(terrainHeight * dpr);
      rebuild();
    }

    const observer = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) kick();
    });
    observer.observe(terrainCanvas);

    root.addEventListener('pointermove', setPointer, { passive: true });
    root.addEventListener('pointerdown', setPointer, { passive: true });
    const onLeaveDoc = () => {
      pointerX = pointerY = -1000;
      pick(false);
    };
    document.documentElement.addEventListener('pointerleave', onLeaveDoc);

    let rz = 0;
    const onResize = () => {
      window.clearTimeout(rz);
      rz = window.setTimeout(() => {
        const r = terrainCanvas!.getBoundingClientRect();
        if (Math.abs(r.width - terrainWidth) > 1 || Math.abs(r.height - terrainHeight) > 8) fit();
      }, 120);
    };
    window.addEventListener('resize', onResize);

    activeUntil = performance.now() + 3600;
    fit();
    kick();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.clearTimeout(rz);
      root.removeEventListener('pointermove', setPointer);
      root.removeEventListener('pointerdown', setPointer);
      document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
      window.removeEventListener('resize', onResize);
      rebuildRef.current = () => {};
    };
  }, []);

  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    const id = requestAnimationFrame(() => {
      rebuildRef.current();
    });
    return () => cancelAnimationFrame(id);
  }, [theme]);

  useEffect(() => {
    const title = titleRef.current;
    const hero = rootRef.current;
    if (!title || !hero) return;
    const text = title.textContent ?? '';
    title.setAttribute('aria-label', text);
    let n = 0;
    title.innerHTML = text
      .split(' ')
      .map(
        (word) =>
          `<span class="w">${Array.from(word)
            .map((c) => `<span aria-hidden="true" style="--i:${n++}">${c}</span>`)
            .join('')}</span>`
      )
      .join(' ');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = Array.from(title.querySelectorAll<HTMLElement>('.w span'));
    let busy = 0;
    let px = -1e4;
    let py = -1e4;
    let centers: { x: number; y: number }[] = [];
    let applied: number[] = [];
    const measure = () => {
      const rootRect = hero.getBoundingClientRect();
      centers = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { x: r.left + r.width / 2 - rootRect.left, y: r.top + r.height / 2 - rootRect.top };
      });
      applied = letters.map(() => -1);
    };
    const apply = () => {
      busy = 0;
      const rootRect = hero.getBoundingClientRect();
      if (rootRect.bottom < -80 || rootRect.top > window.innerHeight + 80) return;
      const lx = px - rootRect.left;
      const ly = py - rootRect.top;
      for (let i = 0; i < letters.length; i++) {
        const c = centers[i];
        if (!c) continue;
        const dist = Math.hypot(lx - c.x, ly - c.y);
        const p = dist < 150 ? Number(Math.max(0, 1 - dist / 150).toFixed(2)) : 0;
        if (p !== applied[i]) {
          applied[i] = p;
          letters[i].style.setProperty('--p', String(p));
        }
      }
    };
    const go = () => {
      if (!busy) busy = requestAnimationFrame(apply);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      go();
    };
    const onLeave = () => {
      px = py = -1e4;
      go();
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(title);
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      if (busy) cancelAnimationFrame(busy);
      ro?.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = rootRef.current;
    if (!root) return;
    const sets = [
      ['dependable systems', 'fast APIs', 'tidy schemas', 'reliable pipelines'],
      ['quiet interfaces', 'reducedMotion UIs', 'tiny details', 'smooth motion'],
    ];
    const timers: number[] = [];
    root.querySelectorAll<HTMLElement>('.sel').forEach((el, k) => {
      const words = sets[k];
      const t = document.createElement('span');
      let i = 0;
      t.className = 't';
      t.textContent = el.textContent ?? '';
      el.textContent = '';
      el.appendChild(t);
      const fix = () => {
        const cs = getComputedStyle(el);
        el.style.width =
          t.getBoundingClientRect().width +
          parseFloat(cs.paddingLeft) +
          parseFloat(cs.paddingRight) +
          1 +
          'px';
      };
      document.fonts.ready.then(fix);
      const next = () => {
        i = (i + 1) % words.length;
        t.classList.add('out');
        timers.push(
          window.setTimeout(() => {
            t.textContent = words[i];
            fix();
            t.classList.remove('out');
            t.classList.add('in');
            void t.offsetWidth;
            t.classList.remove('in');
          }, 300)
        );
      };
      timers.push(
        window.setTimeout(() => {
          next();
          timers.push(window.setInterval(next, 3400));
        }, 4200 + k * 1700)
      );
    });
    return () => timers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
  }, []);

  useEffect(() => {
    const el = clockRef.current;
    if (!el) return;
    const tick = () => {
      el.textContent =
        'India, ' +
        new Intl.DateTimeFormat('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'Asia/Kolkata',
        }).format(new Date());
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section ref={rootRef} id="home" data-chapter className="hero">
      <canvas ref={terrainRef} className="hero-terrain" aria-hidden="true" />

      <div className="hero-wrap">
        <div className="id">
          <div className="av" tabIndex={0} role="img" aria-label="Halftone portrait of Janvi">
            <canvas ref={avatarRef} width={192} height={192} />
            <span className="tip">Do I look smug? I feel smug.</span>
          </div>
          <div className="note" aria-hidden="true">
            say hi
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M4 8c14-4 28 2 30 24M27 28l7 5 2-9" />
            </svg>
          </div>
        </div>

        <h1 ref={titleRef}>Janvi Chaturvedi.</h1>

        <p className="role">
          Software engineer building <span className="sel">dependable systems</span> and{' '}
          <span className="sel">quiet interfaces</span>.
        </p>
        <p className="tag">
          From the <mark style={{ ['--k' as string]: 0 } as CSSProperties}>database</mark> to the{' '}
          <mark style={{ ['--k' as string]: 1 } as CSSProperties}>last pixel</mark>, I like things
          that <mark style={{ ['--k' as string]: 2 } as CSSProperties}>just work</mark>.
        </p>

        <div className="row">
          <a
            className="chip go"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('projects');
            }}
          >
            See my work
          </a>
          <a className="chip" href={EMAIL_URL}>
            Email me
          </a>
          <span className="chip">
            <i />
            Kanpur, <span ref={clockRef}>India</span>
          </span>
        </div>
      </div>
    </section>
  );
}
