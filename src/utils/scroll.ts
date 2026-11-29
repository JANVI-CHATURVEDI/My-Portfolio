import type Lenis from 'lenis';
let lenis: Lenis | null = null;
export function setLenis(instance: Lenis | null) {
    lenis = instance;
}
export function getLenis() {
    return lenis;
}
export function scrollToId(id: string, offset = 0) {
    const el = document.getElementById(id);
    if (!el)
        return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    if (lenis) {
        lenis.resize();
        lenis.scrollTo(top, { duration: 1.2 });
    }
    else {
        window.scrollTo({ top, behavior: 'smooth' });
    }
}
export function lockScroll(locked: boolean) {
    if (!lenis)
        return;
    if (locked)
        lenis.stop();
    else
        lenis.start();
}
