import { CLOUD_CIRCLES } from './FloatingPuff';
export function createPuffDrive(c, sound, paperColor, roadColor, handFont) {
    const cv = c.canvas;
    const pi = Math.PI, tau = pi * 2, { sin, cos, abs, min, max, pow } = Math, ink = "#19191c", gold = "#ffbf2e", pink = "#f595ad";
    let w, h, s, base, t;
    const clamp = x => max(0, min(1, x)), ramp = (a, b, x = t) => clamp((x - a) / (b - a)), ease = x => x * x * (3 - 2 * x), step = (a, b, x = t) => ease(ramp(a, b, x)), pulse = (a, d) => Math.exp(-(((t - a) / d) ** 2)), mix = (a, b, k) => a + (b - a) * k;
    function tr(x = 0, y = 0, r = 0, a = 1, b = a) { c.save(); c.translate(x, y); c.rotate(r); c.scale(a, b); }
    function end() { c.restore(); }
    function paint(p, f, l, m) { if (f) {
        c.fillStyle = f;
        c.fill(p);
    } if (l) {
        c.strokeStyle = l;
        c.lineWidth = m;
        c.stroke(p);
    } }
    function path(d, f, l, m = 2) { paint(new Path2D(d), f, l, m); }
    function oval(x, y, a, b, f, l, m = 2, r = 0) { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, tau); paint(p, f, l, m); }
    function dot(x, y, a, f, l, m) { oval(x, y, a, a, f, l, m); }
    function grad(x, y, X, Y, ...col) { let g = c.createLinearGradient(x, y, X, Y); col.forEach((v, i) => g.addColorStop(i / (col.length - 1), v)); return g; }
    function flower(x, y, r, kind = 0, angle = 0) {
        tr(x, y, angle, r / 50);
        let count = [15, 5, 18, 11, 8][kind], color = ["#fff8df", "#ffb2c8", "#d4b0f5", "#ffba24", "#ffffff"][kind], edge = ["#cc9f4e", "#ea88aa", "#ae83db", "#e59618", "#292825"][kind];
        for (let i = 0; i < count; i++) {
            c.rotate(tau / count);
            path(kind === 1 ? "M0 -4Q-23 -28 -5 -49L0 -45L5 -49Q23 -28 0 -4" : kind === 4 ? "M0 0C-45 -58 45 -58 0 0" : "M0 -7Q-14 -28 0 -50Q14 -28 0 -7", color, edge, kind === 4 ? 3 : 1.6);
            if (kind !== 4)
                path("M0 -12V-40", null, edge, 1.3);
        }
        dot(0, 0, kind === 4 ? 17 : 12, kind === 3 ? "#7d5123" : kind === 1 ? "#ffeab8" : gold, kind === 4 ? ink : edge, 2);
        dot(-3, -4, 2.5, "#fff9e3");
        end();
    }
    function star(x, y, r, color, turn = 0) { tr(x, y, turn, r / 10); path("M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14", color); end(); }
    function puff() {
        const brake = pulse(1.61, .12), push = pulse(2.62, .13), shock = step(1.4, 1.58) * (1 - step(2.02, 2.24));
        const glance = step(1.99, 2.24), look = step(2.1, 2.39), shy = step(2.21, 2.5);
        const blink = max(pulse(.79, .047), pulse(2.1, .047), pulse(3.27, .055));
        const nod = pulse(2.36, .135), squash = .105 * brake + .05 * push;
        tr(21 - 11 * brake - 8 * push + 7 * look, -145 + 6 * brake - 10 * pulse(1.81, .15) + 6 * nod + 1.7 * sin(13 * t), -.065 - .12 * brake + .17 * look - .09 * nod, 1 + squash * .6, 1 - squash + .055 * shock);
        const body = new Path2D();
        for (const [x, y, r] of CLOUD_CIRCLES) {
            body.moveTo(x + r, y);
            body.arc(x, y, r, 0, tau);
        }
        c.save();
        c.shadowColor = "#3b3b3b40";
        c.shadowBlur = 8;
        c.shadowOffsetY = 3;
        c.strokeStyle = ink;
        c.lineWidth = 5;
        c.stroke(body);
        c.restore();
        paint(body, grad(0, -45, 0, 54, "white", "white", "white", "#fff4f2"));
        tr(-17 + 39 * look, -1 - 4 * shock + 3 * nod, .025 - .08 * shy);
        for (const k of [-1, 1]) {
            const cheek = k * 38;
            oval(cheek, 12, 8 + 4 * shy, 5 + 2 * shy, shy > .4 ? "#fb9eab" : "#eba89f");
            if (shy > .01) {
                c.save();
                c.globalAlpha *= shy;
                for (const offset of [-4, 0, 4]) {
                    tr(cheek + offset, 12);
                    path("M-1 2L1 -2", null, "#d06579", 1.2);
                    end();
                }
                c.restore();
            }
            const eye = k * 22 - 3 + 7 * glance;
            tr(eye, -2 + 2 * nod, 0, 1 + .32 * shock, (1 + .4 * shock - .11 * shy) * (1 - .92 * blink));
            oval(0, 0, 6.5, 8, ink);
            dot(-2, -3, 2.6, "white");
            dot(2.6, 3, 1.2, "white");
            end();
            tr(k * 22, -19 - 7 * shock + 2 * shy + k * 1.7 * (1 - shock), k * (.16 - .18 * shock - .45 * shy));
            path("M-7 0 Q0 -4 7 0", null, ink, 2.5);
            end();
        }
        if (shock > .32)
            oval(0, 12, 3 + 2.5 * shock, 3 + 4 * shock, ink);
        else if (shy > .2)
            path("M-7 11Q0 17 8 10", null, ink, 2.6);
        else
            path("M-9 12Q-1 20 9 9", null, ink, 2.8);
        end();
        flower(58, -42, 22, 4, .3 + .1 * sin(t * 14) + .23 * brake);
        end();
    }
    function scarf(speed) {
        const turn = step(2.4, 2.72), wind = 1 - 2 * turn;
        const wave = sin(15 * t), amp = 6 + 11 * speed;
        tr(58 - 114 * turn, -116, .06, wind, 1);
        const tip = -12 - 32 * speed - amp * sin(15 * t - 2.4);
        const ribbon = new Path2D();
        ribbon.moveTo(0, 0);
        ribbon.bezierCurveTo(46, -39 + wave * amp, 75, tip - amp * sin(15 * t - 1), 125, tip);
        ribbon.lineTo(108, tip + 10);
        ribbon.lineTo(120, tip + 24);
        ribbon.bezierCurveTo(77, tip + 23 - amp * sin(15 * t - 1), 48, -16 + wave * amp, 0, 18);
        ribbon.closePath();
        paint(ribbon, "#f18da5", ink, 2.5);
        c.clip(ribbon);
        path("M104 -100L74 48M113 -100L83 48", null, "white", 3.2);
        end();
    }
    function reaction() {
        const a = step(1.79, 1.88) * (1 - step(2.2, 2.29));
        if (!a)
            return;
        tr(-67, -243 + 12 * (1 - a), -.14, a * (1 + .1 * pulse(1.9, .07)));
        c.font = '700 44px ' + handFont;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.strokeStyle = "#fff";
        c.lineWidth = 5;
        c.strokeText("oops!", 0, 0);
        c.fillStyle = ink;
        c.fillText("oops!", 0, 0);
        path("M-28 22Q-5 18 18 22", null, pink, 3);
        end();
    }
    function wheel(x, rot) {
        tr(x, 1 - 40, 0, .9, 1);
        path("M0 -40C23 -41 40 -23 40 0C40 24 22 41 0 40L-8 40C-62 38 -60 -39 -8 -40Z", "white", ink, 3);
        dot(0, 0, 39, "white", ink, 2.6);
        path("M-31 -16Q-25 -29 -12 -32M28 20Q23 28 15 31", null, ink, 1.5);
        dot(0, 0, 28, "#fffaf0", ink, 2.1);
        c.rotate(rot);
        dot(0, 0, 18, "white", ink, 2);
        path("M-13 -3Q-11 -12 -2 -13M10 8L12 5", null, ink, 1.6);
        dot(0, 0, 5, "white", ink, 1.7);
        end();
    }
    function headlight(x, y, r, flash) {
        tr(x, y, -.1, r / 14);
        oval(0, 0, 13, 15, "white", ink, 2.3);
        oval(-1, 0, 9.5, 11.5, flash > .35 ? "#fff6af" : "#ffd66a", ink, 1.6);
        path("M-7 -1Q-7 -7 -2 -8", null, "white", 2.7);
        end();
    }
    function car(x, v, rot, scale) {
        const ink = "#19191c";
        const stop = pulse(1.61, .096), rebound = pulse(1.78, .102), settle = pulse(1.95, .105);
        const go = pulse(2.61, .11), shake = sin(t * 22), speed = min(1, abs(v) / (820 * scale)), boop = pulse(2.05, .052) + pulse(2.34, .06);
        tr(x, base, 0, scale);
        for (const cx of [-165, -83, 135])
            oval(cx, 1, cx === -165 ? 14 : 22, 1.6, ink);
        oval(-165, 1 - 35, 24, 35, "white", ink, 2.8);
        path("M-181 -19Q-171 -7 -154 -10", null, ink, 1.6);
        for (let i = 0; i < 6; i++) {
            const side = v > 0 ? -1 : 1, z = (t * 2.4 + i * .376) % 1;
            tr(side * (207 + z * 115), -38 - i * 18, 0, side, 1);
            c.globalAlpha *= speed * sin(pi * z);
            path("M0 0 h" + (26 + i * 7), null, i % 2 ? "#b8b8b8" : "#8d8d8d", 2.6);
            end();
        }
        const bounce = 3.4 * stop - 2.7 * rebound + 1.2 * settle + 1.6 * go;
        const pitch = -.044 * stop + .025 * rebound - .01 * settle - .032 * go + .013 * pulse(2.78, .1);
        tr(0, -41 + 1.4 * shake * speed + bounce, pitch + .006 * speed * sin(t * 19));
        c.translate(0, 41);
        path("M-90 -95Q-84 -136 -49 -155Q-25 -164 10 -155L43 -88Z", "#e9f6fa", ink, 2.7);
        path("M-67 -116L-46 -144M-57 -115L-44 -132", null, "white", 4);
        path("M-100 -79Q-94 -107 -48 -111L134 -113Q165 -116 183 -81Z", "#fce4dd", ink, 2.5);
        tr(16, 0);
        path("M59 -97L81 -149Q86 -164 110 -159L124 -154Q135 -150 128 -134L113 -86Z", "#ffd4d8", ink, 3);
        path("M88 -136L117 -130M85 -124L114 -118", null, ink, 1.7);
        scarf(speed);
        puff();
        end();
        path("M-52 -89L-37 -122", null, ink, 5);
        oval(-39, -122, 7, 22, "white", ink, 3, -.78);
        path("M-50 -132L-29 -112", null, ink, 2);
        oval(-33, -117, 12, 10, "white", ink, 2.4, -.2);
        path("M-76 -100Q-71 -140 -40 -158Q-28 -163 -13 -161Q-34 -140 -36 -98Z", "#e4f4f8", ink, 2.6);
        path("M-37 -98Q-35 -138 -13 -161", null, ink, 4);
        path("M-53 -116L-35 -145M-46 -114L-39 -126", null, "white", 3.5);
        path("M-210 -62C-209 -91 -151 -105 -77 -109C-47 -111 -27 -109 -8 -104C33 -93 61 -94 97 -105C143 -119 168 -111 189 -96Q206 -81 193 -59L177 -36Q159 -29 119 -27L-93 -21Q-180 -19 -199 -32Q-211 -42 -210 -62Z", "white", ink, 3.3);
        path("M-201 -76Q-162 -84 -132 -79C-103 -74 -90 -97 -50 -101Q-26 -104 -7 -101M-183 -83Q-147 -96 -98 -101M-141 -88Q-119 -96 -87 -98", null, ink, 1.8);
        path("M-128 -67C-100 -94 -79 -103 -49 -97C-8 -89 18 -67 62 -82C116 -99 155 -120 188 -94", null, ink, 2.5);
        path("M-26 -93C15 -79 35 -76 67 -87Q107 -102 134 -104Q101 -94 71 -80C33 -64 7 -75 -26 -93Z", "#f7a7bb");
        path("M-20 -94C-17 -76 -25 -43 -5 -41Q29 -39 66 -46Q76 -48 81 -62L94 -93", null, ink, 2);
        path("M-47 -33Q16 -26 78 -41M-33 -65l7 -7M-33 -58l7 -7M-33 -51l7 -7", null, ink, 1.65);
        path("M52 -69l15 -3q6 2 1 6l-15 2q-5 -2 -1 -5Z", "#ffe5a2", ink, 1.8);
        path("M-14 -94L-23 -110", null, ink, 3);
        oval(-26, -111, 13, 7, "#ffc9d4", ink, 2.2, -.18);
        path("M-34 -112l6 -2", null, "white", 2.2);
        path("M-205 -68Q-173 -73 -137 -66L-133 -46Q-165 -41 -201 -47Z", "#fffdf7", ink, 2);
        path("M-200 -61Q-173 -64 -140 -59M-199 -54Q-173 -56 -142 -52", null, ink, 1.9);
        headlight(-201, -63, 11, boop);
        headlight(-135, -59, 15, boop);
        path("M-214 -45Q-165 -33 -118 -47L-114 -39Q-158 -25 -208 -36Q-216 -37 -214 -45Z", "#fff5dc", ink, 2.6);
        path("M175 -50L197 -56Q204 -55 199 -48L175 -41Z", "#fff5dc", ink, 2.5);
        path("M178 -88Q206 -85 193 -70L180 -74Z", t > 2.39 ? "#ffdf98" : "#fa8294", ink, 2.2);
        path("M182 -84l7 2", null, "white", 1.8);
        for (const cx of [-83, 135]) {
            tr(cx, -40);
            path("M-49 13C-48 -24 -30 -48 0 -48C29 -48 43 -27 44 8L37 12Q29 -30 0 -32Q-32 -29 -39 14Z", "white", ink, 2.5);
            path("M-43 -25Q-33 -46 -13 -51", null, ink, 1.4);
            end();
        }
        if (boop > .1) {
            tr(-219, -68, 0, boop);
            path("M-7 -13l-15 -14M-11 0l-22 -2M-7 13l-17 10", null, "#e49a19", 3.5);
            end();
        }
        end();
        wheel(-83, rot);
        wheel(135, rot + tau * .82 * step(2.34, 2.59));
        reaction();
        const ex = step(1.42, 1.55) * (1 - step(1.72, 1.83));
        if (ex > 0) {
            tr(-82, -207, -.34, ex * (1 + .18 * pulse(1.73, .06)));
            path("M-5 -36 Q0 -42 6 -36L3 -10Q0 -6 -3 -10Z", gold, ink, 2.3);
            dot(0, 1, 4.5, gold, ink, 2.3);
            end();
        }
        end();
    }
    const pos = u => {
        const a = w + 225 * s, b = max(.348 * w, 310 * s), k = ramp(0, 1.65, u), back = ramp(2.52, 4.27, u);
        return mix(a, b, 1 - pow(1 - k, 1.43)) - s * 6 * Math.exp(-(((u - 1.64) / .055) ** 2)) + s * 7 * Math.exp(-(((u - 1.78) / .09) ** 2)) - s * 10 * Math.exp(-(((u - 2.54) / .09) ** 2)) + (a - b) * pow(back, 1.48);
    };
    function garden() {
        c.fillStyle = paperColor;
        c.fillRect(0, 0, w, h);
        c.fillStyle = roadColor;
        c.fillRect(0, base, w, 2 * s);
        for (const side of [-1, 1]) {
            tr(side < 0 ? 0 : w, base, 0, side < 0 ? s : -s, s);
            for (let i = 0; i < Math.min(11, Math.floor(w / s / 115)); i++) {
                const x = 15 + i * 27, hh = (34 + 35 * (1 + sin(i * 8 + side))) * (1 - i * .049), sway = sin(t * 3 + i * .45) * .1;
                tr(x, 0, sway + .17 * cos(i));
                path("M0 0Q-6 " + (-hh * .55) + " 0 " + (-hh), null, "#607956", 2.5);
                path("M-2 -8Q-19 -10 -20 -24Q-6 -21 -2 -8M-2 -14Q3 -32 14 -31Q15 -16 -2 -14", "#88a476");
                if (i % 3 === 1)
                    oval(-1, -hh + 6, 6, 12, "#a4b989", null, 0, .28);
                else
                    flower(0, -hh, hh * .14 + 8, [4, 3, 1, 4, 1, 2][i % 6], sway);
                end();
            }
            end();
        }
        c.save();
        c.setLineDash([18 * s, 22 * s]);
        c.lineDashOffset = -pos(t) * .12;
        c.strokeStyle = roadColor;
        c.globalAlpha = .28;
        c.lineWidth = 2 * s;
        c.beginPath();
        c.moveTo(0, base + 39 * s);
        c.lineTo(w, base + 39 * s);
        c.stroke();
        c.restore();
    }
    function curtain(x) {
        const spread = min(118 * s, w * .13);
        if (x <= 0) {
            garden();
        }
        else if (x < w) {
            c.save();
            c.beginPath();
            c.rect(x, 0, w - x, h);
            c.clip();
            garden();
            c.restore();
        }
        c.save();
        c.fillStyle = grad(x - spread, 0, x + spread, 0, "#ffffff00", "#ffffff30", "#ffffffb8", "#ffffffff", "#ffffffba", "#ffffff38", "#ffffff00");
        c.fillRect(x - spread, 0, 2 * spread, h);
        for (let i = 0; i < Math.ceil(h / (spread * .55)) + 2; i++) {
            const y = (i - .5) * spread * .55 + sin(t * 1.8 + i) * spread * .18;
            const cx = x + sin(i * 2.3 + t * 2.1) * spread * .46;
            const radius = spread * (.72 + .14 * cos(i * 1.2 + t * 2.4));
            const fog = c.createRadialGradient(cx, y, 0, cx, y, radius);
            fog.addColorStop(0, "#ffffffae");
            fog.addColorStop(.56, "#ffffff55");
            fog.addColorStop(1, "#ffffff00");
            c.fillStyle = fog;
            c.fillRect(cx - radius, y - radius, 2 * radius, 2 * radius);
        }
        c.restore();
    }
    function wake(x, scale, front) {
        const strength = step(2.51, 2.86) * (1 - step(4.04, 4.33));
        if (!strength)
            return;
        tr(x, base, 0, scale);
        for (let i = 0; i < 3; i++) {
            const progress = ramp(2.46 + i * .21, 3.86 + i * .21);
            if (progress <= 0 || progress >= 1)
                continue;
            const angle = progress * tau * .89 + i * .22;
            const size = 42 + i * 10;
            const px = -168 - 85 * progress - size * sin(angle);
            const py = -28 - 120 * progress + size * (cos(angle) - .45);
            tr(px, py, -.24 - angle * .54, 1, front ? .55 : .83);
            c.globalAlpha = strength * sin(progress * pi) * (front ? .48 : .87);
            const haze = c.createRadialGradient(0, 0, 4, 0, 0, 114);
            haze.addColorStop(0, "#fff");
            haze.addColorStop(.48, "#ffffffb0");
            haze.addColorStop(1, "#fff0");
            dot(0, 0, 114, haze);
            if (front) {
                path("M-91 6C-65 -19 -7 -32 22 -16S44 34 8 26Q-12 20 4 6", null, "#ffffffde", 4.2);
                path("M-65 -12Q-26 -39 8 -30", null, "#fff", 2);
            }
            end();
        }
        if (front) {
            for (let j = 0; j < 3; j++) {
                const p = ramp(2.55 + j * .18, 3.59 + j * .18);
                c.globalAlpha = .62 * strength * sin(pi * p);
                const px = -50 + j * 116 - 168 * p;
                const fog = c.createRadialGradient(px, -12, 2, px, -12, 76);
                fog.addColorStop(0, "#fff");
                fog.addColorStop(1, "#fff0");
                oval(px, -12, 76, 28, fog);
            }
        }
        end();
    }
    function dust(scale) {
        for (let i = 0; i < 6; i++) {
            const st = (i < 3 ? 1.4 : 2.67) + (i % 3) * .08, a = ramp(st, st + .46);
            if (a === 0 || a === 1)
                continue;
            const side = i < 3 ? 1 : -1;
            tr(pos(st) + scale * side * (136 + 100 * a + sin(i * 28) * 30), base - scale * (14 + (i % 4 * 19 + 23) * a), a * i * .3, scale * (.4 + sin(a * pi)));
            c.globalAlpha *= 1 - ease(a);
            if (i % 3 === 1)
                star(0, 0, 7, gold);
            else
                dot(0, 0, 10, "#fbfbfb", "#c8c8c8", 1);
            end();
        }
    }
    const driveRate = .8;
    const arrivalDelay = .95;
    const hornStart = 1.74;
    const brakeTime = arrivalDelay + 1.65 / driveRate;
    const reverseTime = brakeTime + (2.52 - 1.65);
    const exitTime = reverseTime + (4.27 - 2.52) / driveRate;
    const duration = exitTime + (5 - 4.27);
    function sceneTime(time) {
        if (time < brakeTime)
            return (time - arrivalDelay) * driveRate;
        if (time < reverseTime)
            return 1.65 + time - brakeTime;
        if (time < exitTime)
            return 2.52 + (time - reverseTime) * driveRate;
        return 4.27 + time - exitTime;
    }
    function draw(time) {
        const rate = (time >= arrivalDelay && time < brakeTime) || (time >= reverseTime && time < exitTime) ? driveRate : 1;
        if (playingHorn && time >= arrivalDelay) {
            playingHorn = false;
            sound.currentTime = sceneTime(time);
        }
        if (sound.playbackRate !== rate)
            sound.playbackRate = rate;
        t = sceneTime(time);
        w = cv.width;
        h = cv.height;
        s = min(w / 720, h / 795);
        base = h * .5 + 105 * s;
        c.lineCap = "round";
        c.lineJoin = "round";
        let x = pos(t), vel = (pos(t + .001) - pos(t - .001)) * 500, edge = mix(-180 * s, min(w * .18, pos(1.65) - 229 * s), step(1.12, 1.94)) + pow(ramp(2.53, 4.33), 1.48) * (w + 237 * s - max(.348 * w, 310 * s));
        edge += step(4.08, 4.49) * (max(0, max(.348 * w, 310 * s) - min(w * .18, pos(1.65) - 229 * s) - 237 * s) + 175 * s);
        if (edge > 0)
            c.clearRect(0, 0, w, h);
        if (edge < w + 165 * s) {
            if (t <= 1.12)
                garden();
            else
                curtain(edge);
        }
        const carScale = s * (1 - .12 * (1 - step(480, 720, innerWidth)));
        wake(x, carScale, false);
        dust(carScale);
        if (t >= 0 && t < 4.27)
            car(x, vel, (x - w / 2) / (40 * carScale), carScale);
        wake(x, carScale, true);
        return { progress: step(4.24, 4.99), entryY: (base - 141 * s) * innerWidth / w };
    }
    let playingHorn = false;
    function stopSound() {
        playingHorn = false;
        sound.pause();
    }
    function startSound(at) {
        stopSound();
        playingHorn = at < arrivalDelay;
        sound.currentTime = playingHorn ? hornStart + at : sceneTime(at);
        sound.muted = false;
        return sound.play();
    }
    return { draw, duration, reverseTime, startSound, stopSound };
}
