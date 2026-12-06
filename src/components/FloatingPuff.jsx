'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
const SEEN = new Set();
const POS_KEY = 'puff:placement:v1';
const INTRO_KEY = 'puff:introduced:v1';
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
                th: ['Meow? I said what I said.', 'A cat.~I have range.', 'Smug? Me?~Obviously.'],
            },
            dragon: {
                c: [[0, 0, 48], [0, 36, 40], [-32, -6, 24], [32, -6, 24], [-70, -14, 26], [-92, -30, 16], [70, -14, 26], [92, -30, 16], [60, 50, 20], [84, 60, 15], [102, 52, 10], [-30, 66, 18], [30, 66, 18], [0, 14, 22], [0, -44, 22], [-48, 30, 24]],
                a: [[-30, -56, 8], [30, -56, 8], [0, -60, 6], [106, 52, 6]],
                f: [0, 0, 0.9],
                t: [255, 255, 255],
                k: [201, 169, 110],
                mood: 'excited',
                th: ['Tiny dragon.~Big opinions.', 'I breathe sparkles.~Fire is so much admin.', 'Fear me.~Or bring snacks.'],
            },
            bunny: {
                c: [[-24, -86, 14], [-26, -64, 16], [-26, -44, 18], [24, -86, 14], [26, -64, 16], [26, -44, 18], [0, -14, 42], [-26, -4, 24], [26, -4, 24], [0, 44, 44], [-32, 52, 28], [32, 52, 28], [-22, 68, 15], [22, 68, 15], [62, 56, 16], [0, 16, 32]],
                a: [[-26, -66, 8], [26, -66, 8], Z, Z],
                f: [0, -10, 0.85],
                t: [255, 255, 255],
                k: [222, 165, 170],
                mood: 'happy',
                th: ['Bunny mode.~Ears: immaculate.', 'Boing. That’s the whole review.', 'Carrots?~I was promised clouds.'],
            },
            whale: {
                c: [[-10, 10, 50], [-50, 10, 40], [30, 6, 44], [60, 0, 34], [82, -10, 22], [98, -28, 18], [108, -46, 14], [120, -56, 15], [20, 40, 16], [0, 34, 38], [-30, 34, 34], [-70, 14, 30], [-18, -20, 34], [-52, -12, 26], [40, -20, 30], [-84, 28, 18]],
                a: [[-52, -72, 6], [-44, -86, 5], [-62, -90, 4], [-52, -58, 5]],
                f: [-48, 4, 0.8],
                t: [255, 255, 255],
                k: [150, 176, 205],
                mood: 'joy',
                th: ['Whale hello there!', 'Sky ocean.~I called dibs.', 'Tiny whale.~Massive entrance.'],
            },
            heart: {
                c: [[-38, -22, 40], [38, -22, 40], [0, 10, 50], [-34, 10, 40], [34, 10, 40], [-22, 36, 34], [22, 36, 34], [0, 56, 26], [0, -12, 36], [-60, -8, 26], [60, -8, 26], [0, 72, 14], [-48, -42, 22], [48, -42, 22], [-48, 20, 28], [48, 20, 28]],
                a: [Z, Z, Z, Z],
                f: [0, 2, 0.9],
                t: [255, 255, 255],
                k: [255, 255, 255],
                mood: 'love',
                th: ['A heart.~Subtle. I love it.', 'Heart cloud.~Very on brand.', 'Okay, that’s actually sweet.'],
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
        const G = `happy|Cloud report: still fluffy.
happy|I’m floating. Hold the applause.
happy|This is my good side.~They’re all good sides.
joy|Tiny spin. Huge main-character energy.
curious|That word looks important.~I won’t interrupt.
curious|I wonder where that link goes.
thinking|I had a thought.~It drifted away.
thinking|My head is mostly decorative.
shy|Oh, hi. I was practicing that.
shy|You saw nothing.~Except this excellent face.
surprised|A new section! I’m emotionally prepared.
surprised|The page moved.~I remained adorable.
excited|Ooh, a detail! My favourite genre.
love|Thanks for sharing your sky with me.
happy|I’m here for moral support and mild gossip.
curious|Do you read every page this carefully?
joy|Wheee! That was a very small wheee.
thinking|Cloud thought of the day: hmm.
happy|I’m not lost.~Taking the scenic route.
shy|Was that a smile? I’ll take it.
curious|I saw that click.~Very decisive.
love|I saved you a little patch of quiet.
happy|I can multitask.~Float and mind my business.
thinking|I made a to-do list.~The wind has it now.
curious|What’s your favourite corner so far?
joy|Plot twist: still a cloud.
happy|This page has excellent taste in clouds.
shy|I had a witty reply.~You made me forget it.
love|Janvi built the place.~I provide atmosphere.
curious|Need a hint? I have, like, three.
excited|I can be a cat.~I contain multitudes.
happy|No rush. I’m on cloud time.
thinking|I’m 90% fluff.~The rest is opinions.
happy|Sunshine on my puffs. Life is good.
happy|Floating is my favourite hobby.~Second favourite is also floating.
happy|Everything is better from up here.
joy|I found a perfect spot once.~Then I moved.
love|If I were a sunset, I’d be pink for you.
happy|If you see a rainbow, that’s me showing off.
joy|I did a tiny spin.~You missed it. It was excellent.
love|I like you.~That’s the whole thought.
love|You’re doing great, you know that?
love|You stayed.~That’s all I wanted.
thinking|A cloud has no corners.~That’s the secret.
happy|Slow scrolling is a love language.
shy|I had a clever line ready.~Then you showed up.
love|I’m not saying you’re my favourite visitor…~But you are currently winning.
love|Fine, I like you too.~Don’t tell the other clouds.`.split('\n');
        const SEC = {
            home: [
                'Hi, I’m Puff.~Janvi lets me float here. ☁️',
                'Projects have their own story pages.~Go on, peek.',
                'The stack reacts when you hover a skill.~Show-offy, in a good way.',
                'Scroll slowly.~The words brighten as they arrive.',
                'There’s a tiny interactive tree in Components.~It likes company.',
                'Quick Note makes doodles for Janvi.~Pick the colours. Be bold.',
                'I’m your little friend around here.~Very unofficial.',
                'Take your time.~I have nowhere to be.',
            ],
            about: [
                'The invisible work.~Schemas, access rules, sturdy systems.',
                'She fixes the tricky bits.~I specialize in floating.',
                'That résumé has receipts.~I brought no paperwork.',
                'She contributes to open source.~I contribute to the forecast.',
                'The details matter here.~Janvi is particular. Compliment.',
                'Curious builder.~Professional cloud enthusiast. That’s me.',
                'Short version?~She makes useful things feel thoughtful.',
            ],
            work: [
                'SwachDrishti routes cleanup reports to crews.~Civic good, with a map.',
                'CivicConnect makes reporting easier.~I report excellent cloud cover.',
                'TWEET keeps the conversation anonymous.~I’m anonymous-ish.',
                'Travel Explorer brings live weather along.~Finally, my expertise.',
                'One-Time Secret disappears after a peek.~Relatable.',
                'Every project solves a different little problem.~Pick a story.',
                'You paused here.~Excellent taste. Probably.',
                'Open a project for the build notes.~I’ll wait right here.',
            ],
            skills: [
                'Python, Django, React, PostgreSQL.~A capable little toolkit.',
                'Hover or click a skill.~The pointer follows along. Neat, right?',
                'Tools are grouped by what they do.~No mystery-meat stack.',
                'Java and data structures.~My structure is mostly circles.',
                'She picks tools with a reason.~I pick clouds by vibe.',
                'Go on, explore the stack.~I can keep up. Mostly.',
            ],
            experience: [
                'Real APIs, payments, logistics.~The serious stuff.',
                'She fixed production bugs.~I once fixed my own frown.',
                'Open-source PRs, reviews, teamwork.~Good work travels.',
                'She keeps shipping.~I keep drifting. Balanced.',
                'The details are down there.~Yes, I read ahead.',
            ],
            offclock: [
                'Off the clock: books, music, anime, kho-kho.~Good range.',
                'Kho-kho medalist.~I’d compete, but I have no knees.',
                'She likes a good story.~I like a good breeze.',
                'Guitar, headphones, printed matter.~A considered vibe.',
                'A whole life outside the editor.~I respect the tab switch.',
                'One more episode?~I’m not judging. I’m also watching.',
            ],
            contact: [
                'Want to say hi?~This is the right place.',
                'Email, GitHub, LinkedIn.~Choose your portal.',
                'A kind note goes a long way.~I have data. (Vibes.)',
                'The copy button is the shy option.~No pressure.',
                'I’ll be your tiny email wing-cloud.',
            ],
            foot: [
                'You made it to the bottom.~Strong scrolling.',
                'That’s the page.~The sky continues.',
                'Thanks for hanging out with me.~I’m keeping this spot.',
                'Bye for now!~Try not to miss me too much.',
            ],
        };
        SEC.projects = SEC.work;
        const SECMOOD = { home: 'happy', about: 'curious', work: 'excited', projects: 'excited', skills: 'thinking', experience: 'curious', offclock: 'calm', contact: 'love', foot: 'sleepy' };
        const ROUTE = {
            '/': {
                mood: 'happy',
                hi: ['happy|Back at the homepage?~Your little cloud-friend approves.'],
                pool: [
                    'curious|Project cards open full stories.~Much more than a screenshot.',
                    'happy|Hover a skill and the pointer follows.~Show-offy. I approve.',
                    'love|Scroll gently.~The words brighten as they arrive.',
                    'joy|There’s a tiny tree that follows your cursor.~It lives in Components.',
                    'curious|Quick Note makes doodles for Janvi.~Pick the colours. Be bold.',
                ],
            },
            '/projects': {
                mood: 'excited',
                hi: ['excited|Project time!~Each card has its own story page.'],
                pool: [
                    'curious|Search by project name or tech.~Tiny librarian, at your service.',
                    'happy|Live and source links sit beside each project.~Choose your portal.',
                    'thinking|Open a card for the why and how.~The good bits are inside.',
                    'love|Pick a project.~I won’t play favourites out loud.',
                ],
            },
            '/projects/:detail': {
                mood: 'curious',
                hi: ['curious|You opened the project story!~Let’s see what’s under the hood.'],
                pool: [
                    'happy|Live preview and source links are right here.~Go explore.',
                    'thinking|The build notes explain the choices behind the pixels.',
                    'curious|Want another?~The all-projects link knows the way back.',
                ],
            },
            '/components': {
                mood: 'happy',
                hi: ['happy|Welcome to the tiny lab.~Full guides included. Fancy, right?'],
                pool: [
                    'curious|Search the component shelf.~I’ll help you snoop.',
                    'joy|The Forest Tree sways with your cursor.~Give it a little wave.',
                    'love|Quick Note has doodles, paper colours, and custom ink.~Make a tiny masterpiece.',
                    'thinking|Guides include the complete code.~No scavenger hunt.',
                ],
            },
            '/components/forest-tree': {
                mood: 'happy',
                hi: ['joy|You found the Forest Tree!~Move nearby. The leaves get curious.'],
                pool: ['happy|The guide has the full code and setup.~Every leafy detail.'],
            },
            '/components/quick-note': {
                mood: 'love',
                hi: ['love|A postcard for Janvi!~Pick your paper, ink, and doodle.'],
                pool: ['curious|Custom colours for paper and ink.~Yes, both. Go wild.'],
            },
        };
        const SLP = ['sleepy|I’m off to cloud-nap.~Wake me if you need a friend.'];
        const GH = ['curious|Ooh, a button.~I am resisting the urge.', 'happy|That looks promising.~You first.', 'excited|A tiny adventure?~Press away.', 'shy|I’m peeking. Very professionally.', 'curious|Where does this one go?', 'happy|Excellent click form. 10/10.'];
        const HV = {
            shape: ['excited|New shape, new me.~Same excellent face.', 'curious|Pick a form for me.~I’ll commit to the bit.', 'joy|Cat mode? Say less.'],
            keep: ['curious|More page below.~I checked. Very thorough.', 'happy|I’ll drift along.~Try to keep up.', 'shy|Down we go. Cute of us.'],
            cat: ['joy|Meow? I said what I said.', 'curious|A cat.~I have range.'],
            dragon: ['excited|Tiny dragon, big opinions.', 'curious|I promise not to toast the navbar.'],
            bunny: ['happy|Bunny ears? Excellent choice.', 'joy|Boing. That’s the whole review.'],
            whale: ['joy|A whale!~Sky ocean, here I come.', 'curious|Do I need a tiny snorkel?'],
            heart: ['love|A heart.~Subtle. I love it.', 'shy|Okay, that’s actually sweet.'],
            work: ['excited|Project spotted.~I have questions.', 'curious|Which build are we admiring?', 'happy|I won’t pick a favourite.~Unless you ask.', 'love|Good eye.~That one has a story.'],
            email: ['love|A message for Janvi?~I’ll hype you up.', 'shy|I’ll look away while you write.~Mostly.', 'curious|A nice email starts with hello.~Groundbreaking, I know.'],
            puff: ['love|Yes, this is my page.~I have excellent branding.', 'excited|You found my little corner!', 'happy|Welcome to my cloud-shaped office.'],
            project: ['curious|This one? Excellent browsing instincts.', 'happy|Want the story behind this build?', 'thinking|Code, choices, tiny details.~The good stuff.', 'love|You paused here.~I noticed. I’m observant.'],
            skill: ['curious|A skill!~She actually uses this one.', 'happy|The pointer follows your pick.~I’m a little jealous.', 'thinking|Tools with a purpose.~Very grown-up.', 'joy|Click another.~I can keep up. Probably.'],
            about: ['love|A little Janvi lore.~The good kind.', 'curious|There’s a person behind all these pixels.', 'happy|Thoughtful work, thoughtful human.~Seems fair.'],
            social: ['happy|A little bridge to the outside world.', 'curious|Choose a link.~I won’t eavesdrop.', 'love|Say hello from me.~Actually, say hello from you.'],
            form: ['shy|I’ll give you writing space.~Mostly.', 'curious|Take your time.~Good notes aren’t rushed.', 'happy|I’m looking respectfully at the clouds.'],
            copy: ['joy|Copied!~Now it has places to be.', 'curious|One click, yours.~Tiny magic.', 'happy|The clipboard did its little job.'],
        };
        const HOVER_COPY = {
            home: ['happy|Your fluffy friend checking in.~Where to first?', 'curious|What caught your eye?', 'shy|I’m here for company.~And mild gossip.'],
            about: ['curious|Janvi lore, freshly uncovered.', 'love|A person behind the pixels.~Plot twist.', 'happy|This bit has good details.'],
            projects: ['excited|A project!~Open the story.', 'curious|Every build has a little why.', 'happy|Live link or source?~Decisions, decisions.'],
            skills: ['thinking|A useful tool in the toolkit.', 'curious|That one caught your eye.', 'happy|The stack is having a moment.'],
            experience: ['curious|Proof of work.~With receipts.', 'love|Good things grow one merge at a time.', 'happy|Quietly cheering over here.'],
            offclock: ['happy|Life outside the code.~We love range.', 'curious|Any shared hobbies?~I float.'],
            contact: ['shy|A possible hello?~No pressure.', 'love|This could be a nice conversation.', 'happy|Tiny email wing-cloud, reporting in.'],
            components: ['curious|A tiny interactive thing.~My favourite kind.', 'joy|The tree likes cursor visits.~So do I.', 'happy|Full code in the guide.~Very generous.'],
            foot: ['sleepy|Bottom of the page.~Top of the sky.', 'love|Thanks for hanging out.', 'happy|Come back whenever.~I live here.'],
        };
        const PICK = ['surprised|Oh! I’m being carried.', 'joy|Wheee! Field trip!', 'happy|Careful, I’m mostly fluff.', 'curious|Where are we going?', 'shy|A little warning next time?~I had a nap planned.', 'excited|Cloud taxi! Finally.'];
        const DROP = ['happy|Nice spot.~I’ll allow it.', 'joy|Parked. Very graceful.', 'curious|New coordinates.~Fancy.', 'love|You put me somewhere nice.~Thanks.', 'shy|Gentle landing. I noticed.', 'excited|My own little corner!', 'thinking|A cloud with an address.~Classy.'];
        const DROP_EDGE = ['surprised|The edge!~Excellent view.', 'happy|Corner office. Cloud edition.', 'curious|Am I hiding?~You can still see me.', 'joy|Best seat in the sky.'];
        const DROP_TEXT = ['curious|On the words?~I’ll tiptoe.', 'shy|I’ll scoot over.~Reading comes first.', 'happy|Sorry, I got carried away.~Literally.'];
        const CURSOR = ['curious|Following the cursor.~Casually.', 'happy|You go, I float.', 'shy|I’m nearby.~Not clingy. Cloudy.', 'curious|What are we looking at?', 'love|Focused visitor.~I’ll keep you company.', 'thinking|Cursor and cloud.~A classic duo.'];
        const DRAGFAST = ['surprised|Wheee!~Tiny cloud, huge speed.', 'excited|I’m a comet now!', 'joy|Fast!~Okay, gently fast.', 'surprised|My fluff is buffering.'];
        const LV = ['love|You booped me.~I shall remember.', 'shy|Again?~You’re making this a thing.', 'love|Two touches. That’s basically a proposal.', 'joy|Boop received.~Boop appreciated.', 'happy|My puffs are blushing.', 'curious|Was that a hello?~I accept.', 'love|You have excellent boop technique.', 'shy|Stop it.~Don’t stop it.', 'love|I like you.~That’s the whole thought.', 'love|Fine, I like you too.~Don’t tell the other clouds.'];
        const PET = ['shy|Oh! Hello, you.', 'curious|Come to say hi?', 'happy|A visitor! I was just floating.', 'shy|Not blushing.~It’s the lighting.'];
        const BACK = ['happy|Cloud mode.~Classic me.', 'joy|Poof! Back to my usual self.', 'curious|Did you like my little costume?', 'happy|Same cloud, fewer accessories.'];
        const FAST = ['surprised|The page is zooming!', 'happy|Whoa, speedy scroll.', 'curious|Easy there, navigator.', 'excited|Wheee! I’m keeping up.'];
        const WELC = ['happy|Back again.~I kept your spot.', 'love|Oh, you came back!', 'curious|Welcome back.~Anything new?'];
        const WAKE = ['surprised|Oh! I was just resting my eyes.', 'happy|You’re back.~I’m awake-ish.', 'joy|Hello again!'];
        const ASK = ['curious|Double-tap me.~I might do a trick.', 'shy|Psst. I have a secret.~Tap twice.', 'excited|Want a tiny surprise?~Double-tap me.'];
        const used = SEEN;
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
        let sectionSayAt = 0;
        const tEls = [
            ...document.querySelectorAll('main h1,main h2,main h3,main p,.pj-card,.puff-teaser,footer p,.display-hero,.display-xl,.display-lg,.display-md,.statement'),
        ].filter((el) => el !== W && el !== tb && !root.contains(el));
        let vw = innerWidth;
        let vh = innerHeight;
        const routeKey = pathname.replace(/\/+$/, '') || '/';
        const route = ROUTE[routeKey] || (routeKey.startsWith('/projects/') ? ROUTE['/projects/:detail'] : null);
        let firstVisit = false;
        try {
            firstVisit = localStorage.getItem(INTRO_KEY) !== 'true';
        }
        catch {
            // Keep Puff usable when browser storage is unavailable.
        }
        const stageEl = document.querySelector('[data-puff-stage]');
        const ZONE_PAD = 30;
        const stageDefault = () => {
            if (stageEl) {
                const r = stageEl.getBoundingClientRect();
                if (r.width > 80 && r.height > 80 && r.bottom > 60 && r.top < vh - 60) {
                    return {
                        l: Math.max(8, r.left - ZONE_PAD),
                        r: Math.min(vw - 8, r.right + ZONE_PAD),
                        t: Math.max(8, r.top - ZONE_PAD),
                        b: Math.min(vh - 8, r.bottom + ZONE_PAD),
                    };
                }
            }
            return null;
        };
        const initialStage = stageDefault();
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
        const onResize = () => {
            vw = innerWidth;
            vh = innerHeight;
            scT = base();
            ZN = zone();
            if (tb.classList.contains('on'))
                measureBubble();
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
        const P = initialStage
            ? {
                x: (initialStage.l + initialStage.r) / 2,
                y: (initialStage.t + initialStage.b) / 2,
                vx: 0,
                vy: 0,
            }
            : {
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
                    if (insideViewport(x, y, E, s, 16) && Math.hypot(x - P.x, y - P.y) > 110)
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
        const secs = [...document.querySelectorAll('[data-chapter], footer, section[id]')]
            .filter((e, i, arr) => arr.indexOf(e) === i && (SEC[e.id] || e.tagName === 'FOOTER'))
            .map((e) => {
            const k = SEC[e.id] ? e.id : 'foot';
            return { e, k, m: SECMOOD[k] || 'calm', s: SEC[k] };
        });
        let drag = null;
        let restUntil = saved ? NOW + rnd(5000, 8500) : 0;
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
            const dur = 1500 + t.length * 45;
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
            tUntil = NOW + dur + (Q.length ? 500 : 0);
            nextT = NOW + dur + (Q.length ? 0 : rnd(6500, 10500));
            nextPlace = 0;
            spawn(CH[m] || '✿', 1);
        }
        function say(raw, def) {
            Q = parse(raw, def || 'happy');
            thoughts++;
            line();
        }
        function start() {
            if (drag || hasSel()) {
                nextT = NOW + 1400;
                return;
            }
            if (asleep || NOW - lastAct > 20000) {
                nextT = NOW + 18000;
                return;
            }
            if (pend) {
                const p = pend;
                pend = null;
                return say(fresh(p.s), p.m);
            }
            if (Math.random() < 0.12)
                return say(fresh(ASK), 'love');
            if (sec && Math.random() < 0.45)
                return say(fresh(sec.s), sec.m);
            if (route && Math.random() < 0.62)
                return say(fresh(route.pool), route.mood);
            say(fresh(G), 'happy');
        }
        let nextMorph = NOW + 8000;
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
        const shapeBtn = document.querySelector('#shape');
        if (shapeBtn)
            shapeBtn.onclick = () => morph(pick(FORMS.filter((x) => x !== shape)));
        document.querySelectorAll('.chip').forEach((b) => {
            b.onclick = () => morph(b.dataset.s);
        });
        function touch() {
            const n = performance.now();
            sq = 1;
            if (n - tapAt < 430) {
                tapAt = 0;
                morph(pick(FORMS.filter((form) => form !== shape)));
                spawn('✦', 7);
                P.vy -= 1.5;
                return;
            }
            tapAt = n;
            loves++;
            say(fresh(LV), 'love');
            spawn('♥', 8);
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
                x: P.x,
                y: P.y,
            };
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
            drag.x = e.clientX + drag.ox;
            drag.y = e.clientY + drag.oy;
            P.vx = cl(drag.vx, -16, 16);
            P.vy = cl(drag.vy, -16, 16);
            sq = Math.max(sq, Math.min(0.85, Math.hypot(drag.vx, drag.vy) / 30));
            look = { x: e.clientX, y: e.clientY, u: n + 500 };
        };
        const endDrag = (e) => {
            if (!drag)
                return;
            if (e && e.pointerId !== drag.id)
                return;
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
            if (overText && Math.random() < 0.55)
                say(fresh(DROP_TEXT), 'shy');
            else if (edge < 96 && Math.random() < 0.6)
                say(fresh(DROP_EDGE), 'happy');
            else if (Math.random() < 0.9)
                say(fresh(DROP), 'happy');
        };
        const onEnter = () => {
            if (drag)
                return;
            if (NOW > cool && !Q.length && NOW > tUntil) {
                cool = NOW + 7000;
                say(fresh(PET), 'shy');
            }
        };
        if (hitEl) {
            hitEl.addEventListener('pointerdown', onDown);
            hitEl.addEventListener('pointerenter', onEnter);
        }
        addEventListener('pointermove', onDragMove, { passive: true });
        addEventListener('pointerup', endDrag);
        addEventListener('pointercancel', endDrag);
        let hoverSayAt = 0;
        function hv(e) {
            const origin = e.target instanceof Element ? e.target : null;
            if (!origin || root.contains(origin))
                return;
            const el = origin.closest('[data-hv],button,a,[role="button"],input,select,textarea,[tabindex]:not([tabindex="-1"]),.pj-card,.skill-card,[data-skill]');
            if (!el || root.contains(el) || el.matches(':disabled,[aria-disabled="true"]'))
                return;
            if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget))
                return;
            if (el === hv.last)
                return;
            hv.last = el;
            const r = el.getBoundingClientRect();
            look = { x: r.left + r.width / 2, y: r.top + r.height / 2, u: NOW + 1400 };
            sq = Math.max(sq, 0.48);
            P.vy -= 1.4;
            const section = el.closest('[data-chapter],section[id],footer');
            const context = (section?.tagName === 'FOOTER' ? 'foot' : section?.id && SEC[section.id] ? section.id : sec?.k) || (routeKey.startsWith('/components') ? 'components' : route ? 'projects' : 'home');
            const tagged = el.dataset.hv;
            const label = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.value || '').replace(/\s+/g, ' ').trim().toLowerCase();
            const targetName = (el.querySelector('h1,h2,h3,.v2-project-window-address,[data-project-title]')?.textContent || el.closest('article')?.querySelector('h1,h2,h3')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 28);
            const key = tagged ||
                (el.matches('.pj-card,[data-project]') || el.closest('.pj-card,[data-project]') ? 'project' :
                    el.matches('.skill-card,[data-skill]') || el.closest('.skill-card,[data-skill]') ? 'skill' :
                        /email|mail|contact/.test(label) ? 'email' :
                            /copy/.test(label) ? 'copy' :
                                /github|linkedin|leetcode|\bx\b|social|resume|résumé/.test(label) ? 'social' :
                                    (el.matches('a[href^="mailto:"]') ? 'email' : null));
            setMood(key === 'social' || key === 'email' ? 'love' : 'curious', 850);
            if (NOW < hoverSayAt || Q.length) {
                if (Math.random() < 0.22)
                    spawn('✦', 1);
                return;
            }
            hoverSayAt = NOW + 5500;
            const namedTarget = targetName
                ? [`curious|${targetName} caught your eye.~Good choice.`, `happy|${targetName}?~I approve of this detour.`]
                : null;
            const customProject = key === 'project' && targetName
                ? [`curious|${targetName} caught your eye.~Want the story?`, `happy|${targetName}.~An excellent little rabbit hole.`]
                : null;
            const pool = customProject || (key && HV[key]) || namedTarget || HOVER_COPY[context] || GH;
            say(fresh(pool), key ? 'excited' : (SECMOOD[context] || 'curious'));
        }
        hv.last = null;
        const onHoverLeave = (e) => {
            const origin = e.target instanceof Element ? e.target : null;
            const el = origin?.closest('[data-hv],button,a,[role="button"],input,select,textarea,[tabindex]:not([tabindex="-1"]),.pj-card,.skill-card,[data-skill]');
            if (el && !(e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) && hv.last === el)
                hv.last = null;
        };
        document.addEventListener('pointerover', hv);
        document.addEventListener('pointerout', onHoverLeave);
        document.addEventListener('focusin', hv);
        const onOutsideTap = (e) => {
            if (!tb || !tb.classList.contains('on'))
                return;
            if (e.target?.closest?.('#tb, #cw, .puff-hit'))
                return;
            Q = [];
            tUntil = 0;
            nextT = performance.now() + 1800;
            tb.classList.remove('on');
            dots.forEach((x) => x?.classList.remove('on'));
        };
        document.addEventListener('pointerdown', onOutsideTap, { passive: true });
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
        const onPointer = (e) => {
            lastPointer.x = e.clientX;
            lastPointer.y = e.clientY;
            lastPointerMove = performance.now();
        };
        addEventListener('pointermove', onPointer, { passive: true });
        let ly = scrollY;
        let lt = NOW;
        const onScroll = () => {
            act();
            const n = performance.now();
            const v = (Math.abs(scrollY - ly) / Math.max(8, n - lt)) * 1000;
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
            if (!document.hidden) {
                asleep = false;
                lastAct = performance.now();
                say(fresh(WELC), 'happy');
            }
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
            let cs;
            if (now - secsAt > 400) {
                secsAt = now;
                cs = secs.find((s) => {
                    const r = s.e.getBoundingClientRect();
                    return r.top < vh * 0.55 && r.bottom > vh * 0.45;
                });
            }
            if (cs && cs !== sec) {
                sec = cs;
                if (now > 2500 && now - sectionSayAt > 8000) {
                    sectionSayAt = now;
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
                if (!Q.length)
                    say(fresh(SLP), 'sleepy');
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
            att(bodyEl, { fill: `rgb(${S.t.map(Math.round)})` });
            att(acg, { fill: `rgb(${S.k.map(Math.round)})` });
            const E = ext();
            sc = lp(sc, scT, 0.04 * dt);
            sq *= Math.pow(0.92, dt);
            const psx = sc * (1 + sq * 0.18);
            const psy = sc * (1 - sq * 0.08);
            const spd = asleep ? 0.4 : 1;
            if (drag) {
                P.x = drag.x ?? P.x;
                P.y = drag.y ?? P.y;
                P.vx *= Math.pow(0.86, dt);
                P.vy *= Math.pow(0.86, dt);
                if (Math.abs(drag.vx) > 34 && now > cool && !Q.length) {
                    cool = now + 6000;
                    say(fresh(DRAGFAST), 'surprised');
                }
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
                    if (insideViewport(cx, cy, E, sc, 12)) {
                        T.x = cx;
                        T.y = cy;
                        scT = sc;
                        nextCompany = now + rnd(18000, 28000);
                        if (Math.random() < 0.55)
                            say(fresh(CURSOR), 'curious');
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
            const bob = RM ? 0 : Math.sin(t * 1.6) * 5;
            const tiltV = drag ? drag.tilt : P.vx;
            const puffRot = cl(tiltV * 1.5, -10, 10) + cur.tilt;
            W.style.transform = `translate(${P.x - 140}px,${P.y - 102.5 + bob}px) rotate(${puffRot}deg) scale(${psx},${psy})`;
            if (!puffPositioned) {
                W.classList.add('is-positioned');
                puffPositioned = true;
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
            if (now < look.u) {
                const dx = look.x - P.x;
                const dy = look.y - P.y;
                const d = Math.hypot(dx, dy) || 1;
                const m = Math.min(1, d / 200);
                ax = (dx / d) * m;
                ay = (dy / d) * m;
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
            if (now > nextDot && !tb.classList.contains('on')) {
                nextDot = now + rnd(1400, 2600);
                if (!asleep || Math.random() < 0.5)
                    spawn(CH[mname] || '✿', 1);
            }
            lm = mname;
            lt2 = thoughts;
            lf = shape;
            const bb = { l: P.x + E.a * sc, r: P.x + E.b * sc, t: P.y + E.c * sc, b: P.y + E.d * sc };
            const on = tb.classList.contains('on');
            const bw = tbW || tb.offsetWidth;
            const bh = tbH || tb.offsetHeight;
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
        raf = requestAnimationFrame(frame);
        ST(() => {
            if (firstVisit) {
                try {
                    localStorage.setItem(INTRO_KEY, 'true');
                }
                catch {
                    // The introduction can still be shown without persisting it.
                }
                say('happy|Hi! I’m Puff, Janvi’s little cloud. ☁️~I’m your little friend around here.', 'happy');
                return;
            }
            say(fresh(route ? route.hi : SEC.home), route ? route.mood : 'happy');
        }, 1100);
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
            removeEventListener('pointermove', onPointer);
            removeEventListener('pointermove', onDragMove);
            removeEventListener('pointerup', endDrag);
            removeEventListener('pointercancel', endDrag);
            removeEventListener('scroll', onScroll);
            if (hitEl) {
                hitEl.removeEventListener('pointerdown', onDown);
                hitEl.removeEventListener('pointerenter', onEnter);
            }
            document.removeEventListener('visibilitychange', onVisibility);
            document.removeEventListener('pointerover', hv);
            document.removeEventListener('pointerout', onHoverLeave);
            document.removeEventListener('focusin', hv);
            document.removeEventListener('pointerdown', onOutsideTap);
            pcs.forEach((el) => el.remove());
            acs.forEach((el) => el.remove());
            root.querySelectorAll('.pt').forEach((el) => el.remove());
        };
    }, [pathname]);
    if (pathname === '/puff')
        return null;
    return (<div className="floating-puff" ref={rootRef} aria-hidden="true">
      <div id="cw">
        <svg id="cl" viewBox="-140 -102 280 205">
          <defs>
            <filter id="goo" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3"/>
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/>
            </filter>
            <g id="pf"/>
          </defs>
          <use href="#pf" filter="goo"/>
          <use href="#pf" id="body" fill="#fff" filter="goo"/>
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
