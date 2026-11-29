'use client';
import { useEffect } from 'react';
const MIN_STAY_MS = 5000;
export default function MinStay({ ms = MIN_STAY_MS }: {
    ms?: number;
}) {
    useEffect(() => {
        const unlockAt = performance.now() + ms;
        const blocksNavigation = (target: EventTarget | null) => {
            if (!(target instanceof Element))
                return false;
            const anchor = target.closest('a[href]');
            if (!(anchor instanceof HTMLAnchorElement))
                return false;
            if (anchor.target === '_blank' || anchor.hasAttribute('download'))
                return false;
            const href = anchor.getAttribute('href') ?? '';
            if (href === '' || href.startsWith('#'))
                return false;
            if (/^(mailto:|tel:|javascript:)/i.test(href))
                return false;
            let url: URL;
            try {
                url = new URL(href, window.location.href);
            }
            catch {
                return false;
            }
            if (url.origin !== window.location.origin)
                return false;
            if (url.pathname === window.location.pathname && url.search === window.location.search)
                return false;
            return true;
        };
        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented)
                return;
            if (e.button !== 0)
                return;
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
                return;
            if (performance.now() >= unlockAt)
                return;
            if (blocksNavigation(e.target)) {
                e.preventDefault();
                e.stopPropagation();
            }
        };
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
    }, [ms]);
    return null;
}
