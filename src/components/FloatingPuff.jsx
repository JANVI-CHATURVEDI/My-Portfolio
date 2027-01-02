'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { InkMark } from './cute/InkMark';
import { scrollToId } from '../lib/scroll';
import { playSound } from '../lib/sound';
import { usePathname } from 'next/navigation';
import {
    AMBIENT_LINES, CONTROL_LINES, MOMENT_LINES, PROJECT_LINES, PUFF_LINES, ROUTE_LINES,
    PROJECT_STORIES, SECTION_LINES, SHAPE_LINES, getPuffGreeting, parsePuffThought, puffDayPart, puffMemory,
} from './puff-dialogue';
export const CLOUD_CIRCLES = [[-62, 22, 28], [-24, 26, 30], [18, 26, 30], [56, 22, 28], [-78, 0, 26], [-44, -14, 34], [-4, -26, 40], [36, -14, 36], [72, 0, 26], [-20, 6, 34], [22, 4, 34], [-88, 18, 14], [88, 16, 14], [-26, -44, 18], [22, -42, 20], [0, 0, 40]];
const SEEN = new Set();
const POS_KEY = 'puff:placement:v1';
let greetedThisPage = false;
let introducedThisPage = false;
export default function FloatingPuff() {
    const pathname = usePathname();
    const rootRef = useRef(null);
    useEffect(() => {
        if (pathname === '/puff')
            return;
        const root = rootRef.current;
        if (!root)
            return;
        let alive = true;
        let raf = 0;
        const timers = new Set();
        const ST = (fn, ms) => {
            const id = window.setTimeout(() => {
                timers.delete(id);
                if (alive)
                    fn();
            }, ms);
            timers.add(id);
            return id;
        };
        const CT = (id) => {
            window.clearTimeout(id);
            timers.delete(id);
        };
        const $ = (s) => root.querySelector(s);
        const $$ = (s) => [...root.querySelectorAll(s)];
        const cl = (v, a, b) => Math.min(b, Math.max(a, v));
        const lp = (a, b, t) => a + (b - a) * t;
        const rnd = (a, b) => a + Math.random() * (b - a);
        const pick = (a) => a[Math.floor(Math.random() * a.length)];
        const NS = 'http://www.w3.org/2000/svg';
        const attrCache = new WeakMap();
        const att = (e, o) => {
            let cache = attrCache.get(e);
            if (!cache) {
                cache = {};
                attrCache.set(e, cache);
            }
            for (const k in o) {
                const v = String(o[k]);
                if (cache[k] !== v) {
                    e.setAttribute(k, v);
                    cache[k] = v;
                }
            }
        };
        const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const Z = [0, 0, 0];
        const SH = {
            cloud: {
                c: CLOUD_CIRCLES,
                a: [Z, Z, Z, Z],
                f: [0, 6, 1],
                t: [255, 255, 255],
                k: [214, 168, 160],
            },
            cat: {
                c: [[0, -18, 44], [-30, -8, 26], [30, -8, 26], [-36, -58, 16], [-42, -72, 9], [36, -58, 16], [42, -72, 9], [0, 40, 46], [-34, 50, 30], [34, 50, 30], [-20, 66, 16], [20, 66, 16], [70, 40, 16], [84, 22, 13], [0, -38, 30], [0, 18, 34]],
                a: [[-36, -58, 8], [36, -58, 8], [86, 20, 6], Z],
                f: [0, -12, 0.82],
                t: [255, 255, 255],
                k: [220, 160, 160],
                mood: 'joy',
                th: SHAPE_LINES.cat,
            },
            dragon: {
                c: [[0, 0, 48], [0, 36, 40], [-32, -6, 24], [32, -6, 24], [-70, -14, 26], [-92, -30, 16], [70, -14, 26], [92, -30, 16], [60, 50, 20], [84, 60, 15], [102, 52, 10], [-30, 66, 18], [30, 66, 18], [0, 14, 22], [0, -44, 22], [-48, 30, 24]],
                a: [[-30, -56, 8], [30, -56, 8], [0, -60, 6], [106, 52, 6]],
                f: [0, 0, 0.9],
                t: [255, 255, 255],
                k: [201, 169, 110],
                mood: 'excited',
                th: SHAPE_LINES.dragon,
            },
            bunny: {
                c: [[-24, -86, 14], [-26, -64, 16], [-26, -44, 18], [24, -86, 14], [26, -64, 16], [26, -44, 18], [0, -14, 42], [-26, -4, 24], [26, -4, 24], [0, 44, 44], [-32, 52, 28], [32, 52, 28], [-22, 68, 15], [22, 68, 15], [62, 56, 16], [0, 16, 32]],
                a: [[-26, -66, 8], [26, -66, 8], Z, Z],
                f: [0, -10, 0.85],
                t: [255, 255, 255],
                k: [222, 165, 170],
                mood: 'happy',
                th: SHAPE_LINES.bunny,
            },
            whale: {
                c: [[-10, 10, 50], [-50, 10, 40], [30, 6, 44], [60, 0, 34], [82, -10, 22], [98, -28, 18], [108, -46, 14], [120, -56, 15], [20, 40, 16], [0, 34, 38], [-30, 34, 34], [-70, 14, 30], [-18, -20, 34], [-52, -12, 26], [40, -20, 30], [-84, 28, 18]],
                a: [[-52, -72, 6], [-44, -86, 5], [-62, -90, 4], [-52, -58, 5]],
                f: [-48, 4, 0.8],
                t: [255, 255, 255],
                k: [150, 176, 205],
                mood: 'joy',
                th: SHAPE_LINES.whale,
            },
            heart: {
                c: [[-38, -22, 40], [38, -22, 40], [0, 10, 50], [-34, 10, 40], [34, 10, 40], [-22, 36, 34], [22, 36, 34], [0, 56, 26], [0, -12, 36], [-60, -8, 26], [60, -8, 26], [0, 72, 14], [-48, -42, 22], [48, -42, 22], [-48, 20, 28], [48, 20, 28]],
                a: [Z, Z, Z, Z],
                f: [0, 2, 0.9],
                t: [255, 255, 255],
                k: [255, 255, 255],
                mood: 'love',
                th: SHAPE_LINES.heart,
            },
        };
        const FORMS = ['cat', 'dragon', 'bunny', 'whale', 'heart'];
        const S = {
            c: SH.cloud.c.map((x) => [...x]),
            a: SH.cloud.a.map((x) => [...x]),
            f: [...SH.cloud.f],
            t: [...SH.cloud.t],
            k: [...SH.cloud.k],
        };
        let TG = SH.cloud;
        let shape = 'cloud';
        const acg = $('#ac');
        const pcs = $$('#pf circle');
        const acs = S.a.map(() => {
            const c = document.createElementNS(NS, 'circle');
            acg.appendChild(c);
            return c;
        });
        const D = { by: 0, bt: 0, ba: 0, lid: 0, arc: 0, hr: 0, sm: 0.5, mo: 0, mw: 7, bl: 0.4, tilt: 0, lk: 0, lx: 0, ly: 0 };
        const MD = {
            calm: {},
            relieved: { lid: 0.7, by: 2, sm: 0.3, mo: 0.36, mw: 5, bl: 0.65, tilt: -5 },
            dizzy: { by: 4, ba: -3, tilt: 8, sm: -0.2, mo: 0.4, mw: 5, bl: 0.8 },
            happy: { by: 1, sm: 1, mo: 0.15, mw: 8, bl: 0.7 },
            joy: { by: 2, arc: 1, sm: 1, mo: 0.7, mw: 9, bl: 0.9 },
            love: { hr: 1, by: 1, sm: 1, mo: 0.2, mw: 8, bl: 1 },
            sleepy: { lid: 0.65, by: -1, bt: -2, sm: 0.2, mw: 5, bl: 0.3, tilt: -3 },
            sleep: { lid: 1, sm: 0.3, mw: 5, bl: 0.3, tilt: -5 },
            surprised: { by: 5, lid: -0.2, sm: 0, mo: 0.8, mw: 4.5, bl: 0.2 },
            curious: { by: 3, ba: 3, sm: 0.3, mw: 5, bl: 0.3, tilt: 6 },
            sad: { bt: -9, lid: 0.15, sm: -0.8, mw: 6, bl: 0.1, tilt: -3 },
            shy: { by: 2, bt: -5, lid: 0.1, sm: 0.6, mw: 5, bl: 1, tilt: -4, lk: 0.9, lx: -0.8, ly: 0.8 },
            thinking: { by: 2, ba: 2, sm: 0.1, mw: 4, bl: 0.25, lk: 0.9, lx: 0.8, ly: -0.7, tilt: 4 },
            excited: { by: 4, arc: 0.6, sm: 1, mo: 0.8, mw: 9, bl: 0.9 },
        };
        for (const k in MD)
            MD[k] = { ...D, ...MD[k] };
        let cur = { ...D };
        let tg = MD.calm;
        let mt = 0;
        const setMood = (n, d) => {
            tg = MD[n] || MD.calm;
            CT(mt);
            if (d)
                mt = ST(() => { tg = MD.calm; }, d);
        };
        const CH = { relieved: '…', dizzy: '✦', love: '♥', happy: '♪', joy: '✿', curious: '?', thinking: '…', sleepy: 'z', surprised: '!', excited: '✦', shy: '♥', sad: '·', calm: '✿' };
        const used = SEEN;
        let lastRaw = '';
        let Q = [];
        let thoughtSource = '';
        let bubbleStartedAt = 0;
        const fresh = (pool) => {
            let f = pool.filter((s) => !used.has(s));
            if (!f.length) {
                pool.forEach((s) => used.delete(s));
                f = pool.filter((s) => s !== lastRaw);
                if (!f.length)
                    f = pool;
            }
            const s = pick(f);
            used.add(s);
            lastRaw = s;
            return s;
        };
        const W = $('#cw');
        const hitEl = $('#ph');
        const tb = $('#tb');
        const guide = $('#puff-guide');
        const puffStar = guide.querySelector('.puff-star');
        const dots = [$('#d1'), $('#d2'), $('#d3')];
        const bodyEl = $('#body');
        const eyes = [$('#e1'), $('#e2')];
        const arcs = [$('#a1'), $('#a2')];
        const hearts = [$('#h1'), $('#h2')];
        const brows = [$('#w1'), $('#w2')];
        const mouth = $('#mf');
        const blushes = [$('#b1'), $('#b2')];
        const face = $('#fc');
        const frameBudget = 1000 / (matchMedia('(pointer: coarse)').matches ? 45 : 60);
        let lastFrameAt = 0;
        let puffPositioned = false;
        let rectsAt = 0;
        let secsAt = 0;
        let sectionChangedAt = 0;
        const tEls = [
            ...document.querySelectorAll('main h1,main h2,main h3,main p,main button,main a,.ct-detail :is(dt,dd,summary,.ct-case-points li),.ct-window-image,.ct-case-screenshot,[data-puff-discovery],footer p,header nav,header .ct-sound'),
        ].filter((el) => el !== W && el !== tb && !root.contains(el));
        let vw = innerWidth;
        let vh = innerHeight;
        const routeKey = pathname.replace(/\/+$/, '') || '/';
        const projectLines = (href) => {
            const slug = href?.match(/^\/projects\/([^/?#]+)/)?.[1];
            return slug && Object.hasOwn(PROJECT_LINES, slug) ? PROJECT_LINES[slug] : undefined;
        };
        const slug = projectLines(routeKey) ? routeKey.split('/')[2] : null;
        const story = slug ? PROJECT_STORIES[slug] : null;
        const projectColumn = document.querySelector('.ct-case-screenshot');
        const projectBanner = projectColumn && document.querySelector('.ct-header-scene');
        let bannerHeight = projectBanner?.offsetHeight;
        let storage;
        try { storage = window.localStorage; } catch {}
        const memory = puffMemory(storage, Date.now());
        const previousVisit = memory.previous;
        const revisiting = slug ? memory.projects.has(slug) : previousVisit?.path === routeKey;
        let arrival = null;
        const onArrival = ({ detail }) => {
            if (detail.mood !== arrival?.mood) setMood(detail.mood, 1200);
            arrival = detail;
        };
        let waitingForIntro = document.documentElement.classList.contains('ct-intro-active');
        let greetingAt = performance.now() + 950;
        let replayGreeting = false;
        const afterIntro = (event) => {
            replayGreeting = event.detail?.replayGreeting === true;
            arrival = null;
            root.removeAttribute('data-arriving');
            waitingForIntro = false;
            greetingAt = performance.now() + 350;
            lastAct = performance.now();
            asleep = false;
            setMood('relieved', 600);
        };
        const zone = () => ({ l: 8, r: vw - 8, t: 8, b: vh - 8 });
        let ZN = zone();
        let R = [];
        const base = () => {
            const byW = vw / 1280;
            const byH = vh / 800;
            return cl(0.46, Math.min(byW, byH) * 0.62, 0.7);
        };
        let tbW = 0;
        let tbH = 0;
        const measureBubble = () => {
            tbW = tb.offsetWidth;
            tbH = tb.offsetHeight;
        };
        measureBubble();
        const onResize = () => {
            vw = innerWidth;
            vh = innerHeight;
            bannerHeight = projectBanner?.offsetHeight;
            scT = base();
            ZN = zone();
            measureBubble();
            if (!guide.hidden) placeGuide();
        };
        addEventListener('resize', onResize);
        const readPos = () => {
            try {
                const raw = localStorage.getItem(POS_KEY);
                if (!raw)
                    return null;
                const p = JSON.parse(raw);
                if (typeof p.x !== 'number' || typeof p.y !== 'number')
                    return null;
                return { x: cl(p.x, 0, 1), y: cl(p.y, 0, 1) };
            }
            catch {
                return null;
            }
        };
        const savePos = () => {
            try {
                localStorage.setItem(POS_KEY, JSON.stringify({ x: P.x / vw, y: P.y / vh }));
            }
            catch {
            }
        };
        const P = {
            x: vw * (vw < 768 ? 0.5 : 0.72),
            y: vh * (vw < 768 ? 0.12 : 0.32),
            vx: 0,
            vy: 0,
        };
        const T = { x: P.x, y: P.y };
        const saved = readPos();
        if (saved) {
            P.x = cl(saved.x * vw, 24, vw - 24);
            P.y = cl(saved.y * vh, 24, vh - 24);
            T.x = P.x;
            T.y = P.y;
        }
        let sc = base();
        let scT = sc;
        let sq = 0;
        const ext = () => {
            let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
            for (const q of [...S.c, ...S.a]) {
                if (q[2] > 2) {
                    a = Math.min(a, q[0] - q[2]);
                    b = Math.max(b, q[0] + q[2]);
                    c = Math.min(c, q[1] - q[2]);
                    d = Math.max(d, q[1] + q[2]);
                }
            }
            return { a, b, c, d };
        };
        const hit = (a, r) => a.r > r.l && a.l < r.r && a.b > r.t && a.t < r.b;
        const insideViewport = (x, y, E, s, m) => {
            const bb = { l: x + E.a * s - m, r: x + E.b * s + m, t: y + E.c * s - m, b: y + E.d * s + m };
            return bb.l >= ZN.l && bb.r <= ZN.r && bb.t >= ZN.t && bb.b <= ZN.b;
        };
        function pickTarget() {
            const E = ext();
            for (const s of [base(), base() * 0.9, base() * 0.8]) {
                const c = [];
                for (let i = 0; i < 70; i++) {
                    const x = rnd(ZN.l, ZN.r);
                    const y = rnd(ZN.t, ZN.b);
                    if (!insideViewport(x, y, E, s, 16) || Math.hypot(x - P.x, y - P.y) < 110) continue;
                    const box = { l: x + E.a * s, r: x + E.b * s, t: y + E.c * s, b: y + E.d * s };
                    const overlaps = R.filter((r) => hit(box, r)).length;
                    c.push({ x, y, overlaps });
                    if (!overlaps) break;
                }
                if (c.length) {
                    const q = c.reduce((best, item) => item.overlaps < best.overlaps ? item : best);
                    T.x = q.x;
                    T.y = q.y;
                    scT = s;
                    return true;
                }
            }
            return false;
        }
        let NOW = performance.now();
        let dayPart = puffDayPart(new Date().getHours());
        let nightAsideShared = false;
        let tUntil = 0;
        let nextT = NOW + 1500;
        let sec = null;
        let readingMargin = 0;
        const spokenSections = new Set();
        let sharedTrick = false;
        let sharedGuide = false;
        let lastSpokenAt = -Infinity;
        let lastScrollAt = -Infinity;
        let dizzyUntil = 0;
        let breeze = 0;
        let waveUntil = 0;
        let nearPuff = false;
        let lastAngle = null;
        let turn = 0;
        let nextSpin = 0;
        let nextAsideAt = NOW + 22000;
        let lastAct = NOW;
        let asleep = false;
        let nextPlace = 0;
        let cool = 0;
        let off = { x: 0, y: -130 };
        let loves = 0;
        const sections = [...document.querySelectorAll('main section, footer')]
            .map((element) => ({
                element,
                key: element.matches('footer') ? 'foot' : element.dataset.puffSection || element.id,
                readingColumn: element.querySelector('[data-puff-margin]'),
            }))
            .filter(({ key }) => SECTION_LINES[key]);
        let drag = null;
        let restUntil = saved && !projectColumn ? NOW + rnd(5000, 8500) : 0;
        let tapAt = 0;
        let nextCompany = NOW + 18000;
        let lastPointer = { x: -1, y: -1 };
        let lastPointerMove = NOW;
        const hasSel = () => {
            try {
                const s = window.getSelection();
                return !!(s && String(s).trim().length > 0);
            }
            catch {
                return false;
            }
        };
        function spawn(ch, n) {
            if (RM) return;
            const E = ext();
            for (let i = 0; i < n; i++) {
                const s = document.createElement('span');
                s.className = 'pt';
                s.setAttribute('aria-hidden', 'true');
                if (ch === '✦') {
                    s.appendChild(puffStar.cloneNode(true));
                    s.style.setProperty('--star-delay', i * 90 + 'ms');
                } else {
                    s.textContent = ch;
                }
                s.style.color = ch === '♥' ? '#d6453d' : 'var(--fg)';
                s.style.setProperty('--x', P.x + rnd(E.a, E.b) * sc + 'px');
                s.style.setProperty('--y', P.y + E.c * sc + rnd(0, 24) + 'px');
                root.appendChild(s);
                ST(() => s.remove(), 2400);
            }
        }
        function sprinkle() {
            const tree = watchedTarget.getBoundingClientRect();
            for (let i = 0; i < 9; i++) {
                const drop = document.createElement('i');
                drop.className = 'puff-drizzle';
                drop.style.left = tree.left + tree.width * rnd(.25, .75) + 'px';
                drop.style.top = tree.top + tree.height * .1 + 'px';
                drop.style.animationDelay = i * 60 + 'ms';
                root.appendChild(drop);
                ST(() => drop.remove(), 1400);
            }
        }
        function line() {
            const [m, t] = Q.shift();
            bubbleStartedAt = lastSpokenAt = NOW;
            if (!RM && (m === 'joy' || m === 'excited')) {
                sq = 0.68;
                P.vy -= 2.2;
            }
            const dur = Math.min(3400, 1460 + t.length * 35);
            tb.textContent = t;
            tb.style.transform = 'translate(-9999px,-9999px)';
            dots.forEach((x) => {
                x.style.transform = 'translate(-9999px,-9999px)';
                x.style.width = x.style.height = '0px';
            });
            tb.classList.add('on');
            dots.forEach((x) => x.classList.add('on'));
            measureBubble();
            setMood(m, dur + 300);
            tUntil = NOW + dur;
            nextT = tUntil + (Q.length ? 180 : rnd(6500, 10500));
            nextPlace = 0;
            spawn(CH[m] || '✿', 1);
        }
        function say(raw, def, source = 'direct') {
            Q = parsePuffThought(raw, def || 'happy', MD);
            if (!Q.length) return;
            thoughtSource = source;
            line();
        }
        function start() {
            nextT = NOW + 2500;
            if (drag || quietReading() || asleep || NOW - lastAct > 18000) return;
            if (loves > 1 && !sharedGuide) {
                sharedGuide = true;
                say(fresh(PUFF_LINES.guide));
                return;
            }
            if (loves > 0 && !sharedTrick) {
                sharedTrick = true;
                say(fresh(PUFF_LINES.trick));
                return;
            }
            if (NOW >= nextAsideAt && NOW - lastAct < 6000 && !watchedTarget && !demoInFocus) {
                nextAsideAt = NOW + rnd(28000, 42000);
                const key = sec?.key || routeKey.split('/')[1] || 'home';
                const pool = dayPart === 'night' && !nightAsideShared
                    ? MOMENT_LINES.lateAside : AMBIENT_LINES[key] || AMBIENT_LINES.home;
                if (pool === MOMENT_LINES.lateAside) nightAsideShared = true;
                say(fresh(pool), 'happy', 'aside');
            }
        }
        let backAt = 0;
        function morph(n) {
            if (n === shape)
                return;
            shape = n;
            TG = SH[n];
            sq = 1;
            spawn('✦', 7);
            if (n === 'cloud')
                say(fresh(PUFF_LINES.back), 'happy');
            else {
                say(fresh(TG.th), TG.mood);
                backAt = NOW + rnd(8500, 11500);
            }
        }
        function touch() {
            playSound('puff');
            const n = performance.now();
            sq = 1;
            if (tapAt && n - tapAt < 430) {
                tapAt = 0;
                morph(pick(FORMS.filter((form) => form !== shape)));
                spawn('✦', 7);
                P.vy -= 1.5;
                return;
            }
            tapAt = n;
            loves++;
            say(fresh(PUFF_LINES.boop), 'love');
            spawn('♥', 8);
            P.vy -= 2.5;
        }
        function placeGuide() {
            const { offsetWidth: width, offsetHeight: height } = guide;
            const gap = 72 * sc + 16;
            const top = P.y > height + gap + 12 ? P.y - height - gap : P.y + gap;
            guide.style.left = cl(P.x - width / 2, 12, vw - width - 12) + 'px';
            guide.style.top = cl(top, 12, vh - height - 12) + 'px';
        }
        function closeGuide(refocus = false) {
            if (guide.hidden) return;
            guide.hidden = true;
            hitEl.setAttribute('aria-expanded', 'false');
            if (refocus) hitEl.focus({ preventScroll: true });
        }
        function openGuide(keyboard = false) {
            if (waitingForIntro || quietReading()) return;
            clearThought();
            pendingMoment = null;
            sharedGuide = true;
            watchedTarget = null;
            watchedLines = undefined;
            guide.hidden = false;
            hitEl.setAttribute('aria-expanded', 'true');
            P.vx = P.vy = 0;
            placeGuide();
            setMood('shy', 1600);
            if (keyboard) guide.querySelector('a').focus({ preventScroll: true });
        }
        const onGuideClick = (event) => {
            const link = event.target.closest('a');
            if (!link) {
                if (event.target.closest('button')) closeGuide(true);
                return;
            }
            closeGuide();
            if (link.hash === '#certifications' && medal) {
                event.preventDefault();
                secretRequested = true;
                offeredMedalHint = celebratedMedal = false;
                medalVisibleAt = 0;
                spokenSections.add('certifications');
                scrollToId('certifications', -24);
                medal.focus({ preventScroll: true });
            }
        };
        const onGuideBlur = (event) => {
            if (!guide.contains(event.relatedTarget) && event.relatedTarget !== hitEl) closeGuide();
        };
        guide.addEventListener('click', onGuideClick);
        guide.addEventListener('focusout', onGuideBlur);
        let holdTimer;
        const onDown = (e) => {
            if (!guide.hidden) {
                closeGuide();
                return;
            }
            if (drag || waitingForIntro)
                return;
            if (e.pointerType === 'mouse' && e.button !== 0)
                return;
            act();
            drag = {
                id: e.pointerId,
                ox: P.x - e.clientX,
                oy: P.y - e.clientY,
                sx: e.clientX,
                sy: e.clientY,
                lx: e.clientX,
                ly: e.clientY,
                lt: performance.now(),
                moved: false,
                said: false,
                vx: 0,
                vy: 0,
                tilt: 0,
                x: P.x,
                y: P.y,
            };
            holdTimer = ST(() => {
                if (!drag || drag.moved) return;
                drag.held = true;
                tapAt = 0;
                openGuide();
            }, 650);
            try {
                hitEl.setPointerCapture(e.pointerId);
            }
            catch {
            }
            root.classList.add('dragging');
            hitEl.removeAttribute('data-cursor');
            T.x = P.x;
            T.y = P.y;
            nextPick = 0;
            e.preventDefault();
        };
        const onDragMove = (e) => {
            if (!drag || drag.held || e.pointerId !== drag.id)
                return;
            if (!drag.moved) {
                if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5)
                    return;
                CT(holdTimer);
                drag.moved = true;
                sq = 1;
                setMood('surprised', 1200);
                if (!drag.said) {
                    drag.said = true;
                    say(fresh(PUFF_LINES.pickUp), 'surprised');
                }
            }
            const n = performance.now();
            const dtm = Math.max(8, n - drag.lt);
            drag.vx = ((e.clientX - drag.lx) / dtm) * 16.7;
            drag.vy = ((e.clientY - drag.ly) / dtm) * 16.7;
            drag.tilt = cl(drag.vx * 1.6, -12, 12);
            drag.lx = e.clientX;
            drag.ly = e.clientY;
            drag.lt = n;
            drag.x = e.clientX + drag.ox;
            drag.y = e.clientY + drag.oy;
            P.vx = cl(drag.vx, -16, 16);
            P.vy = cl(drag.vy, -16, 16);
            sq = Math.max(sq, Math.min(0.85, Math.hypot(drag.vx, drag.vy) / 30));
        };
        const endDrag = (e) => {
            if (!drag)
                return;
            if (e && e.pointerId !== drag.id)
                return;
            CT(holdTimer);
            const d = drag;
            P.x = d.x ?? P.x;
            P.y = d.y ?? P.y;
            drag = null;
            root.classList.remove('dragging');
            hitEl.setAttribute('data-cursor', 'drag');
            try {
                hitEl.releasePointerCapture(d.id);
            }
            catch {
            }
            if (d.held || e?.type === 'pointercancel') return;
            if (!d.moved) {
                touch();
                return;
            }
            const E = ext();
            P.x = cl(P.x, 8 - E.a * sc, vw - 8 - E.b * sc);
            P.y = cl(P.y, 8 - E.c * sc, vh - 8 - E.d * sc);
            const edge = Math.min(P.x, vw - P.x, P.y, vh - P.y);
            const box = { l: P.x + E.a * sc, r: P.x + E.b * sc, t: P.y + E.c * sc, b: P.y + E.d * sc };
            const overText = R.some((r) => hit(box, r));
            P.vx = cl(d.vx * 0.9, -22, 22);
            P.vy = cl(d.vy * 0.9, -22, 22);
            T.x = cl(P.x + P.vx * 8, ZN.l, ZN.r);
            T.y = cl(P.y + P.vy * 8, ZN.t, ZN.b);
            sq = 1.1;
            spawn('✦', 5);
            restUntil = NOW + rnd(5200, 8200);
            nextPick = restUntil + rnd(1500, 3800);
            savePos();
            memory.dragged = true;
            memory.save(routeKey, Date.now());
            if (overText) {
                restUntil = nextPick = 0;
                say(fresh(PUFF_LINES.dropText), 'shy');
            } else if (edge < 96 && Math.random() < 0.6)
                say(fresh(PUFF_LINES.dropEdge), 'happy');
            else if (Math.random() < 0.9)
                say(fresh(PUFF_LINES.drop), 'happy');
        };
        const onEnter = () => {
            if (!drag && !quietReading() && NOW >= tUntil) setMood('happy', 950);
        };
        const onKeyboardBoop = (event) => {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                openGuide(true);
                return;
            }
            if (event.type === 'click') {
                if (event.detail === 0) touch();
                return;
            }
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            if (!event.repeat) touch();
        };
        if (hitEl) {
            hitEl.addEventListener('pointerdown', onDown);
            hitEl.addEventListener('pointerenter', onEnter);
            hitEl.addEventListener('click', onKeyboardBoop);
            hitEl.addEventListener('keydown', onKeyboardBoop);
        }
        addEventListener('pointermove', onDragMove, { passive: true });
        addEventListener('pointerup', endDrag);
        addEventListener('pointercancel', endDrag);

        const targetSelector = '.ct-portrait-shell, .ct-tech-pills li, canvas[aria-label="Animated dotted forest tree"], [data-puff-control], [data-puff-project], [data-puff-discovery], a[href], button, [role="button"], [role="tab"], summary';
        const writingSelector = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
        let demoInFocus = false;
        let previewSpot = null;
        const shell = document.querySelector('.ct-shell');
        function checkPreviews() {
            demoInFocus = false;
            previewSpot = null;
            const videos = document.querySelectorAll('.ct-project-demo');
            if (!videos.length) return;
            const margin = shell?.getBoundingClientRect().left || 0;
            let nearest = Infinity;
            for (const video of videos) {
                const rect = video.getBoundingClientRect();
                if (!rect.height || rect.bottom < 0 || rect.top > vh) continue;
                if (video.dataset.ready === 'true' && rect.top < vh * .64 && rect.bottom > vh * .36)
                    demoInFocus = true;
                const distance = Math.abs((rect.top + rect.bottom - vh) / 2);
                if (distance >= nearest) continue;
                nearest = distance;
                if (margin > 220 * sc + 30) {
                    const side = P.x < vw / 2 ? margin / 2 : vw - margin / 2;
                    previewSpot = { x: side, y: cl(rect.top + rect.height / 2, 100, vh - 100) };
                } else {
                    const gap = 74 * sc + 14;
                    const above = rect.top > gap * 2;
                    if (above || vh - rect.bottom > gap * 2)
                        previewSpot = { x: vw - 120 * sc - 12, y: above ? rect.top - gap : rect.bottom + gap };
                }
            }
        }
        const quietReading = () => hasSel() || Boolean(
            document.activeElement?.closest(writingSelector) || document.querySelector('dialog[open]')
        );
        const hoverTarget = (node) => node instanceof Element ? node.closest(targetSelector) : null;
        function hoverLines(element) {
            if (element.matches('.ct-portrait-shell')) return CONTROL_LINES.portrait;
            if (element.matches('canvas')) return CONTROL_LINES.tree;
            if (element.matches('.ct-tech-pills li')) {
                const tech = { Django: 'django', 'React.js': 'react', PostgreSQL: 'postgres' };
                return CONTROL_LINES[tech[element.textContent.trim()]];
            }
            const control = element.closest('[data-puff-control]')?.dataset.puffControl;
            if (control) return CONTROL_LINES[control];
            const link = element.closest('a[href]')?.getAttribute('href');
            const project = element.closest('[data-puff-project]')?.dataset.puffProject;
            const aboutProject = projectLines(link) || projectLines(project);
            if (aboutProject) return aboutProject;
            if (link === '/classic#quick-note') return CONTROL_LINES['note-link'];
            if (/^(mailto:|https:\/\/mail\.google\.com\/)/.test(link)) return CONTROL_LINES.email;
            if (link?.startsWith('https://github.com/')) return CONTROL_LINES.github;
            if (/^https:\/\/(www\.)?linkedin\.com\//.test(link)) return CONTROL_LINES.linkedin;
            if (link?.startsWith('https://x.com/')) return CONTROL_LINES['social-x'];
            if (link?.startsWith('https://leetcode.com/')) return CONTROL_LINES.leetcode;
            if (link?.startsWith('#')) return SECTION_LINES[link.slice(1)];
            return ROUTE_LINES[link];
        }
        function clearThought() {
            thoughtSource = '';
            Q = [];
            tUntil = 0;
            tb.classList.remove('on');
            dots.forEach((dot) => dot.classList.remove('on'));
        }
        let hoverSayAt = 0;
        let targetEnteredAt = 0;
        let watchedTarget = null;
        let watchedLines;
        let keyboardFocus = false;
        let inputMode = matchMedia('(hover: none)').matches ? 'touch' : 'mouse';
        let glanceTarget = null;
        let glanceUntil = 0;
        const spokenTargets = new Map();
        const medal = document.querySelector('[data-puff-discovery="medal"]');
        let medalVisibleAt = 0;
        let medalOpenedAt = 0;
        let offeredMedalHint = false;
        let secretRequested = location.hash === '#certifications';
        let celebratedMedal = false;
        const projectPools = new Set(Object.values(PROJECT_LINES));
        let spokenCard = null;
        const recentlySpoken = (lines, now) =>
            now - (spokenTargets.get(lines) ?? -Infinity) < (projectPools.has(lines) ? 3500 : 18000);
        function leaveTarget(event) {
            const element = hoverTarget(event.target);
            if (element !== watchedTarget || (event.relatedTarget instanceof Node && element?.contains(event.relatedTarget))) return;
            watchedTarget = null;
            watchedLines = undefined;
        }
        function watchTarget(event) {
            if (waitingForIntro || drag || event.pointerType === 'touch' || root.contains(event.target)) return;
            if (!(event.target instanceof Element)) return;
            if (event.type === 'focusin' && !event.target.matches(':focus-visible')) {
                if (event.target.closest(writingSelector)) clearThought();
                return;
            }
            const element = hoverTarget(event.target);
            keyboardFocus = event.type === 'focusin';
            if (!element || element.matches(':disabled,[aria-disabled="true"]')) return;
            if (element === watchedTarget) return;
            watchedTarget = element;
            watchedLines = hoverLines(element);
            if (projectPools.has(watchedLines) && element.closest('[data-puff-project]') === spokenCard && spokenCard) {
                watchedLines = undefined;
            }
            targetEnteredAt = performance.now();
            if (!quietReading() && NOW >= tUntil) {
                setMood(watchedLines === CONTROL_LINES.portrait ? 'love' : watchedLines ? 'curious' : 'happy', 850);
            }
        }
        function respondToHover(now) {
            if (!watchedLines || !watchedTarget?.isConnected || recentlySpoken(watchedLines, now)) return;
            if (now < hoverSayAt || now - targetEnteredAt < 640 || quietReading()) return;
            const card = watchedTarget.closest('[data-puff-project]');
            if (projectPools.has(watchedLines) && card?.querySelector('.ct-project-demo[data-ready="true"]')) return;
            if (Q.length || now < tUntil) return;
            if (projectPools.has(watchedLines)) spokenCard = card;
            spokenTargets.set(watchedLines, now);
            hoverSayAt = now + 2800;
            const section = watchedTarget.closest('main section');
            if (section === sec?.element) spokenSections.add(sec.key);
            const project = card || watchedTarget.matches('a[href^="/projects/"]');
            if (project && !RM) spawn('✦', 2);
            if (watchedLines === CONTROL_LINES.tree && !RM) sprinkle();
            glanceTarget = watchedTarget;
            glanceUntil = now + 1250;
            say(fresh(watchedLines), 'curious', 'hover');
            watchedLines = undefined;
        }
        function updateMedal(now) {
            if (!medal) return;
            const rect = medal.getBoundingClientRect();
            const visible = rect.width > 0 && rect.height > 0 &&
                Math.min(rect.bottom, vh - 16) - Math.max(rect.top, 16) >= Math.min(40, rect.height * .6);
            medalVisibleAt = visible ? medalVisibleAt || now : 0;
            medalOpenedAt = visible && medal.getAttribute('aria-expanded') === 'true' ? medalOpenedAt || now : 0;
        }
        function respondToMedal(now) {
            if (!medalVisibleAt || quietReading()) return;
            const otherTarget = watchedLines && !medal.contains(watchedTarget);
            if (otherTarget && !recentlySpoken(watchedLines, now)) return;
            if (medalOpenedAt && !celebratedMedal && now - medalOpenedAt >= 460) {
                if (Q.length && thoughtSource !== 'discovery') return;
                if (now < tUntil && now - bubbleStartedAt < 850) return;
                celebratedMedal = true;
                memory.medal = true;
                memory.save(routeKey, Date.now());
                offeredMedalHint = true;
                glanceTarget = medal;
                glanceUntil = now + 1200;
                if (!RM) spawn('✿', 4);
                say(fresh(CONTROL_LINES['medal-open']), 'joy', 'discovery');
            } else if (!offeredMedalHint && !medalOpenedAt && !Q.length && now >= tUntil && now - medalVisibleAt >= 650) {
                offeredMedalHint = true;
                glanceTarget = medal;
                glanceUntil = now + 1650;
                const hint = memory.medal && !secretRequested ? MOMENT_LINES.medalFound : CONTROL_LINES['medal-' + inputMode];
                say(fresh(hint), 'excited', 'discovery');
            }
        }
        function respondToSection(now) {
            if (!sec || spokenSections.has(sec.key) || now - sectionChangedAt < 1600 || now - lastSpokenAt < 6500) return;
            if (now - lastScrollAt < 700 || demoInFocus) return;
            if (sec.key === 'certifications' && medalVisibleAt && !offeredMedalHint) return;
            if (sec.key === 'testing' && vw <= 580) return;
            if (Q.length || now < tUntil || (watchedLines && !recentlySpoken(watchedLines, now)) || quietReading()) return;
            spokenSections.add(sec.key);
            if (sec.key === 'foot' && !RM) waveUntil = now + 1100;
            if (sec.key === 'foot' && dayPart === 'night') {
                say(fresh(MOMENT_LINES.goodbye), 'love', 'section');
                return;
            }
            if (story && !story[sec.key] && sec.key === 'overview') return;
            say(story?.[sec.key] || fresh(SECTION_LINES[sec.key]), 'curious', 'section');
        }
        const onOutsideTap = (event) => {
            inputMode = event.pointerType === 'touch' ? 'touch' : 'mouse';
            if (root.contains(event.target)) return;
            closeGuide();
            const target = hoverTarget(event.target);
            if (target && medal?.contains(target)) return;
            clearThought();
            nextT = performance.now() + 3200;
            if (!target || waitingForIntro || target.matches(':disabled,[aria-disabled="true"]') || quietReading()) return;
            glanceTarget = target;
            glanceUntil = performance.now() + 450;
            if (!RM) sq = Math.max(sq, .22);
            setMood(hoverLines(target) ? 'excited' : 'happy', 620);
        };
        const onEditorOpen = () => {
            closeGuide();
            if (!RM) spawn('♥', 2);
            watchedTarget = null;
            watchedLines = undefined;
            clearThought();
            nextT = performance.now() + 3500;
        };
        document.addEventListener('pointerover', watchTarget);
        document.addEventListener('pointerout', leaveTarget);
        document.addEventListener('focusin', watchTarget);
        document.addEventListener('focusout', leaveTarget);
        window.addEventListener('quick-note-dialog-open', onEditorOpen);
        document.addEventListener('pointerdown', onOutsideTap, { passive: true });
        const act = () => {
            const was = asleep;
            lastAct = performance.now();
            if (was) {
                asleep = false;
                setMood('happy', 1000);
                nextT = lastAct + 1800;
            }
        };
        const onAct = () => act();
        const onKeyboard = (event) => {
            if (event.key === 'Escape') closeGuide(true);
            if (event.key === 'Tab') {
                inputMode = 'keyboard';
                spokenCard = null;
            }
            act();
        };
        ['pointermove', 'touchstart'].forEach((e) => addEventListener(e, onAct, { passive: true }));
        addEventListener('keydown', onKeyboard);
        const onPointer = (e) => {
            if (e.pointerType === 'touch') return;
            if (spokenCard && !spokenCard.contains(e.target)) spokenCard = null;
            inputMode = 'mouse';
            keyboardFocus = false;
            glanceUntil = 0;
            const dx = e.clientX - P.x;
            const dy = e.clientY - P.y;
            const distance = Math.hypot(dx, dy);
            const now = performance.now();
            const close = distance < sc * 150;
            if (close && !nearPuff && !drag && !waitingForIntro && !asleep && now >= tUntil && guide.hidden) {
                setMood('curious', 600);
                if (!RM) sq = .36;
            }
            nearPuff = close;
            if (!RM && !waitingForIntro && !drag && guide.hidden && now > nextSpin &&
                distance > 35 && distance < 200 && now > tUntil && !Q.length) {
                const angle = Math.atan2(dy, dx);
                if (lastAngle !== null && now - lastPointerMove < 220) {
                    const delta = angle - lastAngle;
                    turn += Math.atan2(Math.sin(delta), Math.cos(delta));
                    if (Math.abs(turn) > Math.PI * 1.85 && !quietReading()) {
                        turn = 0;
                        dizzyUntil = now + 1550;
                        nextSpin = now + 14000;
                        say(fresh(PUFF_LINES.dizzy));
                        setMood('dizzy', 1500);
                    }
                } else turn = 0;
                lastAngle = angle;
            } else {
                lastAngle = null;
            }
            lastPointer.x = e.clientX;
            lastPointer.y = e.clientY;
            lastPointerMove = performance.now();
        };
        addEventListener('pointermove', onPointer, { passive: true });
        let ly = scrollY;
        const onScroll = () => {
            act();
            if (spokenCard && !spokenCard.matches(':hover')) spokenCard = null;
            watchedTarget = null;
            watchedLines = undefined;
            const top = scrollY;
            lastScrollAt = performance.now();
            if (!RM && !drag) breeze = cl(breeze + (top - ly) * .07, -17, 17);
            if (Math.abs(top - ly) > 36 && tb.classList.contains('on') && thoughtSource !== 'introduction') clearThought();
            ly = top;
            if (!Q.length) nextT = performance.now() + 1200;
        };
        addEventListener('scroll', onScroll, { passive: true });
        let hiddenAt = 0;
        let previousTheme = document.documentElement.dataset.theme;
        let pendingMoment = null;
        const queueMoment = (lines, delay = 420) => {
            const now = performance.now();
            pendingMoment = { lines, readyAt: now + delay, expiresAt: now + 12000 };
        };
        function respondToMoment(now) {
            if (!pendingMoment) return;
            if (now > pendingMoment.expiresAt) {
                pendingMoment = null;
                return;
            }
            if (now < pendingMoment.readyAt || now < tUntil || Q.length || quietReading()) return;
            const { lines } = pendingMoment;
            pendingMoment = null;
            say(fresh(lines), 'happy', 'moment');
        }
        const themeObserver = new MutationObserver(() => {
            const theme = document.documentElement.dataset.theme;
            if (theme === previousTheme) return;
            previousTheme = theme;
            if (waitingForIntro || document.hidden || !MOMENT_LINES.theme[theme]) return;
            if (!drag && !quietReading()) {
                blinkT = performance.now();
                setMood(theme === 'dark' ? 'sleepy' : 'joy', 700);
            }
            queueMoment(MOMENT_LINES.theme[theme], 780);
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        const rememberDeparture = () => {
            hiddenAt ||= Date.now();
            closeGuide();
            memory.save(routeKey, Date.now());
            pendingMoment = null;
            watchedLines = undefined;
            watchedTarget = null;
            clearThought();
        };
        const resumeVisit = () => {
            if (!hiddenAt || document.hidden) return;
            const awayFor = Date.now() - hiddenAt;
            hiddenAt = 0;
            dayPart = puffDayPart(new Date().getHours());
            asleep = false;
            lastAct = performance.now();
            nextT = lastAct + 3500;
            if (!waitingForIntro && awayFor >= 15000) {
                if (!quietReading()) setMood('happy', 900);
                queueMoment(awayFor >= 180000 ? MOMENT_LINES.resumed.long : MOMENT_LINES.resumed.short);
            }
        };
        const onVisibility = () => {
            if (document.hidden) rememberDeparture();
            else resumeVisit();
        };
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('pagehide', rememberDeparture);
        window.addEventListener('pageshow', resumeVisit);
        let nextClockCheck = NOW + 30000;
        let last = NOW;
        let nextB = NOW + 2500;
        let blinkT = -1;
        let gx = 0;
        let gy = 0;
        let sx = 0;
        let sy = 0;
        let nextS = 0;
        let nextDot = 0;
        let nextPick = 0;
        function spot(w, h, bb, order) {
            const cx = (bb.l + bb.r) / 2;
            const cy = (bb.t + bb.b) / 2;
            const g = 14;
            const C = [
                [cx - w / 2, bb.t - h - g],
                [cx - w / 2, bb.b + g],
                [bb.r + g, cy - h / 2],
                [bb.l - w - g, cy - h / 2],
                [bb.r - 20, bb.t - h - g],
                [bb.l - w + 20, bb.t - h - g],
                [bb.r - 20, bb.b + g],
                [bb.l - w + 20, bb.b + g],
            ];
            let best = 1e12;
            let o = { x: 0, y: -130 };
            order.forEach((ci, i) => {
                let [x, y] = C[ci];
                x = cl(x, 8, vw - w - 8);
                y = cl(y, 8, vh - h - 8);
                const q = { l: x - 6, r: x + w + 6, t: y - 6, b: y + h + 6 };
                let s = i;
                R.forEach((r) => {
                    if (hit(q, r))
                        s += 1000 + (Math.min(q.r, r.r) - Math.max(q.l, r.l)) * (Math.min(q.b, r.b) - Math.max(q.t, r.t));
                });
                if (hit(q, { l: bb.l - 4, r: bb.r + 4, t: bb.t - 4, b: bb.b + 4 }))
                    s += 500;
                if (s < best) {
                    best = s;
                    o = { x: x - P.x, y: y - P.y };
                }
            });
            return o;
        }
        function frame(now) {
            if (!alive)
                return;
            const budget = drag ? 1000 / 60 : asleep ? 1000 / 12 : frameBudget;
            if (now - lastFrameAt < budget) {
                raf = requestAnimationFrame(frame);
                return;
            }
            lastFrameAt = now;
            NOW = now;
            const dt = Math.min(50, now - last) / 16.7;
            last = now;
            const t = now / 1000;
            const f = 1 - Math.pow(0.88, dt);
            if (now - rectsAt > 320) {
                rectsAt = now;
                ZN = zone();
                R = [];
                for (const e of tEls) {
                    const r = e.getBoundingClientRect();
                    if (r.width && r.bottom > -60 && r.top < vh + 60)
                        R.push({ l: r.left - 8, r: r.right + 8, t: r.top - 8, b: r.bottom + 8 });
                }
            }
            if (!waitingForIntro && now - secsAt > 320) {
                secsAt = now;
                updateMedal(now);
                checkPreviews();
                const readingLine = vh * .48;
                const current = sections.find(({ element }) => {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= readingLine && rect.bottom >= readingLine;
                });
                const column = projectColumn && vw < 1024 && scrollY > 40 ? projectColumn : current?.readingColumn;
                readingMargin = column ? vw - column.getBoundingClientRect().right : 0;
                if (current !== sec) {
                    sec = current;
                    sectionChangedAt = now;
                    if (!tb.classList.contains('on') && !Q.length) nextT = now + 1150;
                }
                if (quietReading() && tb.classList.contains('on')) clearThought();
            }
            if (now - lastAct > 20000 && !asleep && !waitingForIntro && guide.hidden && !drag && !Q.length) {
                asleep = true;
                setMood('sleep');
                nextT = NOW + 3000;
            }
            if (shape !== 'cloud' && now > backAt && !quietReading() && guide.hidden && !asleep && !Q.length && now > tUntil)
                morph('cloud');
            if (now > tUntil && tb.classList.contains('on')) {
                if (thoughtSource === 'introduction' && !Q.length && !document.hidden && !waitingForIntro) {
                    introducedThisPage = true;
                    memory.finishIntroduction();
                }
                tb.classList.remove('on');
                dots.forEach((x) => x.classList.remove('on'));
                if (!asleep && !Q.length)
                    setMood('calm');
            }
            if (now >= nextClockCheck) {
                dayPart = puffDayPart(new Date().getHours());
                nextClockCheck = now + 30000;
            }
            if (!waitingForIntro && !drag && !document.hidden && guide.hidden && !asleep) {
                greet(now);
                if (Q.length) {
                    if (!readingMargin && now > nextT && now > tUntil && !quietReading()) line();
                } else if (!greetingAt && now >= tUntil) {
                    respondToMoment(now);
                    respondToHover(now);
                    if (now >= tUntil || thoughtSource === 'discovery') respondToMedal(now);
                    respondToSection(now);
                    if (now > nextT && !quietReading()) start();
                } else if (thoughtSource === 'discovery') respondToMedal(now);
            }
            TG.c.forEach((q, i) => {
                const r = 1 - Math.pow(1 - (0.045 + i * 0.003), dt);
                for (let j = 0; j < 3; j++)
                    S.c[i][j] += (q[j] - S.c[i][j]) * r;
            });
            TG.a.forEach((q, i) => {
                const r = 1 - Math.pow(0.93, dt);
                for (let j = 0; j < 3; j++)
                    S.a[i][j] += (q[j] - S.a[i][j]) * r;
            });
            const rr = 1 - Math.pow(0.94, dt);
            for (let j = 0; j < 3; j++) {
                S.f[j] += (TG.f[j] - S.f[j]) * rr;
                S.t[j] += (TG.t[j] - S.t[j]) * rr;
                S.k[j] += (TG.k[j] - S.k[j]) * rr;
            }
            S.c.forEach((q, i) => att(pcs[i], { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: Math.max(0, q[2]).toFixed(1) }));
            S.a.forEach((q, i) => att(acs[i], { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: Math.max(0, q[2]).toFixed(1) }));
            att(bodyEl, { fill: `rgb(${S.t.map(Math.round)})` });
            att(acg, { fill: `rgb(${S.k.map(Math.round)})` });
            const E = ext();
            const besideText = readingMargin > 0 && guide.hidden && !drag && now > restUntil;
            const marginScale = cl((readingMargin - 16) / (E.b - E.a), .16, base());
            sc = lp(sc, besideText ? marginScale : scT, besideText ? 1 - Math.pow(.85, dt) : .04 * dt);
            sq *= Math.pow(0.92, dt);
            let psx = sc * (1 + sq * 0.18);
            let psy = sc * (1 - sq * 0.08);
            const spd = asleep ? 0.4 : 1;
            const introducing = thoughtSource === 'introduction' && (Q.length || now < tUntil);
            const meetInBanner = guide.hidden && scrollY < 40 && vh >= 380 &&
                (waitingForIntro || introducing || (greetingAt && (replayGreeting || !memory.introduced)) ||
                    (projectBanner && vw < 1024 && now > restUntil));
            const makeRoomForMedal = medalVisibleAt && vw < 850 && guide.hidden &&
                (medalOpenedAt || secretRequested || (thoughtSource === 'discovery' && now < tUntil));
            if (drag) {
                P.x = drag.x ?? P.x;
                P.y = drag.y ?? P.y;
                P.vx *= Math.pow(0.86, dt);
                P.vy *= Math.pow(0.86, dt);
                if (Math.abs(drag.vx) > 34 && now > cool && !Q.length) {
                    cool = now + 6000;
                    say(fresh(PUFF_LINES.dragFast), 'surprised');
                }
            }
            else if (meetInBanner || makeRoomForMedal) {
                const ease = RM || waitingForIntro ? 1 : 1 - Math.pow(.79, dt);
                const x = meetInBanner ? vw / 2 + tbW / 2 + 22 : vw - 74;
                const y = meetInBanner ? (bannerHeight ? bannerHeight / 2 : vh * .1) : vh * .72;
                P.x = T.x = lp(P.x, x, ease);
                P.y = T.y = lp(P.y, y, ease);
                P.vx = P.vy = 0;
                if (medalOpenedAt || now - medalVisibleAt > 3500) secretRequested = false;
            }
            else if (besideText) {
                const ease = RM ? 1 : 1 - Math.pow(.84, dt);
                P.x = T.x = lp(P.x, vw - Math.min(readingMargin / 2 + 4, 120), ease);
                P.y = T.y = lp(P.y, vh * .71, ease);
                P.vx = P.vy = 0;
            }
            else if (previewSpot && guide.hidden && !waitingForIntro && now > restUntil) {
                const ease = RM ? 1 : 1 - Math.pow(.86, dt);
                P.x = T.x = lp(P.x, previewSpot.x, ease);
                P.y = T.y = lp(P.y, previewSpot.y, ease);
                P.vx = P.vy = 0;
                nextPick = now + 800;
            }
            else if (!guide.hidden || waitingForIntro || asleep || (now < tUntil && thoughtSource !== 'direct')) {
                P.vx = P.vy = 0;
            }
            else if (now < restUntil) {
                P.vx *= Math.pow(0.9, dt);
                P.vy *= Math.pow(0.9, dt);
                P.x += P.vx * dt * 0.4;
                P.y += P.vy * dt * 0.4;
                T.x = P.x;
                T.y = P.y;
            }
            else {
                if (now > nextPick) {
                    if (pickTarget())
                        nextPick = now + rnd(5200, 9200) / spd;
                    else
                        nextPick = now + 2000;
                }
                else if (!insideViewport(T.x, T.y, E, scT, 6) && now > nextPick - 2200) {
                    if (pickTarget())
                        nextPick = Math.max(nextPick, now + 1600);
                }
                if (!asleep &&
                    now > nextCompany &&
                    now > restUntil + 2500 &&
                    now - lastPointerMove > 4500 &&
                    lastPointer.x >= 0 &&
                    !Q.length) {
                    const side = lastPointer.x > vw * 0.62 ? -1 : 1;
                    const cx = cl(lastPointer.x + side * rnd(70, 112), 44, vw - 44);
                    const cy = cl(lastPointer.y + rnd(-44, 44), 44, vh - 44);
                    const companion = { l: cx + E.a * sc, r: cx + E.b * sc, t: cy + E.c * sc, b: cy + E.d * sc };
                    if (insideViewport(cx, cy, E, sc, 12) && !R.some((r) => hit(companion, r))) {
                        T.x = cx;
                        T.y = cy;
                        scT = sc;
                        nextCompany = now + rnd(18000, 28000);
                    }
                    else {
                        nextCompany = now + 7000;
                    }
                }
                P.vx = cl((P.vx + (T.x - P.x) * 0.00038 * spd * dt) * Math.pow(0.93, dt), -3.8, 3.8);
                P.vy = cl((P.vy + (T.y - P.y) * 0.00038 * spd * dt) * Math.pow(0.93, dt), -3.8, 3.8);
                P.x += P.vx * dt;
                P.y += P.vy * dt;
            }
            if (!drag) {
                P.x = cl(P.x, ZN.l - E.a * psx, ZN.r - E.b * psx);
                P.y = cl(P.y, ZN.t - E.c * psy, ZN.b - E.d * psy);
            }
            else {
                P.x = cl(P.x, 8 - E.a * psx, vw - 8 - E.b * psx);
                P.y = cl(P.y, 8 - E.c * psy, vh - 8 - E.d * psy);
            }
            breeze *= Math.pow(.91, dt);
            const bounce = Math.max(0, 1 - (now - bubbleStartedAt) / 530);
            const hop = RM || (tg !== MD.joy && tg !== MD.excited) ? 0 : Math.sin(bounce * Math.PI) * 9;
            const bob = RM ? 0 : Math.sin(t * 1.6) * 5 - breeze - hop;
            const tiltV = drag ? drag.tilt : P.vx;
            const puffRot = cl(tiltV * 1.5, -10, 10) + cur.tilt;
            let drawX = P.x;
            let drawY = P.y + bob;
            let rotation = puffRot;
            if (now < dizzyUntil) rotation += Math.sin((dizzyUntil - now) / 85) * 10;
            if (now < waveUntil) rotation += Math.sin((waveUntil - now) / 100) * 8;
            if (arrival) {
                const { progress, x, y, angle, scale } = arrival;
                const arc = Math.sin(Math.PI * progress);
                drawX = lp(x, drawX, progress) + Math.min(vw * .12, 108) * arc;
                drawY = lp(y, drawY, progress) - Math.min(vh * .15, 140) * arc;
                rotation = lp(angle, rotation, progress) + 17 * Math.sin(progress * Math.PI * 2);
                psx = lp(scale, psx, progress);
                psy = lp(scale, psy, progress);
                if (!root.hasAttribute('data-arriving')) root.setAttribute('data-arriving', '');
            }
            W.style.transform = `translate(${drawX - 140}px,${drawY - 102.5}px) rotate(${rotation}deg) scale(${psx},${psy})`;
            if (!puffPositioned) {
                W.classList.add('is-positioned');
                puffPositioned = true;
                window.dispatchEvent(new Event('puff:ready'));
            }
            for (const k in D)
                cur[k] += (tg[k] - cur[k]) * f;
            if (now > nextS) {
                sx = rnd(-0.7, 0.7);
                sy = rnd(-0.5, 0.5);
                nextS = now + rnd(1200, 3200);
            }
            let ax = cl(P.vx * 0.9 + sx, -1, 1);
            let ay = cl(P.vy * 0.9 + sy, -1, 1);
            const focusRect = keyboardFocus && watchedTarget?.isConnected
                ? watchedTarget.getBoundingClientRect() : null;
            const attentionRect = focusRect || (now < glanceUntil && glanceTarget?.isConnected
                ? glanceTarget.getBoundingClientRect() : null);
            const pointerRecent = lastPointer.x >= 0 && now - lastPointerMove < 5000;
            if (!asleep && !drag && (attentionRect || pointerRecent)) {
                const dx = (attentionRect ? attentionRect.left + attentionRect.width / 2 : lastPointer.x) - drawX;
                const dy = (attentionRect ? attentionRect.top + attentionRect.height / 2 : lastPointer.y) - drawY;
                const distance = Math.max(48, Math.hypot(dx, dy));
                ax = dx / distance;
                ay = dy / distance;
            }
            if (now < dizzyUntil) {
                ax = Math.sin(t * 12);
                ay = Math.cos(t * 12);
            }
            gx = lp(gx, ax, 0.15);
            gy = lp(gy, ay, 0.15);
            const lx = lp(gx, cur.lx, cur.lk);
            const ly2 = lp(gy, cur.ly, cur.lk);
            const px = gx * (RM ? 0.3 : 1);
            const py = gy * (RM ? 0.3 : 1);
            if (now > nextB && blinkT < 0)
                blinkT = now;
            let bk = 0;
            if (blinkT >= 0) {
                const u = (now - blinkT) / 150;
                if (u >= 1) {
                    blinkT = -1;
                    nextB = now + (Math.random() < 0.2 ? 250 : 2200 + Math.random() * 3500);
                }
                else
                    bk = Math.sin(u * Math.PI);
            }
            const k = Math.max(0.08, 1 - Math.max(cur.lid, bk) * 0.92) * (nearPuff && !asleep ? 1.12 : 1);
            const ar = Math.max(cur.arc, 0);
            const ho = cur.hr;
            const po = 1 - Math.max(ar, ho);
            eyes.forEach((e, i) => {
                const x = i === 0 ? -22 : 22;
                att(e, { transform: `translate(${x + lx * 2.6} ${-2 + ly2 * 2.2}) scale(1 ${k})` });
                e.style.opacity = po;
                arcs[i].style.opacity = ar * (1 - ho);
                const h = hearts[i];
                att(h, { transform: `translate(${x + lx * 2} ${-2 + ly2 * 2})` });
                h.style.opacity = ho;
            });
            [-1, 1].forEach((s, i) => att(brows[i], { transform: `translate(${s * 22 + lx * 2} ${-19 - cur.by - (i ? cur.ba : 0)}) rotate(${cur.bt * -s})` }));
            const o = cl(cur.mo, 0, 1);
            const cy = -cur.sm * 3 + o;
            const lm2 = 0.8 + o * 10;
            const w = cur.mw;
            att(mouth, { d: `M${-w} ${cy}Q0 ${-cy} ${w} ${cy}Q0 ${2 * lm2 - cy} ${-w} ${cy}Z`, fill: `rgba(214,69,107,${cl(o * 5, 0, 1)})` });
            blushes.forEach((el) => {
                el.style.opacity = cl(cur.bl, 0, 1);
            });
            att(face, { transform: `translate(${S.f[0] + px * 3} ${S.f[1] + py * 2.5}) scale(${S.f[2]})` });
            if (!waitingForIntro && now > nextDot && !tb.classList.contains('on')) {
                nextDot = now + rnd(1400, 2600);
                if (asleep && !quietReading()) spawn('z', 1);
            }
            const bb = { l: P.x + E.a * sc, r: P.x + E.b * sc, t: P.y + E.c * sc, b: P.y + E.d * sc };
            const on = tb.classList.contains('on');
            const bw = tbW;
            const bh = tbH;
            if (on && (now > nextPlace || drag)) {
                nextPlace = now + (drag ? 120 : 500);
                off = spot(bw, bh, bb, [0, 1, 2, 3, 4, 5, 6, 7]);
            }
            if (on) {
                const rad = (puffRot * Math.PI) / 180;
                const hw = Math.abs(140 * psx * Math.cos(rad)) + Math.abs(102.5 * psy * Math.sin(rad));
                const hh = Math.abs(102.5 * psy * Math.cos(rad)) + Math.abs(140 * psx * Math.sin(rad));
                const wrap = {
                    l: P.x - hw,
                    r: P.x + hw,
                    t: P.y + bob - hh,
                    b: P.y + bob + hh,
                };
                const clear = (x, y) => {
                    const q = { l: x - 4, r: x + bw + 4, t: y - 4, b: y + bh + 4 };
                    return (q.l >= 4 &&
                        q.r <= vw - 4 &&
                        q.t >= 4 &&
                        q.b <= vh - 4 &&
                        !R.some((r) => hit(q, r)));
                };
                const cx = cl(P.x - bw / 2, 8, Math.max(8, vw - bw - 8));
                const tryBand = (y) => {
                    for (const dx of [0, -56, 56, -112, 112, -168, 168]) {
                        const x = cl(cx + dx, 8, Math.max(8, vw - bw - 8));
                        if (clear(x, y))
                            return { x, y };
                    }
                    return null;
                };
                const bgap = Math.round(18 + 8 * psx);
                let bx = cx;
                let by = wrap.t - bh - bgap;
                let placed = false;
                let found = tryBand(by);
                if (found) {
                    bx = found.x;
                    by = found.y;
                    placed = true;
                }
                if (!placed) {
                    by = wrap.b + bgap;
                    found = tryBand(by);
                    if (found) {
                        bx = found.x;
                        by = found.y;
                        placed = true;
                    }
                }
                if (!placed) {
                    const sideY = cl(P.y - bh / 2, 8, Math.max(8, vh - bh - 8));
                    const right = wrap.r + bgap;
                    const left = wrap.l - bw - bgap;
                    if (right + bw <= vw - 8 && clear(right, sideY)) {
                        bx = right;
                        by = sideY;
                        placed = true;
                    }
                    if (!placed && left >= 8 && clear(left, sideY)) {
                        bx = left;
                        by = sideY;
                        placed = true;
                    }
                }
                if (!placed) {
                    bx = cl(P.x + off.x, 8, Math.max(8, vw - bw - 8));
                    by = cl(P.y + off.y + bob, 8, Math.max(8, vh - bh - 8));
                }
                bx = cl(bx, 8, Math.max(8, vw - bw - 8));
                by = cl(by, 8, Math.max(8, vh - bh - 8));
                if (bx < wrap.r + 12 &&
                    bx + bw > wrap.l - 12 &&
                    by < wrap.b + 12 &&
                    by + bh > wrap.t - 12) {
                    const above = wrap.t - bh - 12;
                    const below = wrap.b + 12;
                    if (above >= 8)
                        by = above;
                    else if (below + bh <= vh - 8)
                        by = below;
                    else {
                        const right = wrap.r + 12;
                        const left = wrap.l - bw - 12;
                        bx = right + bw <= vw - 8 ? right : cl(left, 8, Math.max(8, vw - bw - 8));
                    }
                }
                if (meetInBanner && !drag) {
                    bx = Math.max(8, P.x - bw - 105 * sc - 42);
                    by = Math.max(8, P.y + bob - bh / 2);
                }
                tb.style.transform = `translate(${bx}px,${by}px)`;
                const bcx = bx + bw / 2;
                const bcy = by + bh / 2;
                const puffCenterX = P.x;
                const puffCenterY = P.y + bob;
                const toBoxX = bcx - puffCenterX;
                const toBoxY = bcy - puffCenterY;
                const angle = Math.atan2(toBoxY, toBoxX);
                const pRadiusX = Math.max(38, Math.min(85, hw * 0.7));
                const pRadiusY = Math.max(28, Math.min(62, hh * 0.7));
                const puffEdgeX = puffCenterX + Math.cos(angle) * pRadiusX;
                const puffEdgeY = puffCenterY + Math.sin(angle) * pRadiusY;
                const halfBoxW = bw / 2;
                const halfBoxH = bh / 2;
                const absCos = Math.abs(Math.cos(angle));
                const absSin = Math.abs(Math.sin(angle));
                const scaleToBoxEdge = Math.min(absCos > 0.001 ? halfBoxW / absCos : Infinity, absSin > 0.001 ? halfBoxH / absSin : Infinity);
                const boxEdgeX = bcx - Math.cos(angle) * scaleToBoxEdge;
                const boxEdgeY = bcy - Math.sin(angle) * scaleToBoxEdge;
                const sizes = [7, 10, 15];
                const fractions = [0.22, 0.52, 0.82];
                dots.forEach((el, i) => {
                    const s = sizes[i];
                    const frac = fractions[i];
                    const dotX = puffEdgeX + (boxEdgeX - puffEdgeX) * frac;
                    const dotY = puffEdgeY + (boxEdgeY - puffEdgeY) * frac;
                    el.style.width = s + 'px';
                    el.style.height = s + 'px';
                    el.style.transform = `translate(${dotX - s / 2}px,${dotY - s / 2}px)`;
                    el.style.opacity = '1';
                });
            }
            else {
                dots.forEach((el) => {
                    el.style.opacity = '0';
                });
            }
            raf = requestAnimationFrame(frame);
        }
        const onEmergencyContact = () => {
            if (waitingForIntro || drag || asleep || quietReading() || NOW < tUntil || Q.length) return;
            say(MOMENT_LINES.emergencyContact, 'surprised', 'moment');
            window.removeEventListener('puff:emergency-contact', onEmergencyContact);
        };
        window.addEventListener('puff:emergency-contact', onEmergencyContact);
        window.addEventListener('puff:arriving', onArrival);
        window.addEventListener('puff:arrived', afterIntro);
        raf = requestAnimationFrame(frame);
        function greet(now) {
            if (!greetingAt || now < greetingAt || quietReading() || asleep || tb.classList.contains('on')) return;
            if (routeKey.startsWith('/admin') || scrollY >= 80 || location.hash) {
                greetingAt = 0;
                return;
            }
            greetingAt = 0;
            const first = replayGreeting || (!introducedThisPage && !memory.introduced);
            const daysAway = previousVisit ? (Date.now() - previousVisit.at) / 86400000 : 0;
            const returning = !greetedThisPage && daysAway >= 1 / 1440;
            const lines = getPuffGreeting({
                first, returning, dayPart, daysAway, dragged: memory.dragged,
                project: story, revisiting, lines: ROUTE_LINES[routeKey],
            });
            greetedThisPage = true;
            if (routeKey === '/classic') spokenSections.add('home');
            if (returning && memory.dragged) memory.dragged = false;
            if (slug) memory.projects.add(slug);
            memory.save(routeKey, Date.now());
            if (!lines) return;
            if (sec && SECTION_LINES[sec.key] === lines) spokenSections.add(sec.key);
            if (first && !projectColumn) {
                restUntil = now + 6100;
                P.vx = P.vy = 0;
                nextPick = restUntil;
            }
            say(fresh(lines), 'happy', first ? 'introduction' : 'direct');
        }
        return () => {
            alive = false;
            clearThought();
            closeGuide();
            guide.removeEventListener('click', onGuideClick);
            guide.removeEventListener('focusout', onGuideBlur);
            window.removeEventListener('puff:arrived', afterIntro);
            window.removeEventListener('puff:emergency-contact', onEmergencyContact);
            window.removeEventListener('puff:arriving', onArrival);
            root.removeAttribute('data-arriving');
            cancelAnimationFrame(raf);
            timers.forEach((id) => window.clearTimeout(id));
            timers.clear();
            CT(mt);
            removeEventListener('resize', onResize);
            removeEventListener('pointermove', onAct);
            removeEventListener('keydown', onKeyboard);
            removeEventListener('touchstart', onAct);
            removeEventListener('pointermove', onPointer);
            removeEventListener('pointermove', onDragMove);
            removeEventListener('pointerup', endDrag);
            removeEventListener('pointercancel', endDrag);
            removeEventListener('scroll', onScroll);
            if (hitEl) {
                hitEl.removeEventListener('pointerdown', onDown);
                hitEl.removeEventListener('pointerenter', onEnter);
                hitEl.removeEventListener('click', onKeyboardBoop);
                hitEl.removeEventListener('keydown', onKeyboardBoop);
            }
            document.removeEventListener('visibilitychange', onVisibility);
            window.removeEventListener('pagehide', rememberDeparture);
            window.removeEventListener('pageshow', resumeVisit);
            themeObserver.disconnect();
            document.removeEventListener('pointerover', watchTarget);
            document.removeEventListener('pointerout', leaveTarget);
            document.removeEventListener('focusin', watchTarget);
            document.removeEventListener('focusout', leaveTarget);
            window.removeEventListener('quick-note-dialog-open', onEditorOpen);
            document.removeEventListener('pointerdown', onOutsideTap);
            W.style.removeProperty('transform');
            W.classList.remove('is-positioned');
            acs.forEach((el) => el.remove());
            root.querySelectorAll('.pt,.puff-drizzle').forEach((el) => el.remove());
        };
    }, [pathname]);
    if (pathname === '/puff')
        return null;
    return (<div className="floating-puff" ref={rootRef}>
      <div id="cw">
        <svg id="cl" aria-hidden="true" viewBox="-140 -102 280 205">
          <defs>
            <filter id="goo" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3"/>
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/>
            </filter>
            <g id="pf">
              {CLOUD_CIRCLES.map(([x, y, radius]) => <circle key={`${x},${y}`} cx={x} cy={y} r={radius}/>)}
            </g>
          </defs>
          <use href="#pf" filter="goo"/>
          <use href="#pf" id="body" fill="#fff" filter="goo"/>
          <g id="ac" fill="#d6a8a0"/>
          <g id="fc" transform="translate(0 6)">
            <ellipse id="b1" cx="-37" cy="12" rx="9" ry="5.5" fill="#e2a79c"/>
            <ellipse id="b2" cx="37" cy="12" rx="9" ry="5.5" fill="#e2a79c"/>
            <g id="e1" transform="translate(-22 -2)"><ellipse rx="6.5" ry="8" fill="#151413"/><circle cx="-2" cy="-3" r="2.6" fill="#fff"/><circle cx="2.6" cy="3" r="1.2" fill="#fff"/></g>
            <g id="e2" transform="translate(22 -2)"><ellipse rx="6.5" ry="8" fill="#151413"/><circle cx="-2" cy="-3" r="2.6" fill="#fff"/><circle cx="2.6" cy="3" r="1.2" fill="#fff"/></g>
            <g fill="none" stroke="#151413" strokeWidth="2.8" strokeLinecap="round">
              <path id="a1" style={{ opacity: 0 }} d="M-30 0Q-22 -10 -14 0"/>
              <path id="a2" style={{ opacity: 0 }} d="M14 0Q22 -10 30 0"/>
            </g>
            <path id="h1" fill="#d6453d" opacity="0" transform="translate(-22 -2)" d="M0 7C-12 -1-10 -9-4 -9C-1 -9 0 -6 0 -5C0 -6 1 -9 4 -9C10 -9 12 -1 0 7Z"/>
            <path id="h2" fill="#d6453d" opacity="0" transform="translate(22 -2)" d="M0 7C-12 -1-10 -9-4 -9C-1 -9 0 -6 0 -5C0 -6 1 -9 4 -9C10 -9 12 -1 0 7Z"/>
            <g fill="none" stroke="#151413" strokeWidth="2.4" strokeLinecap="round">
              <path id="w1" transform="translate(-22 -19)" d="M-7 0Q0 -3 7 0"/>
              <path id="w2" transform="translate(22 -19)" d="M-7 0Q0 -3 7 0"/>
            </g>
            <g transform="translate(0 14)"><path id="mf" d="M-7 -1.5Q0 1.5 7 -1.5Q0 3.1 -7 -1.5Z" stroke="#151413" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/></g>
          </g>
        </svg>
        <button type="button" className="puff-hit" id="ph" data-cursor="drag" aria-label="Say hi to Puff. Hold or press Down Arrow for a tour." aria-controls="puff-guide" aria-expanded="false" aria-keyshortcuts="ArrowDown"/>
      </div>
      <nav id="puff-guide" aria-label="Puff’s little tour" hidden>
        <button type="button" aria-label="Close tour">×</button>
        <strong>Where to?</strong>
        <Link href="/projects" prefetch={false}>Projects</Link>
        <Link href="/about" prefetch={false}>Meet Janvi</Link>
        <Link href="/about#certifications" prefetch={false}>A secret <span aria-hidden="true"><InkMark className="puff-star" variant="glint" size={16} /></span></Link>
      </nav>
      <div id="tb" aria-live="polite" aria-atomic="true"/>
      <i className="dt" id="d1" aria-hidden="true"/>
      <i className="dt" id="d2" aria-hidden="true"/>
      <i className="dt" id="d3" aria-hidden="true"/>
    </div>);
}
