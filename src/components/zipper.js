import { tiltedStar, uprightStar } from './cute/pixel-stars.js';

const { min, max, sin, cos, PI } = Math;
const clamp = (n) => max(0, min(n, 1));
const ease = (n) => n * n * (3 - 2 * n);
const step = (a, b, t) => ease(clamp((t - a) / (b - a)));
const release = 1.74;
export const duration = 3.45;

export function pull(t) {
  return .19 * step(.12, .85, t) - .027 * step(.85, 1.14, t) + .8 * step(1.28, 2.66, t);
}

export function pose(t, w, h) {
  const size = min(1.13, w / 650, h / 650);
  const snag = step(.77, .91, t) * (1 - step(1.19, 1.36, t));
  const wobble = sin(48 * t) * snag;
  const angle = .24 * sin(t * 6 + .6) * Math.exp(-t) + .038 * wobble - .22 * step(1.29, 1.67, t);
  const x = w / 2 + size * (8 * sin(t * 4.5) + 4 * wobble);
  const y = h * (.17 * step(-.16, .34, t) + pull(t)) + 3 * size * wobble;
  return { x, y, angle, size, snag };
}

export function charm(t, w, h) {
  const { x, y, angle, size, snag } = pose(min(t, release), w, h);
  const progress = step(release, 3.29, t);
  return {
    x: x - 148 * size * sin(angle),
    y: y + 148 * size * cos(angle),
    scale: .88 * size,
    angle: angle * 57,
    progress,
    mood: progress > 0 ? 'joy' : snag > .1 ? 'surprised' : 'happy',
  };
}

export function phonePose(progress) {
  const tuck = step(.77, 1, progress);
  const center = .06 + .89 * progress;
  const depth = .17 - .13 * tuck;
  return { center, depth, tuck };
}

