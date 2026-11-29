'use client';
import { useEffect, useState } from 'react';
const PHRASES = [
    'SHIP FAST',
    'THINK DEEP',
    'BUILD BOLD',
    'BREAK TEMPLATES',
    'OWN THE STACK',
    'DIGITAL ALCHEMY',
    'ZERO TO ONE',
    'CRAFT OVER HYPE',
    'SILENCE THE NOISE',
    'MAKE IT MATTER',
    'LOGIC × SOUL',
    'FROM CHAOS TO CODE',
];
export default function PhraseRotator() {
    const [state, setState] = useState({ current: 0, prev: -1 });
    useEffect(() => {
        const id = window.setInterval(() => {
            setState((s) => ({ current: (s.current + 1) % PHRASES.length, prev: s.current }));
        }, 1000);
        return () => window.clearInterval(id);
    }, []);
    return (<div className="phrase-rotator relative flex h-[1.2em] w-full items-center justify-center" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
      {PHRASES.map((text, i) => {
            const active = i === state.current;
            const exit = i === state.prev;
            return (<div key={text} style={{
                    position: 'absolute',
                    whiteSpace: 'nowrap',
                    fontWeight: 500,
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                    fontSize: 'clamp(3.8rem, 10vw, 8.2rem)',
                    color: '#fff',
                    opacity: active ? 1 : 0,
                    transform: active
                        ? 'translateY(0) scale(1)'
                        : exit
                            ? 'translateY(-30px) scale(1.03)'
                            : 'translateY(40px) scale(0.96)',
                    transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                }}>
            {text}
          </div>);
        })}
    </div>);
}
