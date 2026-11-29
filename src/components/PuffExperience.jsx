'use client';
import { useEffect, useRef } from 'react';
const Z = [0, 0, 0];
const SH = {
    cloud: {
        c: [[-62, 22, 28], [-24, 26, 30], [18, 26, 30], [56, 22, 28], [-78, 0, 26], [-44, -14, 34], [-4, -26, 40], [36, -14, 36], [72, 0, 26], [-20, 6, 34], [22, 4, 34], [-88, 18, 14], [88, 16, 14], [-26, -44, 18], [22, -42, 20], [0, 0, 40]],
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
        th: ['Meow! Surprise, I’m a cat!~Do I look smug? I feel smug.', 'Purr purr. Cat mode on.~Please don’t say pspsps.', 'Cat now. Nap later.~Actually, nap now.'],
    },
    dragon: {
        c: [[0, 0, 48], [0, 36, 40], [-32, -6, 24], [32, -6, 24], [-70, -14, 26], [-92, -30, 16], [70, -14, 26], [92, -30, 16], [60, 50, 20], [84, 60, 15], [102, 52, 10], [-30, 66, 18], [30, 66, 18], [0, 14, 22], [0, -44, 22], [-48, 30, 24]],
        a: [[-30, -56, 8], [30, -56, 8], [0, -60, 6], [106, 52, 6]],
        f: [0, 0, 0.9],
        t: [255, 255, 255],
        k: [201, 169, 110],
        mood: 'excited',
        th: ['Rawr! Tiny dragon, enormous heart.', 'I breathe sparkles, not fire.~Mostly sparkles.', 'Fear me.~@shy Or just pet me. Gently.'],
    },
    bunny: {
        c: [[-24, -86, 14], [-26, -64, 16], [-26, -44, 18], [24, -86, 14], [26, -64, 16], [26, -44, 18], [0, -14, 42], [-26, -4, 24], [26, -4, 24], [0, 44, 44], [-32, 52, 28], [32, 52, 28], [-22, 68, 15], [22, 68, 15], [62, 56, 16], [0, 16, 32]],
        a: [[-26, -66, 8], [26, -66, 8], Z, Z],
        f: [0, -10, 0.85],
        t: [255, 255, 255],
        k: [222, 165, 170],
        mood: 'happy',
        th: ['Boing! Bunny cloud!', 'Hop hop. Going nowhere, happily.', 'Do bunnies like carrots or clouds?~I’ll take both.'],
    },
    whale: {
        c: [[-10, 10, 50], [-50, 10, 40], [30, 6, 44], [60, 0, 34], [82, -10, 22], [98, -28, 18], [108, -46, 14], [120, -56, 15], [20, 40, 16], [0, 34, 38], [-30, 34, 34], [-70, 14, 30], [-18, -20, 34], [-52, -12, 26], [40, -20, 30], [-84, 28, 18]],
        a: [[-52, -72, 6], [-44, -86, 5], [-62, -90, 4], [-52, -58, 5]],
        f: [-48, 4, 0.8],
        t: [255, 255, 255],
        k: [150, 176, 205],
        mood: 'joy',
        th: ['Whale hello there!', 'Blub blub. Sky ocean, my favourite.', 'A very small, very floaty whale.~@happy Nobody minds.'],
    },
    heart: {
        c: [[-38, -22, 40], [38, -22, 40], [0, 10, 50], [-34, 10, 40], [34, 10, 40], [-22, 36, 34], [22, 36, 34], [0, 56, 26], [0, -12, 36], [-60, -8, 26], [60, -8, 26], [0, 72, 14], [-48, -42, 22], [48, -42, 22], [-48, 20, 28], [48, 20, 28]],
        a: [Z, Z, Z, Z],
        f: [0, 2, 0.9],
        t: [255, 255, 255],
        k: [255, 255, 255],
        mood: 'love',
        th: ['This one’s for you.~No strings attached.', 'Heart cloud! Obviously.', 'Love shaped.~@shy Very on brand.'],
    },
};
function PuffShapePreview({ form }) {
    const s = SH[form];
    const pfId = `pf-${form}`;
    const gooId = `goo-${form}`;
    const rimId = `rim-${form}`;
    return (<svg width="86" height="72" viewBox="-140 -105 280 210" aria-hidden="true" style={{ overflow: 'visible' }}>
      <defs>
        <filter id={gooId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6"/>
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/>
        </filter>
        <filter id={rimId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6"/>
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g"/>
          <feMorphology in="g" operator="dilate" radius="2.2" result="d"/>
          <feFlood floodColor="#2A3038"/>
          <feComposite in2="d" operator="in"/>
        </filter>
        <g id={pfId}>
          {s.c.map(([cx, cy, r], idx) => (<circle key={idx} cx={cx} cy={cy} r={r}/>))}
        </g>
      </defs>
      <use href={`#${pfId}`} filter={`url(#${rimId})`}/>
      <use href={`#${pfId}`} fill="#F8F6F3" filter={`url(#${gooId})`}/>
      <g fill={`rgb(${s.k.join(',')})`}>
        {s.a.map(([cx, cy, r], idx) => r > 0 ? <circle key={idx} cx={cx} cy={cy} r={r}/> : null)}
      </g>
      <g transform={`translate(${s.f[0]} ${s.f[1]}) scale(${s.f[2]})`}>
        <ellipse cx="-37" cy="12" rx="9" ry="5.5" fill="#e2a79c" opacity="0.7"/>
        <ellipse cx="37" cy="12" rx="9" ry="5.5" fill="#e2a79c" opacity="0.7"/>
        <g transform="translate(-22 -2)">
          <ellipse rx="6.5" ry="8" fill="#151413"/>
          <circle cx="-2" cy="-3" r="2.6" fill="#fff"/>
          <circle cx="2.6" cy="3" r="1.2" fill="#fff"/>
        </g>
        <g transform="translate(22 -2)">
          <ellipse rx="6.5" ry="8" fill="#151413"/>
          <circle cx="-2" cy="-3" r="2.6" fill="#fff"/>
          <circle cx="2.6" cy="3" r="1.2" fill="#fff"/>
        </g>
        <path d="M-8 14 Q0 21 8 14" fill="none" stroke="#151413" strokeWidth="2.8" strokeLinecap="round"/>
      </g>
    </svg>);
}
export default function PuffExperience() {
    const rootRef = useRef(null);
    useEffect(() => {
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
        const att = (e, o) => {
            for (const k in o)
                e.setAttribute(k, o[k]);
        };
        const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
        const pf = $('#pf');
        const acg = $('#ac');
        const pcs = S.c.map(() => {
            const c = document.createElementNS(NS, 'circle');
            pf.appendChild(c);
            return c;
        });
        const acs = S.a.map(() => {
            const c = document.createElementNS(NS, 'circle');
            acg.appendChild(c);
            return c;
        });
        const D = { by: 0, bt: 0, ba: 0, lid: 0, arc: 0, hr: 0, sm: 0.5, mo: 0, mw: 7, bl: 0.4, tilt: 0, lk: 0, lx: 0, ly: 0 };
        const MD = {
            calm: {},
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
        let mname = 'calm';
        const setMood = (n, d) => {
            tg = MD[n] || MD.calm;
            mname = n;
            CT(mt);
            if (d)
                mt = ST(() => { tg = MD.calm; mname = 'calm'; }, d);
        };
        const CH = { love: '♥', happy: '♪', joy: '✿', curious: '?', thinking: '…', sleepy: 'z', surprised: '!', excited: '✦', shy: '♥', sad: '·', calm: '✿' };
        const G = `happy|Sunshine on my puffs. Life is good.
happy|Floating is my favourite hobby.~Second favourite is also floating.
happy|Everything is better from up here.
happy|Smiling for no reason.~Highly recommended.
happy|Do you ever just… float?~No? You should try it.
joy|Hehe! Giggling in cumulus.
joy|My puffs are shaking with happiness!
happy|Today feels like a good page day.
happy|I found a perfect spot once.~Then I moved. Such is cloud life.
joy|Look at me go!~Gentle drifting, professional grade.
love|I like you. That’s the whole thought.
love|Sending you a tiny heart.~Did it land? I hope it landed.
love|You’re doing great, you know that?
love|Thank you for visiting me.
love|I hope your day is soft and fluffy.
love|Psst… touch me if you love me.~Go on. I’ll wait.~@shy (I’m not nervous.)
love|If I were a sunset, I’d be pink for you.
love|Drink some water, okay?~Clouds are mostly water. We know these things.
sleepy|So sleepy… five more minutes of drifting.
sleepy|Yaaawn. My puffs are heavy today.
sleepy|Counting sheep.~They look like clouds.~@curious Awkward.
sleepy|Is it nap o’clock yet?
curious|What’s over there? Oh, it’s a word.
curious|I wonder where the wind goes at night.
curious|Why is the sky blue?~I live in it and I still don’t know.
curious|That letter looked friendly.
curious|How many words are on this page?~Lots. Probably lots.
curious|Do the words mind when I float near them?
curious|Where do cursors sleep?
curious|Is a page a floor or a sky?
thinking|Hmm… if I rain, is it crying or watering?~@joy Watering. Definitely watering.
thinking|Thinking about thinking.~Very fluffy topic.
thinking|Maybe I should turn into something.~Maybe a cat. Maybe not.
thinking|Note to self: stay out of the way of the text.
thinking|Tiny thoughts in tiny puffs.
thinking|Do thoughts have weight?~Mine feel like about one puff.
thinking|If I merge with another cloud, are we married?
thinking|What would a cloud name her pet?~Lightning? Too intense.
thinking|Bubble first, thought second.~Or is it the other way round?
shy|Oh! Were you looking at me?
shy|I get shy when people read near me.
shy|Um… hi.
shy|Please don’t zoom in on my face.
sad|A little grey today.~@calm It’s okay. It passes.
sad|Do you think the sun misses me when I’m in the way?
sad|Even clouds need a hug sometimes.~@happy Thanks for being here.
surprised|Wait, what?! Did the page just move?
surprised|Whoa, I almost bumped into a sentence!
surprised|Ooh, something sparkled!
surprised|Plot twist: I’m a cloud!
excited|Ooh ooh! I feel a transformation coming!
excited|Ready for adventures? I am!
excited|Wheee! Drifting at full speed!
excited|Race you to the other side of the screen!~@joy I win. I’m a cloud, I always win.
happy|Fun fact: I weigh nothing.~Fun fact two: I still have opinions.
curious|Is that a button?~I like buttons. They look pressable.
happy|If you ever see a rainbow, that’s me showing off.
thinking|Everyone looks up at clouds.~Nobody asks what the clouds look at.~@love Mostly you, it turns out.
love|You stayed. That’s all I wanted.
joy|I just did a little spin.~You didn’t see it. It was great.
happy|I like how the words sit still while I wander.
curious|What do you do when you’re not reading me?
thinking|A cloud has no corners.~I think that’s the secret.
happy|Slow scrolling is a love language.`.split('\n');
        const SEC = {
            hero: ['Oh, hello! I live up here.~Make yourself at home.', 'You found my little corner of the page.', 'Welcome! Don’t mind me, I’m just drifting.', 'A new visitor! Let me fluff my puffs.~@joy There. Perfect.', 'This is my page.~It’s also yours now.', 'love|Hi. I’m really glad you’re here.'],
            how: ['Is this a good spot? I’ll keep looking.', 'I always check for words before I float over.', 'Careful, careful. No stepping on sentences.', 'Ooh, a gap! Perfect for a nap.', 'I wonder how many words fit in a cloud.', 'When words come my way, I step aside.~They’re very polite about it.'],
            think: ['So many thoughts, so few puffs.~@joy Somehow they all fit.', 'I think in short lines.~Like this.~And this.', 'This section is about me thinking.~How meta.', 'Long thoughts come in a series.~I like finishing what I start.', 'I try never to say the same thing twice.~@shy Until I run out.', 'curious|Do you ever lose a thought halfway?~I keep mine in bubbles.'],
            shape: ['Ooh, this is the shapeshifting part!', 'I could be a cat. Or a dragon. Or a bunny.~Decisions, decisions.', 'Pick one of the buttons!~I’m ready.', 'Poof is my favourite word.', 'Dragons are just clouds with ambition.'],
            love: ['This is the sweet part.~I wrote it myself. Sort of.', 'I’m made of sixteen circles and a lot of feelings.', 'No library. No audio. Just me.~@shy And a goo filter.', 'Touch me if you love me.~@shy No pressure!', 'Thank you for scrolling this far.'],
            foot: ['Zzz… oh! I wasn’t sleeping.', 'You read the whole thing.~I’m proud of you.', 'The end. Time for a nap.~Goodnight, little page.', 'Come back any time.~I’ll be floating.'],
        };
        const SLP = ['sleepy|Zzz… so quiet. I’ll just rest my puffs.', 'sleepy|Hello? Are you still there?~Never mind. Nap time.', 'sleepy|Wake me if you scroll.', 'sleepy|Counting hearts instead of sheep.~One… two…', 'sleepy|Dreaming I’m a dragon. It’s great.'];
        const GH = ['excited|Ooh, something clickable!', 'curious|Ooh, a button. What does it do?~Let’s find out together.', 'shy|You’re hovering. I’m watching.~Nobody’s nervous.', 'excited|Press it! Press it! Press it!', 'curious|Hmm, I approve of that choice.', 'joy|That button looks happy to see you.', 'surprised|Oh! Your cursor went somewhere interesting!', 'curious|I wonder what’s behind that.', 'happy|Good taste. Very pressable.', 'thinking|Hover, hover… the suspense!', 'excited|I would absolutely click that.', 'shy|Is it okay if I peek over your shoulder?', 'joy|A tiny adventure is about to begin!', 'curious|Careful, it might be a secret door.'];
        const HV = {
            shape: ['excited|Ooh! The shapeshift button!~Are you going to press it?', 'excited|Say the word and I’ll turn into something.', 'joy|My puffs are tingling already.', 'curious|What will I be?~I don’t know either!'],
            keep: ['curious|Going down? I’ll float along.', 'happy|More page ahead. Exciting.', 'curious|There’s more below. I can feel it.'],
            cat: ['joy|A cat? Yes please. Meow.', 'curious|Cats, hmm. Very smug creatures.~@joy I’ll be a smug one.'],
            dragon: ['excited|Dragon! Yes! Rawr in advance.', 'curious|Do dragons get cloud-sick?'],
            bunny: ['happy|A bunny! Boing boing!', 'joy|Soft ears incoming.'],
            whale: ['joy|A whale! I’ll make a splash. In the sky.', 'curious|Whales are just big, wet clouds.'],
            heart: ['love|A heart? For me?~@shy Okay, for you.', 'love|Aww. Heart mode. Ready.'],
        };
        const LV = ['love|You touched me!~@shy You love me?~@joy Good for you. Hehe!', 'shy|Again?! Okay, okay, I believe you.', 'love|Two touches. That’s basically a proposal.', 'joy|I’m keeping count.~It’s a very good count.', 'love|You really love me.~@joy Good for you, and also for me!', 'shy|My puffs are blushing.', 'love|Fine. I love you too.~@shy Don’t tell the other clouds.', 'joy|Touch tally: so many.~@love Best tally.', 'love|You’re stuck with me now.~@joy Lucky you.', 'shy|Stop it. Don’t stop it. Stop it.'];
        const PICK = ['love|Oh! Up we go.~Gently, gently.', 'surprised|Whoa—am I being carried?~I’ve never been carried.', 'joy|Wheee! I’m a handheld cloud now.', 'happy|Okay, I trust you.~Please don’t drop me.~@shy Actually, do. Softly.', 'curious|Where are we going?~I like not knowing.', 'shy|Hold on—my puffs are delicate.', 'excited|Best field trip ever!', 'love|You picked me up.~That’s basically a hug.', 'thinking|Am I lighter than air?~Yes. This proves it.', 'joy|Off we drift!'];
        const DROP = ['happy|Perfect spot.~I’m staying right here.', 'joy|Placed!~Like a cloud with a purpose.', 'curious|New coordinates.~I approve.', 'love|You put me somewhere nice.~Thank you.', 'happy|Ahh, solid ground.~Well. Air.', 'shy|That was gentle.~Thank you for the gentle.', 'excited|My own little spot!~I’ll guard it.', 'thinking|A cloud with an address.~Fancy.', 'happy|Dropped, not forgotten.~Good.', 'curious|Is this my new home?~I’ll allow it.', 'joy|Ta-da!~Placement complete.', 'love|I’ll stay here a while.~Keep me company.'];
        const PET = ['shy|Oh! Hi there…', 'shy|Um, you caught me floating.', 'curious|Are you coming to say hi?', 'shy|I’m not blushing. It’s the sunlight.'];
        const BACK = ['happy|Back to cloud. Cozy!', 'joy|Poof! Still me.', 'happy|That was fun. Again later?', 'curious|Did you like it?'];
        const FAST = ['surprised|Wheee, the page is flying!', 'surprised|Slow down, I’m getting dizzy!', 'excited|Zoom zoom! Take me with you!', 'surprised|My puffs are spinning!'];
        const WELC = ['happy|Welcome back! I missed you.', 'love|You came back!~@joy Best day ever.', 'curious|Where did you go?~Never mind. You’re here.'];
        const WAKE = ['surprised|Oh! You’re back!', 'surprised|I wasn’t sleeping!~@shy Okay, I was.', 'joy|Ahh, hello again!'];
        const ASK = ['love|Touch me if you love me ♥', 'shy|Um… touch me if you love me?', 'love|Psst… touch me if you love me.~@shy No pressure!'];
        const used = new Set();
        let lastRaw = '';
        let Q = [];
        let thoughts = 0;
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
        const parse = (raw, def) => {
            const m = raw.match(/^([a-z]+)\|([\s\S]*)$/);
            const mood = m && MD[m[1]] ? m[1] : def;
            const txt = m && MD[m[1]] ? m[2] : raw;
            return txt.split('~').map((l) => {
                const q = l.match(/^@([a-z]+) ([\s\S]*)$/);
                return q && MD[q[1]] ? [q[1], q[2]] : [mood, l];
            });
        };
        const W = $('#cw');
        const hitEl = $('#ph');
        const tb = $('#tb');
        const dots = [$('#d1'), $('#d2'), $('#d3')];
        const tEls = $$('.hero,.card,.creature,.craft,.sky-btn');
        let vw = innerWidth;
        let vh = innerHeight;
        let R = [];
        const onResize = () => { vw = innerWidth; vh = innerHeight; };
        addEventListener('resize', onResize);
        const base = () => (innerWidth < 640 ? 0.5 : 0.85);
        const P = { x: vw * 0.7, y: vh * 0.4, vx: 0, vy: 0 };
        const T = { x: P.x, y: P.y };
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
        const free = (x, y, E, s, m) => {
            const bb = { l: x + E.a * s - m, r: x + E.b * s + m, t: y + E.c * s - m, b: y + E.d * s + m };
            if (bb.l < 6 || bb.r > vw - 6 || bb.t < 6 || bb.b > vh - 6)
                return false;
            return !R.some((r) => hit(bb, r));
        };
        function pickTarget() {
            const E = ext();
            for (const s of [base(), base() * 0.7, base() * 0.5]) {
                const c = [];
                for (let i = 0; i < 70; i++) {
                    const x = rnd(0, vw);
                    const y = rnd(0, vh);
                    if (free(x, y, E, s, 10) && Math.hypot(x - P.x, y - P.y) > 110)
                        c.push([x, y]);
                }
                if (c.length) {
                    const q = pick(c);
                    T.x = q[0];
                    T.y = q[1];
                    scT = s;
                    return true;
                }
            }
            return false;
        }
        let NOW = performance.now();
        let tUntil = 0;
        let nextT = NOW + 1500;
        let sec = null;
        let pend = null;
        let lastAct = NOW;
        let asleep = false;
        let nextPlace = 0;
        let cool = 0;
        let off = { x: 0, y: -130 };
        let loves = 0;
        let look = { x: 0, y: 0, u: 0 };
        let drag = null;
        let restUntil = 0;
        let lastDragEnd = 0;
        const secs = $$('[data-sec]').map((e) => ({ e, k: e.dataset.sec, m: e.dataset.mood, s: SEC[e.dataset.sec] }));
        function spawn(ch, n) {
            const E = ext();
            for (let i = 0; i < n; i++) {
                const s = document.createElement('span');
                s.className = 'pt';
                s.textContent = ch;
                s.style.color = ch === '♥' ? '#d6453d' : 'var(--fg)';
                s.style.setProperty('--x', P.x + rnd(E.a, E.b) * sc + 'px');
                s.style.setProperty('--y', P.y + E.c * sc + rnd(0, 24) + 'px');
                root.appendChild(s);
                ST(() => s.remove(), 2400);
            }
        }
        function line() {
            const [m, t] = Q.shift();
            const dur = 1700 + t.length * 55;
            tb.textContent = t;
            tb.style.transform = 'translate(-9999px,-9999px)';
            dots.forEach((x) => {
                x.style.transform = 'translate(-9999px,-9999px)';
                x.style.width = x.style.height = '0px';
            });
            tb.classList.add('on');
            dots.forEach((x) => x.classList.add('on'));
            setMood(m, dur + 300);
            tUntil = NOW + dur + (Q.length ? 500 : 0);
            nextT = NOW + dur + (Q.length ? 0 : rnd(1400, 3000));
            nextPlace = 0;
            spawn(CH[m] || '✿', 1);
        }
        function say(raw, def) {
            Q = parse(raw, def || 'happy');
            thoughts++;
            line();
        }
        function start() {
            if (asleep || NOW - lastAct > 20000)
                return say(fresh(SLP), 'sleepy');
            if (pend) {
                const p = pend;
                pend = null;
                return say(fresh(p.s), p.m);
            }
            if (Math.random() < 0.15)
                return say(fresh(ASK), 'love');
            if (sec && Math.random() < 0.45)
                return say(fresh(sec.s), sec.m);
            say(fresh(G), 'happy');
        }
        let nextMorph = NOW + 10000;
        let backAt = 0;
        function morph(n) {
            if (n === shape)
                return;
            shape = n;
            TG = SH[n];
            sq = 1;
            spawn('✦', 7);
            if (n === 'cloud')
                say(fresh(BACK), 'happy');
            else {
                say(fresh(TG.th), TG.mood);
                backAt = NOW + rnd(8500, 11500);
            }
            nextMorph = NOW + rnd(15000, 25000);
        }
        const shapeBtn = $('#shape');
        if (shapeBtn) {
            shapeBtn.onclick = (e) => {
                e.preventDefault();
                morph(pick(FORMS.filter((x) => x !== shape)));
            };
        }
        $$('[data-s]').forEach((b) => {
            b.onclick = (e) => {
                e.preventDefault();
                morph(b.dataset.s);
            };
        });
        const keepBtn = $('[data-hv=keep]');
        if (keepBtn)
            keepBtn.addEventListener('click', () => say(fresh(['excited|Wheee, off we go!', 'joy|Scrolling together!']), 'excited'));
        function touch() {
            loves++;
            say(fresh(LV), 'love');
            spawn('♥', 8);
            sq = 1;
            P.vy -= 2.5;
        }
        const onDown = (e) => {
            if (drag)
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
            };
            try {
                hitEl.setPointerCapture(e.pointerId);
            }
            catch {
            }
            hitEl.removeAttribute('data-cursor');
            T.x = P.x;
            T.y = P.y;
            nextPick = 0;
            e.preventDefault();
        };
        const onDragMove = (e) => {
            if (!drag || e.pointerId !== drag.id)
                return;
            if (!drag.moved) {
                if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5)
                    return;
                drag.moved = true;
                sq = 1;
                setMood('surprised', 1200);
                if (!drag.said) {
                    drag.said = true;
                    say(fresh(PICK), 'surprised');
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
            P.x = e.clientX + drag.ox;
            P.y = e.clientY + drag.oy;
            P.vx = cl(drag.vx, -16, 16);
            P.vy = cl(drag.vy, -16, 16);
            sq = Math.max(sq, Math.min(0.85, Math.hypot(drag.vx, drag.vy) / 30));
            look = { x: e.clientX, y: e.clientY, u: n + 500 };
        };
        const onUp = (e) => {
            if (!drag)
                return;
            if (e && e.pointerId !== drag.id)
                return;
            const d = drag;
            drag = null;
            lastDragEnd = performance.now();
            hitEl.setAttribute('data-cursor', 'drag');
            try {
                hitEl.releasePointerCapture(d.id);
            }
            catch {
            }
            if (!d.moved) {
                touch();
                return;
            }
            P.vx = cl(d.vx * 0.9, -22, 22);
            P.vy = cl(d.vy * 0.9, -22, 22);
            T.x = cl(P.x + P.vx * 8, 6, vw - 6);
            T.y = cl(P.y + P.vy * 8, 6, vh - 6);
            sq = 1.1;
            spawn('✦', 5);
            restUntil = NOW + rnd(5000, 8000);
            nextPick = restUntil + rnd(1500, 3500);
            say(fresh(DROP), 'happy');
        };
        hitEl.addEventListener('pointerdown', onDown);
        addEventListener('pointermove', onDragMove, { passive: true });
        addEventListener('pointerup', onUp);
        addEventListener('pointercancel', onUp);
        hitEl.onclick = () => {
            if (performance.now() - lastDragEnd < 400)
                return;
            touch();
        };
        hitEl.onpointerenter = () => {
            if (!drag && NOW > cool && !Q.length && NOW > tUntil) {
                cool = NOW + 6000;
                say(fresh(PET), 'shy');
            }
        };
        function hv(e) {
            const el = e.target.closest && e.target.closest('[data-hv]');
            if (!el || (el === hv.last && NOW < hv.t))
                return;
            hv.last = el;
            hv.t = NOW + 3500;
            const r = el.getBoundingClientRect();
            look = { x: r.left + r.width / 2, y: r.top + r.height / 2, u: NOW + 1800 };
            sq = Math.max(sq, 0.6);
            P.vy -= 2;
            if (Q.length) {
                setMood(pick(['excited', 'curious', 'surprised']), 1100);
                spawn('✦', 2);
                return;
            }
            say(fresh(HV[el.dataset.hv] || GH), 'excited');
        }
        hv.t = 0;
        root.addEventListener('pointerover', hv);
        root.addEventListener('focusin', hv);
        const onOutsideTap = (e) => {
            if (!tb.classList.contains('on'))
                return;
            if (e.target?.closest?.('#tb, #cw, .puff-hit'))
                return;
            Q = [];
            tUntil = 0;
            nextT = performance.now() + 1400;
            tb.classList.remove('on');
            dots.forEach((x) => x?.classList.remove('on'));
        };
        root.addEventListener('pointerdown', onOutsideTap, { passive: true });
        const act = () => {
            const was = asleep;
            lastAct = performance.now();
            if (was) {
                asleep = false;
                say(fresh(WAKE), 'surprised');
            }
        };
        const onAct = () => act();
        ['pointermove', 'keydown', 'touchstart'].forEach((e) => addEventListener(e, onAct, { passive: true }));
        let ly = scrollY;
        let lt = NOW;
        const onScroll = () => {
            act();
            const n = performance.now();
            const v = Math.abs(scrollY - ly) / Math.max(8, n - lt) * 1000;
            ly = scrollY;
            lt = n;
            if (v > 2600 && n > cool) {
                cool = n + 8000;
                if (!Q.length)
                    say(fresh(FAST), 'surprised');
            }
        };
        addEventListener('scroll', onScroll, { passive: true });
        const onVisibility = () => {
            if (!document.hidden)
                say(fresh(WELC), 'happy');
        };
        document.addEventListener('visibilitychange', onVisibility);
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
        let lm = '';
        let lt2 = -1;
        let lf = '';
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
            NOW = now;
            const dt = Math.min(50, now - last) / 16.7;
            last = now;
            const t = now / 1000;
            const f = 1 - Math.pow(0.88, dt);
            R = [];
            for (const e of tEls) {
                const r = e.getBoundingClientRect();
                if (r.width && r.bottom > -60 && r.top < vh + 60)
                    R.push({ l: r.left - 8, r: r.right + 8, t: r.top - 8, b: r.bottom + 8 });
            }
            const cs = secs.find((s) => {
                const r = s.e.getBoundingClientRect();
                return r.top < vh * 0.55 && r.bottom > vh * 0.45;
            });
            if (cs && cs !== sec) {
                sec = cs;
                if (now > 2500) {
                    if (Q.length || now < tUntil) {
                        pend = cs;
                        setMood(cs.m, 1500);
                        spawn(CH[cs.m] || '✿', 3);
                    }
                    else
                        say(fresh(cs.s), cs.m);
                }
            }
            if (NOW - lastAct > 20000 && !asleep) {
                asleep = true;
                setMood('sleep');
                nextT = NOW + 2500;
            }
            if (shape !== 'cloud' && now > backAt)
                morph('cloud');
            else if (shape === 'cloud' && now > nextMorph && !asleep && !Q.length)
                morph(pick(FORMS));
            if (now > tUntil && !Q.length && tb.classList.contains('on')) {
                tb.classList.remove('on');
                dots.forEach((x) => x.classList.remove('on'));
                if (!asleep)
                    setMood('calm');
            }
            if (now > nextT)
                Q.length ? line() : start();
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
            $('#body').setAttribute('fill', `rgb(${S.t.map(Math.round)})`);
            acg.setAttribute('fill', `rgb(${S.k.map(Math.round)})`);
            const E = ext();
            sc = lp(sc, scT, 0.04 * dt);
            sq *= Math.pow(0.92, dt);
            const psx = sc * (1 + sq * 0.18);
            const psy = sc * (1 - sq * 0.08);
            const spd = asleep ? 0.4 : 1;
            if (drag) {
                P.vx *= Math.pow(0.86, dt);
                P.vy *= Math.pow(0.86, dt);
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
                if (now > nextPick || !free(T.x, T.y, E, scT, 6) || Math.hypot(T.x - P.x, T.y - P.y) < 24) {
                    if (now > nextPick - 3000 || !free(T.x, T.y, E, scT, 6)) {
                        pickTarget();
                        nextPick = now + rnd(5000, 9000) / spd;
                    }
                }
                P.vx = (P.vx + (T.x - P.x) * 0.0011 * spd * dt) * Math.pow(0.955, dt);
                P.vy = (P.vy + (T.y - P.y) * 0.0011 * spd * dt) * Math.pow(0.955, dt);
                P.x += P.vx * dt;
                P.y += P.vy * dt;
            }
            if (!drag) {
                for (let it = 0; it < 3; it++) {
                    const bb = { l: P.x + E.a * psx - 6, r: P.x + E.b * psx + 6, t: P.y + E.c * psy - 6, b: P.y + E.d * psy + 6 };
                    for (const r of R) {
                        if (!hit(bb, r))
                            continue;
                        const ox = Math.min(bb.r, r.r) - Math.max(bb.l, r.l);
                        const oy = Math.min(bb.b, r.b) - Math.max(bb.t, r.t);
                        if (ox < oy) {
                            const d = (bb.l + bb.r) / 2 < (r.l + r.r) / 2 ? -1 : 1;
                            P.x += d * ox * 0.7;
                            P.vx = d * Math.abs(P.vx) * 0.5;
                        }
                        else {
                            const d = (bb.t + bb.b) / 2 < (r.t + r.b) / 2 ? -1 : 1;
                            P.y += d * oy * 0.7;
                            P.vy = d * Math.abs(P.vy) * 0.5;
                        }
                        bb.l = P.x + E.a * psx - 6;
                        bb.r = P.x + E.b * psx + 6;
                        bb.t = P.y + E.c * psy - 6;
                        bb.b = P.y + E.d * psy + 6;
                    }
                }
            }
            P.x = cl(P.x, -E.a * psx + 6, vw - E.b * psx - 6);
            P.y = cl(P.y, -E.c * psy + 6, vh - E.d * psy - 6);
            const bob = RM ? 0 : Math.sin(t * 1.6) * 5;
            const tiltV = drag ? drag.tilt : P.vx;
            const puffRot = cl(tiltV * 1.5, -10, 10) + cur.tilt;
            W.style.transform = `translate(${P.x - 140}px,${P.y - 102.5 + bob}px) rotate(${puffRot}deg) scale(${psx},${psy})`;
            for (const k in D)
                cur[k] += (tg[k] - cur[k]) * f;
            if (now > nextS) {
                sx = rnd(-0.7, 0.7);
                sy = rnd(-0.5, 0.5);
                nextS = now + rnd(1200, 3200);
            }
            let ax = cl(P.vx * 0.9 + sx, -1, 1);
            let ay = cl(P.vy * 0.9 + sy, -1, 1);
            if (now < look.u) {
                const dx = look.x - P.x;
                const dy = look.y - P.y;
                const d = Math.hypot(dx, dy) || 1;
                const m = Math.min(1, d / 200);
                ax = dx / d * m;
                ay = dy / d * m;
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
            const k = Math.max(0.08, 1 - Math.max(cur.lid, bk) * 0.92);
            const ar = Math.max(cur.arc, 0);
            const ho = cur.hr;
            const po = 1 - Math.max(ar, ho);
            [['e1', -22], ['e2', 22]].forEach(([id, x], i) => {
                const e = $('#' + id);
                e.setAttribute('transform', `translate(${x + lx * 2.6} ${-2 + ly2 * 2.2}) scale(1 ${k})`);
                e.style.opacity = po;
                $('#a' + (i + 1)).style.opacity = ar * (1 - ho);
                const h = $('#h' + (i + 1));
                h.setAttribute('transform', `translate(${x + lx * 2} ${-2 + ly2 * 2})`);
                h.style.opacity = ho;
            });
            [-1, 1].forEach((s, i) => $('#w' + (i + 1)).setAttribute('transform', `translate(${s * 22 + lx * 2} ${-19 - cur.by - (i ? cur.ba : 0)}) rotate(${cur.bt * -s})`));
            const o = cl(cur.mo, 0, 1);
            const cy = -cur.sm * 3 + o;
            const lm2 = 0.8 + o * 10;
            const w = cur.mw;
            att($('#mf'), { d: `M${-w} ${cy}Q0 ${-cy} ${w} ${cy}Q0 ${2 * lm2 - cy} ${-w} ${cy}Z`, fill: `rgba(214,69,107,${cl(o * 5, 0, 1)})` });
            $('#b1').style.opacity = $('#b2').style.opacity = cl(cur.bl, 0, 1);
            $('#fc').setAttribute('transform', `translate(${S.f[0] + px * 3} ${S.f[1] + py * 2.5}) scale(${S.f[2]})`);
            if (now > nextDot && !tb.classList.contains('on')) {
                nextDot = now + rnd(1400, 2600);
                if (!asleep || Math.random() < 0.5)
                    spawn(CH[mname] || '✿', 1);
            }
            if (mname !== lm) {
                lm = mname;
                $('#mm').textContent = mname;
            }
            if (thoughts !== lt2) {
                lt2 = thoughts;
                $('#tc').textContent = thoughts;
            }
            if (shape !== lf) {
                lf = shape;
                $('#fm').textContent = shape;
            }
            const bb = { l: P.x + E.a * sc, r: P.x + E.b * sc, t: P.y + E.c * sc, b: P.y + E.d * sc };
            const on = tb.classList.contains('on');
            const bw = tb.offsetWidth;
            const bh = tb.offsetHeight;
            if (now > nextPlace || drag) {
                nextPlace = now + (drag ? 120 : 500);
                if (on)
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
                tb.style.transform = `translate(${bx}px,${by}px)`;
                const bcx = bx + bw / 2;
                const bcy = by + bh / 2;
                const puffCenterX = P.x;
                const puffCenterY = P.y + (typeof bob !== "undefined" ? bob : 0);
                const toBoxX = bcx - puffCenterX;
                const toBoxY = bcy - puffCenterY;
                const angle = Math.atan2(toBoxY, toBoxX);
                const pRadiusX = Math.max(38, Math.min(85, (typeof hw !== "undefined" ? hw : 70) * 0.7));
                const pRadiusY = Math.max(28, Math.min(62, (typeof hh !== "undefined" ? hh : 50) * 0.7));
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
                    const t = fractions[i];
                    const dotX = puffEdgeX + (boxEdgeX - puffEdgeX) * t;
                    const dotY = puffEdgeY + (boxEdgeY - puffEdgeY) * t;
                    el.style.width = s + "px";
                    el.style.height = s + "px";
                    el.style.transform = `translate(${dotX - s / 2}px,${dotY - s / 2}px)`;
                    el.style.opacity = "1";
                });
            }
            else {
                dots.forEach((el) => {
                    el.style.opacity = "0";
                });
            }
            raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
        ST(() => say(fresh(SEC.hero), 'happy'), 900);
        return () => {
            alive = false;
            cancelAnimationFrame(raf);
            timers.forEach((id) => window.clearTimeout(id));
            timers.clear();
            CT(mt);
            removeEventListener('resize', onResize);
            removeEventListener('pointermove', onAct);
            removeEventListener('keydown', onAct);
            removeEventListener('touchstart', onAct);
            removeEventListener('pointermove', onDragMove);
            removeEventListener('pointerup', onUp);
            removeEventListener('pointercancel', onUp);
            hitEl.removeEventListener('pointerdown', onDown);
            removeEventListener('scroll', onScroll);
            document.removeEventListener('visibilitychange', onVisibility);
            root.removeEventListener('pointerover', hv);
            root.removeEventListener('focusin', hv);
            root.removeEventListener('pointerdown', onOutsideTap);
            pcs.forEach((el) => el.remove());
            acs.forEach((el) => el.remove());
            root.querySelectorAll('.pt').forEach((el) => el.remove());
        };
    }, []);
    return (<div className="puff-page puff-sky" ref={rootRef}>
      <div className="sky-doodles" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ top: '8%', left: '12%' }}>
          <path d="M12 2 L13.5 9 L21 12 L13.5 15 L12 22 L10.5 15 L3 12 L10.5 9Z" fill="none" stroke="white" strokeWidth="1.4"/>
        </svg>
        <svg width="16" height="16" viewBox="0 0 24 24" style={{ top: '18%', right: '18%' }}>
          <path d="M12 2 L13.5 9 L21 12 L13.5 15 L12 22 L10.5 15 L3 12 L10.5 9Z" fill="none" stroke="white" strokeWidth="1.4"/>
        </svg>
        <svg width="14" height="14" viewBox="0 0 24 24" style={{ top: '55%', left: '6%' }}>
          <path d="M12 2 L13.5 9 L21 12 L13.5 15 L12 22 L10.5 15 L3 12 L10.5 9Z" fill="none" stroke="white" strokeWidth="1.4"/>
        </svg>
        <svg width="18" height="18" viewBox="0 0 24 24" style={{ top: '72%', right: '10%' }}>
          <path d="M12 2 L13.5 9 L21 12 L13.5 15 L12 22 L10.5 15 L3 12 L10.5 9Z" fill="none" stroke="white" strokeWidth="1.4"/>
        </svg>
        <svg width="36" height="28" viewBox="0 0 40 32" style={{ top: '12%', right: '8%' }}>
          <ellipse cx="20" cy="16" rx="11" ry="11" fill="none" stroke="white" strokeWidth="1.5"/>
          <ellipse cx="20" cy="16" rx="18" ry="5" fill="none" stroke="white" strokeWidth="1.3" transform="rotate(-20 20 16)"/>
        </svg>
        <svg width="6" height="6" style={{ top: '25%', left: '22%' }}><circle cx="3" cy="3" r="2" fill="white"/></svg>
        <svg width="5" height="5" style={{ top: '40%', right: '25%' }}><circle cx="2.5" cy="2.5" r="1.8" fill="white"/></svg>
        <svg width="4" height="4" style={{ top: '65%', left: '15%' }}><circle cx="2" cy="2" r="1.5" fill="white"/></svg>
        <svg width="5" height="5" style={{ top: '80%', right: '30%' }}><circle cx="2.5" cy="2.5" r="1.8" fill="white"/></svg>
        <svg width="180" height="120" viewBox="0 0 180 120" style={{ top: '30%', left: '5%', opacity: 0.5 }}>
          <path d="M10 80 Q40 20 70 60 T130 40 T170 90" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="page">
        <div className="topbar">
          <a href="/" className="back">← back home</a>
          <span className="tag">meet the mascot ✦</span>
        </div>

        <section className="hero" data-sec="hero" data-mood="happy">
          <div className="hero-grid">
            <div>
              <span className="badge">page mascot · plain js</span>
              <h1>Puff</h1>
              <p>A little cloud who drifts around the page on her own, keeps out of the way of your words, and tells you what she thinks about every part you read.</p>
              <div className="actions">
                <a href="#space" className="sky-btn filled" data-hv="keep">keep reading ↓</a>
                <button type="button" id="shape" className="sky-btn" data-hv="shape">shapeshift ✦</button>
              </div>
            </div>

            <div className="puff-side">
              <div className="hi">hi there!</div>
              <div className="puff-frame">
                <svg width="250" height="200" viewBox="0 0 250 200" aria-label="Puff the cloud">
                  <ellipse cx="125" cy="145" rx="90" ry="38" fill="#E8B89A" opacity=".25"/>
                  <g fill="#F8F6F3" stroke="#2A3038" strokeWidth="2.4" strokeLinejoin="round">
                    <path d="M75 90
                         C52 90 40 112 52 132
                         C38 140 46 160 68 158
                         C74 174 105 178 125 164
                         C148 182 185 172 190 150
                         C214 154 228 136 220 118
                         C234 100 220 78 198 82
                         C194 60 158 55 138 72
                         C118 54 85 62 75 90Z"/>
                  </g>
                  <circle cx="108" cy="118" r="3.8" fill="#2A3038"/>
                  <circle cx="140" cy="117" r="3.8" fill="#2A3038"/>
                  <circle cx="106.5" cy="116.5" r="1.1" fill="#F8F6F3"/>
                  <circle cx="138.5" cy="115.5" r="1.1" fill="#F8F6F3"/>
                  <ellipse cx="94" cy="130" rx="8" ry="5" fill="#F0C4A8" opacity=".9"/>
                  <ellipse cx="154" cy="129" rx="8" ry="5" fill="#F0C4A8" opacity=".9"/>
                  <path d="M114 134 Q125 144 136 133" fill="none" stroke="#2A3038" strokeWidth="2.4" strokeLinecap="round"/>
                  <path d="M122 88 C122 83 128 83 128 88 C128 83 134 83 134 88 C134 96 128 101 128 101 C128 101 122 96 122 88Z" fill="#F0C4A8" stroke="#2A3038" strokeWidth="1.3" transform="scale(0.5) translate(110,50)"/>
                </svg>
              </div>

              <div className="stats">
                <div className="stat">
                  <span>mood</span>
                  <strong id="mm" style={{ color: '#6B8FA3' }}>calm</strong>
                </div>
                <div className="stat">
                  <span>thoughts</span>
                  <strong id="tc" style={{ color: '#D97B6C' }}>0</strong>
                </div>
                <div className="stat">
                  <span>form</span>
                  <strong id="fm" style={{ color: '#9B7FA0' }}>cloud</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>✦ calm</span><span>✦ curious</span><span>✦ cloudy</span><span>✦ kind</span>
            <span>✦ shapeshifting</span><span>✦ soft</span><span>✦ a little dizzy</span>
            <span>✦ daydreamy</span><span>✦ floaty</span><span>✦ polite</span>
            <span>✦ calm</span><span>✦ curious</span><span>✦ cloudy</span><span>✦ kind</span>
            <span>✦ shapeshifting</span><span>✦ soft</span><span>✦ a little dizzy</span>
            <span>✦ daydreamy</span><span>✦ floaty</span><span>✦ polite</span>
          </div>
        </div>

        <section id="space" className="block" data-sec="how" data-mood="curious">
          <div className="split">
            <div>
              <span className="block-label">01 · space</span>
              <h2>She floats where <em>there’s room</em></h2>
              <p>Puff looks at where the text is, finds empty sky, and drifts there. If a paragraph scrolls toward her, she shuffles politely out of the way.</p>
            </div>
            <div className="card">
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div className="illu-lines" style={{ flex: 1 }}>
                  <div className="illu-line" style={{ width: '100%' }}/>
                  <div className="illu-line" style={{ width: '82%' }}/>
                  <div className="illu-line" style={{ width: '94%' }}/>
                  <div className="illu-line" style={{ width: '68%' }}/>
                  <div className="illu-line" style={{ width: '88%' }}/>
                </div>
                <svg width="84" height="64" viewBox="0 0 84 64">
                  <g fill="#F8F6F3" stroke="#2A3038" strokeWidth="1.8">
                    <ellipse cx="42" cy="40" rx="28" ry="17"/>
                    <circle cx="28" cy="32" r="12"/>
                    <circle cx="54" cy="28" r="14"/>
                  </g>
                  <circle cx="36" cy="36" r="2" fill="#2A3038"/>
                  <circle cx="48" cy="35" r="2" fill="#2A3038"/>
                  <path d="M38 42 Q42 46 46 42" fill="none" stroke="#2A3038" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="block" data-sec="think" data-mood="thinking">
          <div className="split">
            <div className="thoughts">
              <div className="bubble">Oh, a long paragraph. I love those.</div>
              <div className="bubble">I’ll stay over here, out of your way.</div>
              <div className="bubble">One more thought, then I’m done.</div>
            </div>
            <div>
              <span className="block-label">02 · voice</span>
              <h2>Thoughts, <em>thoughts,</em> thoughts</h2>
              <p>Long thoughts arrive as a little series, and she finishes every one. She won’t repeat herself until she has said everything she has. No voice, just her face and a bubble.</p>
            </div>
          </div>
        </section>

        <section id="forms" className="block" data-sec="shape" data-mood="excited">
          <div className="forms-title">
            <span className="block-label">03 · forms</span>
            <h2>Sometimes she turns into <em>something else</em></h2>
            <p style={{ marginTop: 8 }}>Out of nowhere her puffs rearrange into a creature. Or ask for one yourself.</p>
          </div>

          <div className="creatures">
            <div className="creature" data-s="cat" data-hv="cat" role="button" tabIndex={0}>
              <PuffShapePreview form="cat"/>
              <span className="name">Cat</span>
            </div>

            <div className="creature" data-s="dragon" data-hv="dragon" role="button" tabIndex={0}>
              <span className="now-badge">now</span>
              <PuffShapePreview form="dragon"/>
              <span className="name">Dragon</span>
            </div>

            <div className="creature" data-s="bunny" data-hv="bunny" role="button" tabIndex={0}>
              <PuffShapePreview form="bunny"/>
              <span className="name">Bunny</span>
            </div>

            <div className="creature" data-s="whale" data-hv="whale" role="button" tabIndex={0}>
              <PuffShapePreview form="whale"/>
              <span className="name">Whale</span>
            </div>

            <div className="creature" data-s="heart" data-hv="heart" role="button" tabIndex={0}>
              <PuffShapePreview form="heart"/>
              <span className="name">Heart</span>
            </div>
          </div>
        </section>

        <section className="craft" data-sec="love" data-mood="love">
          <div>
            <span className="block-label">04 · craft</span>
            <h2>Made with a <em style={{ color: '#D97B6C' }}>little love</em></h2>
            <p style={{ marginTop: 10, fontSize: 15.5, fontWeight: 600, maxWidth: 380, color: 'var(--p-ink-soft)' }}>
              Sixteen soft circles, one goo filter and plain JavaScript. No library, no audio, no 3D engine. If you like her, touch her. She keeps count.
            </p>
            <div className="chips">
              <span className="sky-chip">16 circles</span>
              <span className="sky-chip">1 goo filter</span>
              <span className="sky-chip">0 libraries</span>
            </div>
          </div>
          <svg width="170" height="170" viewBox="0 0 170 170" style={{ transform: 'rotate(3deg)' }}>
            <g fill="#F8F6F3" stroke="#2A3038" strokeWidth="1.8">
              <circle cx="24" cy="24" r="16"/><circle cx="64" cy="22" r="17"/><circle cx="104" cy="26" r="15"/><circle cx="144" cy="23" r="16"/>
              <circle cx="22" cy="64" r="17"/><circle cx="66" cy="66" r="16"/><circle cx="102" cy="62" r="18"/><circle cx="142" cy="65" r="15"/>
              <circle cx="26" cy="104" r="15"/><circle cx="62" cy="106" r="17"/><circle cx="106" cy="102" r="16"/><circle cx="140" cy="105" r="17"/>
              <circle cx="23" cy="144" r="16"/><circle cx="65" cy="142" r="15"/><circle cx="103" cy="146" r="17"/><circle cx="143" cy="143" r="16"/>
            </g>
          </svg>
        </section>

        <footer className="sky-footer" data-sec="foot" data-mood="sleepy">
          <h2>Thanks for staying until the end. ♥</h2>
          <div className="dizzy">Slow down, I’m getting dizzy!</div>
        </footer>
      </div>

      <div id="cw" aria-hidden="true">
        <svg id="cl" viewBox="-140 -102 280 205">
          <defs>
            <filter id="goo" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6"/>
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/>
            </filter>
            <filter id="rim" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6"/>
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g"/>
              <feMorphology in="g" operator="dilate" radius="1.8" result="d"/>
              <feFlood floodColor="#0f0e0d"/>
              <feComposite in2="d" operator="in"/>
            </filter>
            <g id="pf"/>
          </defs>
          <use href="#pf" filter="url(#rim)"/>
          <use href="#pf" id="body" fill="#fff" filter="url(#goo)"/>
          <g id="ac" fill="#d6a8a0"/>
          <g id="fc">
            <ellipse id="b1" cx="-37" cy="12" rx="9" ry="5.5" fill="#e2a79c"/>
            <ellipse id="b2" cx="37" cy="12" rx="9" ry="5.5" fill="#e2a79c"/>
            <g id="e1"><ellipse rx="6.5" ry="8" fill="#151413"/><circle cx="-2" cy="-3" r="2.6" fill="#fff"/><circle cx="2.6" cy="3" r="1.2" fill="#fff"/></g>
            <g id="e2"><ellipse rx="6.5" ry="8" fill="#151413"/><circle cx="-2" cy="-3" r="2.6" fill="#fff"/><circle cx="2.6" cy="3" r="1.2" fill="#fff"/></g>
            <g fill="none" stroke="#151413" strokeWidth="2.8" strokeLinecap="round">
              <path id="a1" d="M-30 0Q-22 -10 -14 0"/>
              <path id="a2" d="M14 0Q22 -10 30 0"/>
            </g>
            <path id="h1" fill="#d6453d" d="M0 7C-12 -1-10 -9-4 -9C-1 -9 0 -6 0 -5C0 -6 1 -9 4 -9C10 -9 12 -1 0 7Z"/>
            <path id="h2" fill="#d6453d" d="M0 7C-12 -1-10 -9-4 -9C-1 -9 0 -6 0 -5C0 -6 1 -9 4 -9C10 -9 12 -1 0 7Z"/>
            <g fill="none" stroke="#151413" strokeWidth="2.4" strokeLinecap="round">
              <path id="w1" d="M-7 0Q0 -3 7 0"/>
              <path id="w2" d="M-7 0Q0 -3 7 0"/>
            </g>
            <g transform="translate(0 14)"><path id="mf" stroke="#151413" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/></g>
          </g>
        </svg>
        <div className="puff-hit" id="ph" data-cursor="drag"/>
      </div>

      <div id="tb" aria-live="polite"/>
      <i className="dt" id="d1"/>
      <i className="dt" id="d2"/>
      <i className="dt" id="d3"/>
    </div>);
}