export function createZipper(c, dark, hand, display, phone = '') {
  const paper = dark ? '#19191d' : '#faf9f6';
  const thread = dark ? '#eeeeeb' : '#1d1d20';
  const ink = '#151519';
  const white = '#fffefa';
  const plane = dark
    ? { paper: white, fold: '#bcbcc3', shadow: ink, outline: ink, trail: thread }
    : { paper: '#ecf7fb', fold: '#89bfda', shadow: '#347ca3', outline: '#203d54', trail: '#347ca3' };
  const tile = document.createElement('canvas');
  tile.width = tile.height = 6;
  const weave = tile.getContext('2d');
  weave.fillStyle = dark ? '#ffffff13' : '#16161c13';
  weave.fillRect(0, 0, 1, 1);
  weave.fillRect(3, 3, 1, 1);
  const texture = c.createPattern(tile, 'repeat');
  const tooth = new Path2D('M13 -3.6H6L4 -1.8H1L0 -3.7H-3Q-5 -3.7 -5 -2V2Q-5 3.7 -3 3.7H0L1 1.8H4L6 3.6H13Z');
  const stars = [tiltedStar, uprightStar].map(({ outer, inner }) => new Path2D(outer + inner));
  const glint = new Path2D('M0 -9L1.4 -1.4 8 0 1.4 1.4 0 9 -1.4 1.4 -8 0 -1.4 -1.4Z');
  let time = 0;

  function paint(shape, fill, stroke, width = 1) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(shape);
    }
    if (stroke) {
      c.lineWidth = width;
      c.strokeStyle = stroke;
      c.stroke(shape);
    }
  }

  function line(d, stroke, width) {
    paint(new Path2D(d), null, stroke, width);
  }

  function rounded(x, y, w, h, r, fill, stroke, width) {
    const shape = new Path2D();
    shape.roundRect(x, y, w, h, r);
    paint(shape, fill, stroke, width);
  }

  function star(x, y, scale, color, seed = x) {
    const shine = max(0, sin(time * 6 + seed)) ** 8;
    c.save();
    c.translate(x, y);
    const size = scale * (1 + .14 * shine);
    c.scale(size, size);
    c.translate(-12, -12);
    c.fillStyle = color;
    c.fill(stars[Math.abs(seed % 2)], 'evenodd');
    if (shine > .01) {
      c.translate(17, 6);
      c.scale(shine, shine);
      paint(glint, white, color, .8);
    }
    c.restore();
  }

  function metal(x1, y1, x2, y2) {
    const gradient = c.createLinearGradient(x1, y1, x2, y2);
    ['#66666c', '#fdfdff', '#ababaf', '#f5f6fa', '#91939b', '#fff', '#64656c']
      .forEach((color, i) => gradient.addColorStop(i / 6, color));
    return gradient;
  }

  const steel = metal(-23, 0, 23, 0);
  const toothFill = c.createLinearGradient(0, -4, 0, 4);
  ['#80818a', '#fff', '#c4c5c9', '#62636a'].forEach((v, i) => toothFill.addColorStop(i / 3, v));

  function patch(side, t) {
    c.rotate(side * (.095 + .42 * pull(t)));
    if (side < 0) {
      rounded(-96, -41, 194, 87, 12, ink);
      rounded(-98, -44, 194, 86, 12, white, ink, 2.5);
      c.setLineDash([4, 4]);
      rounded(-91, -37, 180, 72, 8, null, ink, 1.3);
      c.setLineDash([]);
      c.font = '700 49px ' + display;
      c.fillStyle = ink;
      c.textAlign = 'center';
      c.fillText('janvi.', -14, 14);
      star(54, -2, .98, ink);
      star(67, -13, .45, ink);
    } else {
      c.setLineDash([5, 6]);
      line('M-112 27C-96 46 -35 32 -54 6C-70 -14 -90 43 -20 16', plane.trail, 2);
      c.setLineDash([]);
      paint(new Path2D('M-31 -6L76 -54L34 42L15 16L-8 32L-6 4Z'), plane.paper, plane.outline, 3);
      paint(new Path2D('M-6 4L76 -54L15 16L-8 32Z'), plane.fold, plane.outline, 2);
      paint(new Path2D('M-6 4L76 -54L9 10L-8 32Z'), plane.shadow);
      line('M9 10L34 42', plane.outline, 2);
      if (!dark) {
        c.setLineDash([3, 4]);
        line('M-17 -6L62 -45L33 31L19 14', plane.shadow, 1.4);
        c.setLineDash([]);
      }
      star(-26, -38, .83, dark ? thread : '#c96043');
      star(-6, -52, .4, thread);
      star(70, 22, .6, thread);
    }
  }

  function slider(angle, t) {
    paint(new Path2D('M-17 22L-26 -13Q-30 -33 0 -32Q30 -33 26 -13L17 22Q0 32 -17 22Z'), steel, ink, 2.5);
    line('M-21 -15Q-21 -27 0 -27T21 -15', white, 2);
    rounded(-9, -17, 18, 34, 7, ink, white, 1.6);
    c.rotate(angle);
    paint(new Path2D('M-11 -4Q0 -9 11 -4L20 51Q21 70 0 70Q-21 70 -20 51Z'), steel, ink, 2.4);
    rounded(-10, 22, 20, 36, 9, '#303036', white, 2);
    rounded(-6, -18, 12, 32, 5, metal(-6, 0, 6, 0), ink, 1.5);
    const ring = new Path2D();
    ring.ellipse(0, 75, 15, 26, 0, 0, PI * 2);
    paint(ring, null, ink, 7);
    paint(ring, null, '#efefed', 3);
    star(-23, -19, .8 + .35 * sin(t * 8), white);
  }

  return function draw(t, w, h) {
    time = t;
    const position = phone ? phonePose(t) : null;
    const { x, y, angle, size, snag } = position
      ? { x:w / 2, y:h * position.center, angle:-.2 - 1.37 * position.tuck, size:w / 650, snag:0 }
      : pose(t, w, h);
    const split = phone ? 0 : (w / 2 + 70) * step(2.36, 3.12, t);
    const mini = phone === 'mini';
    const scale = mini ? .96 : max(.64, size);
    const toothSpacing = 10 * scale;
    c.clearRect(0, 0, w, h);
    c.lineJoin = c.lineCap = 'round';

    for (const side of [-1, 1]) {
      const edge = (v) => {
        const open = max(0, (y - v) / h);
        const gap = position ? w * .5 * min(2, open / position.depth) ** 1.45 : w * .94 * open ** 1.94;
        return x + side * (split + gap) + 5 * size * sin((v - y) / 115);
      };
      const seam = new Path2D();
      const teeth = [];
      let prev = edge(h + 30);
      let length = 0;
      let next = side < 0 ? 0 : toothSpacing / 2;
      for (let v = h + 30; v > -44; v -= 3) {
        const cur = edge(v);
        seam.lineTo(cur, v);
        const d = Math.hypot(prev - cur, 3);
        length += d;
        while (next <= length) {
          const dy = 3 * (length - next) / d;
          if (cur > -25 && cur < w + 25) teeth.push([edge(v + dy), v + dy, -Math.atan((prev - cur) / 3)]);
          next += toothSpacing;
        }
        prev = cur;
      }
      const panel = new Path2D(seam);
      panel.lineTo(x + side * 4 * w, -50);
      panel.lineTo(x + side * 4 * w, h + 40);
      panel.closePath();
      c.save();
      paint(seam, null, '#0002', 18 * scale);
      paint(panel, paper);
      c.clip(panel);
      c.fillStyle = texture;
      c.fillRect(0, 0, w, h);
      paint(seam, null, '#00000008', 138 * scale);
      paint(seam, null, dark ? '#3d3d44' : '#d2d1cf', 78 * scale);
      paint(seam, null, dark ? '#28282e' : '#edece8', 74 * scale);
      c.lineCap = 'butt';
      c.setLineDash([4 * scale, 5 * scale]);
      paint(seam, null, dark ? '#aaaab0' : '#66656b', 59 * scale);
      c.setLineDash([]);
      c.lineCap = 'round';
      paint(seam, null, dark ? '#26262a' : '#ecebe8', 56 * scale);
      paint(seam, null, ink, 29 * scale);
      const compact = w < 890 && w < h * 1.2;
      const labelY = position ? h * (.6 + .19 * t) : h * ((compact ? .25 : .49) + .14 * pull(t));
      const patchSize = min(size, w / 805);
      const offset = min(w * .309, max(250, patchSize * 238));
      c.translate(edge(labelY) + side * offset, labelY);
      c.scale(patchSize, patchSize);
      patch(side, t);
      c.restore();
      for (const [tx, ty, tilt] of teeth) {
        c.save();
        c.translate(tx, ty);
        c.rotate(tilt);
        c.scale(side * scale, scale);
        paint(tooth, toothFill, ink, .9);
        c.restore();
      }
    }

    if (y < h + 55) {
      c.save();
      c.translate(x, y);
      const sliderScale = position ? (mini ? 1.3 : size * 1.65) * (1 - .36 * position.tuck) : size;
      c.scale(sliderScale, sliderScale);
      slider(angle, t);
      c.restore();
    }
    if (phone) return;
    const puff = charm(t, w, h);
    if (snag > 0) {
      c.save();
      c.translate(x + 50 * size, y + 32 * size);
      c.rotate(-.19);
      c.scale(size * snag, size * snag);
      c.font = '700 36px ' + hand;
      c.fillStyle = thread;
      c.textAlign = 'left';
      c.fillText('stuck!', 0, 0);
      line('M0 6Q28 2 65 5', thread, 2);
      c.restore();
    }
    const burst = clamp((t - release) / .47);
    if (burst > 0 && burst < 1) {
      for (let i = 0; i < 9; i++) {
        const a = i * PI * 2 / 9;
        const r = (76 + burst * 102) * size;
        star(puff.x + cos(a) * r, puff.y + sin(a) * r * .7, size * sin(PI * burst) * (i % 3 ? .65 : 1.1), thread, i);
      }
    }
    return puff;
  };
}
