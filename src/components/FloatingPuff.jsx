'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
const SEEN = new Set();
const POS_KEY = 'puff:placement:v1';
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
happy|Slow scrolling is a love language.
love|Janvi built this whole page.~I just float on it. Team effort.
curious|Do you think she’d mind if I redecorated?~Just a little.
happy|This site is hand-built.~You can tell. Nicely.
love|Your cursor came back.~I was hoping it would.
shy|Is it warm in here?~Oh. That’s just me blushing.
curious|You have excellent taste in clouds.~I may be biased.
love|If I could send a real wink, I absolutely would.~There. Consider yourself winked at.
happy|You make this page feel a little brighter.
curious|Are you exploring, or just finding excuses to stay?~Either is lovely.
shy|I practiced saying hello.~Hello. Nailed it.
love|I saved you the fluffiest bit of sky.
thinking|A little attention goes a long way.~I’ll remember this.
joy|You’re fun to follow around the page.~In a perfectly polite cloud way.
happy|I hope something here makes you smile today.
love|You and this little corner of the internet get along.~I can tell.
curious|Should I keep you company?~I’m very good at quietly floating.
shy|I had a clever line ready.~Then you showed up.
happy|You look like someone who appreciates a good detail.
love|I’m not saying you’re my favourite visitor…~But you are currently winning.
curious|What caught your eye?~I promise not to make it weird.
joy|Tiny cloud, big crush on your curiosity.~Respectfully, of course.
happy|I’ll be right here, looking adorable and minding my business.
happy|A portfolio is just a cloud with opinions.~Hers has better opinions.
love|She made a place for a little cloud.~I’ll never forget that.`.split('\n');
        const SEC = {
            home: [
                'Oh, hello! You found Janvi’s corner of the internet.~I’m Puff. I live here now.',
                'happy|That big name at the top? Janvi.~She builds things. I float near them.',
                'Full-stack developer.~I’m the cloud on top of the stack.',
                'love|Welcome in. Mind the fog.~It’s decorative.',
                'curious|She builds civic tools.~I mostly build fluff.',
                'happy|Scroll gently. I’ll drift along.',
                'joy|You’re here! I was just rearranging my puffs.',
                'curious|Django, React, PostgreSQL…~I only know clouds.',
                'love|Make yourself at home.~I already did.',
                'happy|Foggy trees, paper colours, quiet type.~A very Janvi sky.',
                'curious|She said “quiet interfaces.”~I’m trying to be quiet. It’s hard.',
                'love|You made it to the first page.~I was hoping you’d stop by.',
                'shy|I was going to say something charming.~You distracted me.',
                'happy|Take your time. I like having you around.',
            ],
            about: [
                'This is the “invisible work” bit.~Schemas. Access rules. The unglamorous stuff.',
                'She says most of her work is invisible.~I’m literally made of vapour. I relate.',
                'curious|Six-plus merged PRs.~I’ve merged with zero. Impressive either way.',
                'happy|Five apps shipped, four open-source orgs.~I can count that high. Barely.',
                'thinking|“Interfaces that never ask twice.”~I ask for pets twice. Sorry.',
                'curious|She’s going deeper into Java and system design.~I’m going deeper into naps.',
                'love|That portrait took effort.~Say she looks nice. I’ll wait.',
                'happy|“Open to work.”~Puff-approved.',
                'thinking|A résumé is just a cloud with bullet points.~@joy Hers is better.',
                'curious|She contributes to Zulip, CircuitVerse and wger.~I contribute to atmosphere.',
                'love|Unglamorous parts hold everything up.~Like the sky holds me. Sort of.',
                'happy|Builder at heart.~I’m a cloud at heart. We match.',
                'love|The details say a lot about her.~You noticed them too, didn’t you?',
                'curious|Want the short version?~She cares about making things work well.',
            ],
            work: [
                'SwachDrishti! Citizens report waste, AI triages it, workers clean it.~The city gets cleaner. I get proud.',
                'curious|SwachDrishti has GPS pins, ward scores, forecasts…~I just drift. Different skills.',
                'CivicConnect speaks Hindi, Hinglish and English.~I speak cloud. Mostly “mm.”',
                'thinking|Gemini scores civic issues 0–100.~I’d score this portfolio 100.',
                'happy|TWEET: speak freely, stay anonymous.~As a cloud, anonymity is easy.',
                'joy|Dev LinkTree has drag-and-drop.~She respects drag. I respect drag.',
                'love|One-Time Secret: read once, then gone.~Like a cloud in the afternoon.',
                'curious|Travel Explorer pulls live weather from the sky.~That’s my department.',
                'happy|Coffee Shop landing page.~I’ve never had coffee. I’m already jittery.',
                'excited|Six projects, all built end to end.~I can’t even build a straight line.',
                'curious|Which one is your favourite?~Don’t tell the others.',
                'excited|You paused on this one.~I knew it had a little sparkle.',
                'love|Take a closer look.~I’ll pretend I’m not watching you admire it.',
                'happy|That wheel spins like a tiny weather system.~Beautiful.',
                'thinking|Schemas, APIs, and the last pixel.~The whole sandwich.',
                'love|She ships things people actually use.~I just use up air.',
            ],
            skills: [
                'Python, Django, React, PostgreSQL…~The stack behind the stack.',
                'thinking|Thirty tools in six areas.~I have two moods in one cloud.',
                'happy|Next.js, Tailwind, Framer Motion.~That’s how this page floats.',
                'curious|Docker, Appwrite, Firebase, Neon…~I only know “cloud”.',
                'joy|Figma! She designs before she builds.~I design by accident.',
                'thinking|Java and data structures.~My data structure is “round”.',
                'happy|Git, GitHub, Postman, Vercel.~The bench.',
                'curious|Leaflet maps, Flutter, Bootstrap…~Something for every sky.',
                'love|“See them in use.”~Go on. I’ll hover here.',
                'curious|A neat little tool, picked with care.~Very attractive quality, honestly.',
                'happy|Hover a category. I’ll have opinions.~@shy I always have opinions.',
                'curious|Responsive web design.~I’m responsive to pets.',
                'thinking|The base layer, the part you touch, the logic underneath.~A full stack of sky.',
            ],
            experience: [
                'Ayursh! Real APIs, Razorpay payments, Delhivery logistics.~Production stuff.',
                'thinking|She shipped backend features and fixed production bugs.~I fix nothing. I float.',
                'happy|Open source: Zulip, CircuitVerse, wger, bugOpsX.~Six-plus PRs merged.',
                'curious|Hacktoberfest reviews.~I review clouds. Mostly “fluffy.”',
                'love|LearnAxis gave her a Certificate of Recognition.~I’d give her a sticker.',
                'happy|“How interfaces get argued into shape.”~I argue with wind.',
                'curious|Internships, open source, design.~A short record, a long effort.',
                'thinking|Django debugging across layers.~I get lost in one layer.',
                'joy|The résumé button is right there.~Just saying.',
                'happy|She keeps shipping.~I keep drifting. Teamwork.',
                'love|Quietly proud of her.~Loudly proud of you for noticing.',
                'curious|Real users, real payments, real deadlines.~I have none of those. Bliss.',
            ],
            offclock: [
                'Off the clock: BCA at Dr. Virendra Swarup, 2024–2027.~A full life beyond the screen.',
                'joy|Kho-kho medalist!~I’d medal in floating. If they had that.',
                'curious|Demon Slayer finished.~She says she’s fine. She is not fine.',
                'happy|The Alchemist is still stuck in her head.~I’m stuck in the sky. Same energy.',
                'love|That Bhagavad Gita quote about the mind.~Very calm. Very cloud.',
                'curious|Guitar, headphones, printed matter.~A good wall.',
                'thinking|Music, film, open source, kho-kho.~A full life outside the editor.',
                'happy|Most evenings end with an anime episode.~Mine end with a nap.',
                'curious|Gulmohar Public School, CBSE.~She was a whole student once.',
                'love|“Away from the keyboard.”~I live away from keyboards. It’s nice.',
                'joy|A K-drama she promised to start “tonight.”~We both know how that ends.',
                'happy|A good playlist and a little quiet.~Sounds like a pretty perfect evening.',
            ],
            contact: [
                'This is the part where you say hi.~She replies in a day or two.',
                'love|janvichaturvedi82@gmail.com.~I memorised it. That’s love.',
                'happy|GitHub, LinkedIn, X, résumé.~Pick a door.',
                'curious|“Let’s make something worth keeping.”~I kept a cloud once. It rained.',
                'love|Open for work.~And open to nice emails.',
                'shy|Thinking of saying hello?~I can be your emotional support cloud.',
                'love|A kind note can make someone’s whole day.~Just saying.',
                'shy|If you email her, say Puff sent you.~She’ll know.',
                'happy|Civic tech, full-stack, frontend, backend…~Something will fit.',
                'joy|The copy button works.~I checked. Twice.',
                'love|Go on. Start a conversation.~I’ll wait here.',
                'curious|Replies in a day or two.~Better than a cloud’s timing.',
            ],
            foot: [
                'You read the whole thing.~I’m proud of you.',
                'happy|That’s the end of the page, not the sky.~Come back soon.',
                'curious|There’s a little detour called /puff.~Just saying.',
                'love|Thanks for spending time here.~I’ll be floating.',
                'sleepy|Zzz… oh! You’re still here.~Goodnight, maybe.',
                'joy|Bye for now!~I’ll keep an eye on the clouds.',
            ],
        };
        SEC.projects = SEC.work;
        const SECMOOD = { home: 'happy', about: 'curious', work: 'excited', projects: 'excited', skills: 'thinking', experience: 'curious', offclock: 'calm', contact: 'love', foot: 'sleepy' };
        const ROUTE = {
            '/projects': {
                mood: 'excited',
                hi: [
                    'excited|The archive!~I love it here.',
                    'happy|Ooh, the project wheel.~Spin it gently.',
                    'curious|Six builds, one sky.~Where do we start?',
                    'love|Everything here was made end to end.~I’m impressed. Obviously.',
                    'joy|Live and Building filters!~I’m firmly in Building.',
                ],
                pool: [
                    'curious|Live or Building?~I’m permanently in progress.',
                    'happy|SwachDrishti, CivicConnect, TWEET…~A whole skyline of projects.',
                    'thinking|Every project opens with the build behind it.~That’s the good part.',
                    'excited|That wheel scrolls with the page.~Very fancy. Very dizzy.',
                    'love|Six projects and still brewing.~She doesn’t sit still.',
                    'curious|Open one. I’ll read over your shoulder.~Quietly.',
                    'happy|Dev LinkTree is drag-and-drop.~We have that in common now.',
                    'thinking|Travel Explorer pulls live weather.~I could have told them it’s cloudy.',
                    'curious|Which one is your favourite?~I won’t tell the others.~@shy Okay, maybe.',
                    'joy|Projects!~The best kind of clutter.',
                    'happy|Built, shipped, still running.~Like a good cloud.',
                    'love|If you open one, take your time.~I’ll float here.',
                    'curious|Solo developer on most of these.~That’s a lot of hats. And skies.',
                    'happy|Filters are fun.~Try “Building” and meet the future.',
                ],
            },
        };
        const SLP = ['sleepy|Zzz… so quiet. I’ll just rest my puffs.', 'sleepy|Hello? Are you still there?~Never mind. Nap time.', 'sleepy|Wake me if you scroll.', 'sleepy|Counting hearts instead of sheep.~One… two…', 'sleepy|Dreaming I’m a dragon. It’s great.'];
        const GH = ['excited|Ooh, something clickable!', 'curious|Ooh, a button. What does it do?~Let’s find out together.', 'shy|You’re hovering. I’m watching.~Nobody’s nervous.', 'excited|Press it! Press it! Press it!', 'curious|Hmm, I approve of that choice.', 'joy|That button looks happy to see you.', 'surprised|Oh! Your cursor went somewhere interesting!', 'curious|I wonder what’s behind that.', 'happy|Good taste. Very pressable.', 'thinking|Hover, hover… the suspense!', 'excited|I would absolutely click that.', 'shy|Is it okay if I peek over your shoulder?', 'joy|A tiny adventure is about to begin!', 'curious|Careful, it might be a secret door.'];
        const HV = {
            shape: ['excited|Ooh! The shapeshift button!~Are you going to press it?', 'excited|Say the word and I’ll turn into something.', 'joy|My puffs are tingling already.', 'curious|What will I be?~I don’t know either!', 'shy|Pick a shape for me?~I promise to make it cute.', 'love|Your wish is my cloud command.'],
            keep: ['curious|Going down? I’ll float along.', 'happy|More page ahead. Exciting.', 'curious|There’s more below. I can feel it.', 'joy|Our little tour continues!', 'love|Stay close. I know a nice route.', 'shy|I’ll follow your lead. Very charming of you.'],
            cat: ['joy|A cat? Yes please. Meow.', 'curious|Cats, hmm. Very smug creatures.~@joy I’ll be a smug one.'],
            dragon: ['excited|Dragon! Yes! Rawr in advance.', 'curious|Do dragons get cloud-sick?'],
            bunny: ['happy|A bunny! Boing boing!', 'joy|Soft ears incoming.'],
            whale: ['joy|A whale! I’ll make a splash. In the sky.', 'curious|Whales are just big, wet clouds.'],
            heart: ['love|A heart? For me?~@shy Okay, for you.', 'love|Aww. Heart mode. Ready.'],
            work: ['excited|Ooh, the projects!~Can I live in one?', 'curious|Which one should we look at?', 'joy|So many good ideas in one place.', 'love|You have a soft spot for good work.~I can tell.', 'happy|Picking a favourite?~I won’t make you choose.', 'shy|You make browsing look very charming.'],
            email: ['love|An email button!~Say something nice.', 'shy|I’ll hover responsibly.', 'curious|Does the email come with a cloud?', 'love|A little hello can go a long way.', 'shy|I’ll help you write a charming opener.~You’re on your own after that.', 'happy|I’m rooting for a lovely conversation.'],
            puff: ['love|That’s my card!~@shy Hello.', 'excited|Click it! Click it!~@joy That’s my page!', 'happy|You found my little detour.'],
            project: [
                'excited|Ooh, one of hers!~She built that end to end.',
                'curious|This one has a story.~Open it.',
                'happy|I like this project.~I hover near it often.',
                'thinking|Schemas, APIs, pixels…~All three. That’s the hard part.',
                'love|She shipped this.~Be nice to it.',
                'joy|Click it!~I want to see too.',
                'curious|Every project here has a reason.~Ask her about it.',
                'happy|That card looks proud of itself.~Fair.',
                'love|You paused here.~I knew you had good taste.',
                'curious|Want to know how this one came together?',
                'shy|I think this project looks good on you.~As a browsing choice.',
            ],
            skill: [
                'curious|Ooh, a skill category.~She knows these. Actually knows them.',
                'happy|The stack is deep here.~I’m just vapour.',
                'thinking|Django, React, Postgres…~A sensible sky.',
                'excited|I like this shelf.~Very shiny.',
                'love|Tools are just clouds with jobs.~Good for them.',
                'curious|Hover another one.~I’ll keep up.',
                'happy|Ooh, your curiosity has excellent range.',
                'love|Smart tools, thoughtful person.~A nice combination.',
            ],
            about: [
                'love|That’s Janvi.~Say hi nicely.',
                'curious|“Open to work.”~I’m open to pets. Similar energy.',
                'happy|Most of her work is invisible.~The good kind of invisible.',
                'shy|She’s looking at the camera.~I’m looking at you.',
                'thinking|Curious mind, builder at heart.~It says so right there.',
                'love|There’s a lot to admire here.~I may be a little biased.',
                'happy|You’re getting to know her.~I like that.',
            ],
            social: [
                'happy|A door to somewhere.~Open it.',
                'curious|GitHub, LinkedIn, X…~So many versions of a person.',
                'love|Say hello on one of these.~She’s friendly.',
                'thinking|Links are just little bridges.~I float over bridges.',
                'joy|I like this one.~Very clickable.',
                'shy|I was going to recommend this link.~You beat me to it.',
                'love|You’re one click closer to a good conversation.',
            ],
            form: [
                'shy|I’ll give you some privacy.~Mostly.',
                'curious|Ooh, a message.~Make it a good one.',
                'happy|Type away.~I’ll watch the cursor.',
                'love|She reads these, you know.~All of them.',
                'happy|Take your time. Good words like to arrive gently.',
                'shy|I’ll look away while you type.~Mostly.',
            ],
            copy: [
                'joy|Copy it!~Then paste it somewhere nice.',
                'curious|One click and it’s yours.~Cloud magic.',
                'happy|I love a good copy button.~So satisfying.',
            ],
        };
        const HOVER_COPY = {
            home: ['happy|A little hello from the cloud corner.', 'curious|Where shall we wander next?', 'love|I’m right here if you need a guide.', 'shy|I saved my best smile for this bit.', 'happy|You make a lovely first impression.', 'curious|Shall I show you around, or just look cute?'],
            about: ['curious|A little more of Janvi’s story.', 'love|There’s a person behind every pixel.', 'happy|I like this part of the page.', 'curious|You’re good at noticing the human details.', 'shy|I think you and this page are getting along.', 'love|A thoughtful builder is rather charming.'],
            projects: ['excited|Ooh, a project! Shall we peek inside?', 'curious|Every build has a little story.', 'happy|This one has my cloud seal of approval.', 'love|You stopped to admire the craft.~Good eye.', 'excited|A project with a little personality!', 'curious|I can tell you’re curious.~Excellent trait.'],
            skills: ['thinking|A tool in Janvi’s toolkit.', 'curious|That’s one piece of the stack.', 'happy|Skills look good in a tidy little cluster.', 'love|Competence is a lovely look on a portfolio.', 'curious|You spotted a detail.~I like your style.', 'happy|A little technical sparkle for your visit.'],
            experience: ['curious|A little proof of work well done.', 'love|Good things grow one step at a time.', 'happy|I’m quietly cheering from up here.', 'shy|I’d clap, but I’m mostly made of fluff.', 'love|You appreciate the effort behind the work.~That’s sweet.', 'curious|Want the story behind this one?'],
            offclock: ['happy|A peek at life beyond the code.', 'curious|Everyone needs a little sky time.', 'love|The person matters as much as the projects.', 'happy|I like this softer side of the page.', 'shy|You have a nice way of exploring.', 'curious|Found anything we have in common?'],
            contact: ['shy|A possible hello? I’ll give you space.', 'love|This could be the start of something nice.', 'happy|I’ll be your tiny email wingman.', 'curious|A good conversation starts somewhere.', 'love|You seem like someone worth saying hello to.', 'shy|I’ll wait right here and practice my wink.'],
            foot: ['sleepy|You made it all the way down!', 'love|Thanks for spending a little time here.', 'happy|The end of the page, the start of a hello.', 'curious|You stayed for the whole adventure.~I’m a little flattered.', 'love|I’ll miss your cursor when you go.', 'happy|Come back whenever you like.~I’ll be right here.'],
        };
        const PICK = [
            'love|Oh! Up we go.~Gently, gently.',
            'surprised|Whoa—am I being carried?~I’ve never been carried.',
            'joy|Wheee! I’m a handheld cloud now.',
            'happy|Okay, I trust you.~Please don’t drop me.~@shy Actually, do. Softly.',
            'curious|Where are we going?~I like not knowing.',
            'shy|Hold on—my puffs are delicate.',
            'excited|Best field trip ever!',
            'love|You picked me up.~That’s basically a hug.',
            'thinking|Am I lighter than air?~Yes. This proves it.',
            'joy|Off we drift!',
        ];
        const DROP = [
            'happy|Perfect spot.~I’m staying right here.',
            'joy|Placed!~Like a cloud with a purpose.',
            'curious|New coordinates.~I approve.',
            'love|You put me somewhere nice.~Thank you.',
            'happy|Ahh, solid ground.~Well. Air.',
            'shy|That was gentle.~Thank you for the gentle.',
            'excited|My own little spot!~I’ll guard it.',
            'thinking|A cloud with an address.~Fancy.',
            'happy|Dropped, not forgotten.~Good.',
            'curious|Is this my new home?~I’ll allow it.',
            'joy|Ta-da!~Placement complete.',
            'love|I’ll stay here a while.~Keep me company.',
        ];
        const DROP_EDGE = [
            'surprised|The edge!~I can see everything from here.',
            'happy|A corner spot.~Very premium.',
            'curious|Am I hiding?~I’m hiding.',
            'shy|So close to the edge…~I’m fine. Probably.',
            'joy|Edge seats are the best seats.~More sky.',
        ];
        const DROP_TEXT = [
            'curious|You put me on the words.~I’ll be very quiet.',
            'shy|On the text?~I’ll tiptoe.',
            'happy|Reading over your shoulder.~Sorry. Not sorry.',
            'thinking|I’ll slide off in a second.~Politely.',
        ];
        const TICKLE = [
            'joy|Eee! A tickle!~Do it again.',
            'surprised|Two taps!~That means tickle. I read the manual.',
            'joy|Heehee! My puffs are giggling.',
            'love|Double tap!~You really do love me.',
            'shy|Okay, that tickled.~I’m not made for this.',
            'excited|Tickle detected!~Happiness rising.',
            'joy|Again! Again!~No pressure.',
            'love|I’m keeping that one.~Best tickle.',
        ];
        const CURSOR = [
            'curious|Your cursor is nice.~May I float near it?',
            'happy|I’ll just… hover here.~Near you.',
            'shy|You’re not moving.~I’m coming closer. Casually.',
            'curious|What are you looking at?~I’ll look too.',
            'love|You seem focused.~I’ll keep you company.',
            'thinking|Still cursor. Still cloud.~We match.',
            'happy|Don’t mind me.~Just being nearby.',
            'curious|Reading something good?~I’ll wait.',
        ];
        const DRAGFAST = [
            'surprised|Wheee! Too fast!~My puffs are trailing behind!',
            'excited|Zoom!~I’m a comet now!',
            'joy|Faster, faster!~Gently, though.',
            'surprised|I’m seeing stars.~And clouds. And more stars.',
        ];
        const LV = ['love|You touched me!~@shy You love me?~@joy Good for you. Hehe!', 'shy|Again?! Okay, okay, I believe you.', 'love|Two touches. That’s basically a proposal.', 'joy|I’m keeping count.~It’s a very good count.', 'love|You really love me.~@joy Good for you, and also for me!', 'shy|My puffs are blushing.', 'love|Fine. I love you too.~@shy Don’t tell the other clouds.', 'joy|Touch tally: so many.~@love Best tally.', 'love|You’re stuck with me now.~@joy Lucky you.', 'shy|Stop it. Don’t stop it. Stop it.'];
        const PET = ['shy|Oh! Hi there…', 'shy|Um, you caught me floating.', 'curious|Are you coming to say hi?', 'shy|I’m not blushing. It’s the sunlight.'];
        const BACK = ['happy|Back to cloud. Cozy!', 'joy|Poof! Still me.', 'happy|That was fun. Again later?', 'curious|Did you like it?'];
        const FAST = ['surprised|Wheee, the page is flying!', 'surprised|Slow down, I’m getting dizzy!', 'excited|Zoom zoom! Take me with you!', 'surprised|My puffs are spinning!'];
        const WELC = ['happy|Welcome back! I missed you.', 'love|You came back!~@joy Best day ever.', 'curious|Where did you go?~Never mind. You’re here.'];
        const WAKE = ['surprised|Oh! You’re back!', 'surprised|I wasn’t sleeping!~@shy Okay, I was.', 'joy|Ahh, hello again!'];
        const ASK = ['love|Touch me if you love me ♥', 'shy|Um… touch me if you love me?', 'love|Psst… touch me if you love me.~@shy No pressure!'];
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
        const tEls = [
            ...document.querySelectorAll('main h1,main h2,main h3,main p,.pj-card,.puff-teaser,footer p,.display-hero,.display-xl,.display-lg,.display-md,.statement'),
        ].filter((el) => el !== W && el !== tb && !root.contains(el));
        let vw = innerWidth;
        let vh = innerHeight;
        const routeKey = pathname.replace(/\/+$/, '') || '/';
        const route = ROUTE[routeKey] || null;
        const stageEl = document.querySelector('[data-puff-stage]');
        const ZONE_PAD = 30;
        const zone = () => {
            if (stageEl) {
                const r = stageEl.getBoundingClientRect();
                if (r.width > 80 && r.height > 80 && r.bottom > 60 && r.top < vh - 60) {
                    return {
                        l: Math.max(8, r.left - ZONE_PAD),
                        r: Math.min(vw - 8, r.right + ZONE_PAD),
                        t: Math.max(8, r.top - ZONE_PAD),
                        b: Math.min(vh - 8, r.bottom + ZONE_PAD),
                        staged: true,
                    };
                }
            }
            return { l: 8, r: vw - 8, t: 8, b: vh - 8, staged: false };
        };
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
        const P = ZN.staged
            ? { x: (ZN.l + ZN.r) / 2, y: (ZN.t + ZN.b) / 2, vx: 0, vy: 0 }
            : {
                x: vw * (vw < 768 ? 0.5 : 0.72),
                y: vh * (vw < 768 ? 0.12 : 0.32),
                vx: 0,
                vy: 0,
            };
        const T = { x: P.x, y: P.y };
        let anchor = null;
        const saved = ZN.staged ? null : readPos();
        if (saved) {
            P.x = cl(saved.x * vw, 24, vw - 24);
            P.y = cl(saved.y * vh, 24, vh - 24);
            T.x = P.x;
            T.y = P.y;
            anchor = { x: P.x, y: P.y };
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
        const free = (x, y, E, s, m) => {
            const bb = { l: x + E.a * s - m, r: x + E.b * s + m, t: y + E.c * s - m, b: y + E.d * s + m };
            if (bb.l < ZN.l || bb.r > ZN.r || bb.t < ZN.t || bb.b > ZN.b)
                return false;
            return !R.some((r) => hit(bb, r));
        };
        function pickTarget() {
            const E = ext();
            const roam = anchor && Math.random() < 0.07;
            for (const s of [base(), base() * 0.9, base() * 0.8]) {
                const c = [];
                for (let i = 0; i < 70; i++) {
                    let x;
                    let y;
                    if (anchor) {
                        const ang = rnd(0, Math.PI * 2);
                        const rr = roam ? rnd(230, 340) : Math.sqrt(Math.random()) * 210;
                        x = cl(anchor.x + Math.cos(ang) * rr, ZN.l, ZN.r);
                        y = cl(anchor.y + Math.sin(ang) * rr, ZN.t, ZN.b);
                    }
                    else {
                        x = rnd(ZN.l, ZN.r);
                        y = rnd(ZN.t, ZN.b);
                    }
                    const gap = anchor && !roam ? 70 : 110;
                    if (free(x, y, E, s, 16) && Math.hypot(x - P.x, y - P.y) > gap)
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
            nextT = NOW + dur + (Q.length ? 0 : rnd(3200, 6000));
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
            if (asleep || NOW - lastAct > 20000)
                return say(fresh(SLP), 'sleepy');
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
                say(fresh(TICKLE), 'joy');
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
            const edge = Math.min(P.x, vw - P.x, P.y, vh - P.y);
            const box = { l: P.x + E.a * sc, r: P.x + E.b * sc, t: P.y + E.c * sc, b: P.y + E.d * sc };
            const overText = R.some((r) => hit(box, r));
            P.vx = cl(d.vx * 0.9, -22, 22);
            P.vy = cl(d.vy * 0.9, -22, 22);
            T.x = cl(P.x + P.vx * 8, ZN.l, ZN.r);
            T.y = cl(P.y + P.vy * 8, ZN.t, ZN.b);
            sq = 1.1;
            spawn('✦', 5);
            anchor = { x: P.x, y: P.y };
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
            const context = (section?.tagName === 'FOOTER' ? 'foot' : section?.id && SEC[section.id] ? section.id : sec?.k) || (route ? 'projects' : 'home');
            const tagged = el.dataset.hv;
            const label = (el.getAttribute('aria-label') || el.getAttribute('title') || el.innerText || el.value || '').replace(/\s+/g, ' ').trim().toLowerCase();
            const key = tagged ||
                (el.matches('.pj-card,[data-project]') || el.closest('.pj-card,[data-project]') ? 'project' :
                    el.matches('.skill-card,[data-skill]') || el.closest('.skill-card,[data-skill]') ? 'skill' :
                        /email|mail|contact/.test(label) ? 'email' :
                            /copy/.test(label) ? 'copy' :
                                /github|linkedin|leetcode|\bx\b|social|resume|résumé/.test(label) ? 'social' :
                                    (el.matches('a[href^="mailto:"]') ? 'email' : null));
            // Every fresh interactive target gets a small visual acknowledgement;
            // spoken bubbles are paced so quick browsing stays calm.
            setMood(key === 'social' || key === 'email' ? 'love' : 'curious', 850);
            if (NOW < hoverSayAt || Q.length) {
                if (Math.random() < 0.22)
                    spawn('✦', 1);
                return;
            }
            hoverSayAt = NOW + 3300;
            const namedTarget = label && !key
                ? [`curious|“${label.slice(0, 42)}” caught my eye.~I’ll stay nearby while you explore.`, `happy|A little something to ${label.slice(0, 36)}.~I’ll cheer you on.`, `curious|I noticed “${label.slice(0, 42)}”.~Shall we see where it leads?`]
                : null;
            const pool = (key && HV[key]) || namedTarget || HOVER_COPY[context] || GH;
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
                else if (!free(T.x, T.y, E, scT, 6) && now > nextPick - 2200) {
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
                    if (free(cx, cy, E, sc, 12)) {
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
                for (let it = 0; it < 3; it++) {
                    const bb = { l: P.x + E.a * psx - 10, r: P.x + E.b * psx + 10, t: P.y + E.c * psy - 10, b: P.y + E.d * psy + 10 };
                    for (const r of R) {
                        if (!hit(bb, r))
                            continue;
                        const ox = Math.min(bb.r, r.r) - Math.max(bb.l, r.l);
                        const oy = Math.min(bb.b, r.b) - Math.max(bb.t, r.t);
                        if (ox < oy) {
                            const d = (bb.l + bb.r) / 2 < (r.l + r.r) / 2 ? -1 : 1;
                            P.x += d * ox * 0.45;
                            P.vx = d * Math.abs(P.vx) * 0.18;
                        }
                        else {
                            const d = (bb.t + bb.b) / 2 < (r.t + r.b) / 2 ? -1 : 1;
                            P.y += d * oy * 0.45;
                            P.vy = d * Math.abs(P.vy) * 0.18;
                        }
                        bb.l = P.x + E.a * psx - 10;
                        bb.r = P.x + E.b * psx + 10;
                        bb.t = P.y + E.c * psy - 10;
                        bb.b = P.y + E.d * psy + 10;
                    }
                }
            }
            P.x = cl(P.x, (drag ? 8 : ZN.l) - E.a * psx, (drag ? vw - 8 : ZN.r) - E.b * psx);
            P.y = cl(P.y, (drag ? 8 : ZN.t) - E.c * psy, (drag ? vh - 8 : ZN.b) - E.d * psy);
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
        ST(() => say(fresh(route ? route.hi : SEC.home), route ? route.mood : 'happy'), 900);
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
