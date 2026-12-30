import './globals.css';
import './portfolio.css';
import '../components/features/activity-footer/activity-footer.css';
import '../components/features/quick-note.css';
import '../components/cute/cute.css';
import '../components/sequential-preloader.css';
import type { Metadata, Viewport } from 'next';
import {
  Baloo_2,
  Caveat,
  Inter,
} from 'next/font/google';
import MotionProvider from '../components/MotionProvider';
import SmoothScroll from '../components/SmoothScroll';
import CustomCursor from '../components/CustomCursor';
import FloatingPuff from '../components/FloatingPuff';
import ScrollIllumination from '../components/ScrollIllumination';
import { ThemeProvider } from '../components/ThemeProvider';
import CuteShell from '../components/cute/CuteShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
  preload: false,
});

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-friendly',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Janvi Chaturvedi — Full-Stack Developer',
  description:
    'Full-stack developer in Kanpur, India. Django, React and PostgreSQL — civic platforms, quiet interfaces, and the backends behind them.',
  openGraph: {
    title: 'Janvi Chaturvedi — Full-Stack Developer',
    description:
      'Civic platforms, quiet interfaces, and the backends behind them. Built by Janvi in Kanpur, India.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'dark light',
};

const themeInitScript = `
(function(){
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('portfolio:theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (prefersDark ? 'dark' : 'light');
    root.dataset.theme = theme;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.colorScheme = theme;
  } catch (e) {}
  if (location.pathname !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('ct-intro-active');

  var boopTimer;
  function previewButton() {
    if (!root.classList.contains('ct-intro-active') || document.querySelector('.floating-puff #cw.is-positioned')) return null;
    return document.querySelector('#ct-intro[data-stage="enter"] .intro-puff');
  }
  function followPointer(event) {
    var button = previewButton();
    if (!button) return;
    var rect = button.getBoundingClientRect();
    var x = event.clientX - rect.left - rect.width / 2;
    var y = event.clientY - rect.top - rect.height / 2;
    var distance = Math.max(48, Math.hypot(x, y));
    root.style.setProperty('--puff-preview-x', (x / distance * 5) + 'px');
    root.style.setProperty('--puff-preview-y', (y / distance * 4) + 'px');
  }
  function boop(event) {
    if (event.target !== previewButton()) return;
    event.stopPropagation();
    root.style.setProperty('--puff-preview-hearts', '1');
    window.clearTimeout(boopTimer);
    boopTimer = window.setTimeout(function () {
      root.style.removeProperty('--puff-preview-hearts');
    }, 520);
  }
  function stopPreview() {
    window.removeEventListener('pointermove', followPointer);
    window.removeEventListener('click', boop, true);
    window.removeEventListener('puff:ready', stopPreview);
    window.removeEventListener('intro:done', stopPreview);
    window.clearTimeout(boopTimer);
    root.style.removeProperty('--puff-preview-x');
    root.style.removeProperty('--puff-preview-y');
    root.style.removeProperty('--puff-preview-hearts');
  }
  window.addEventListener('pointermove', followPointer, { passive: true });
  window.addEventListener('click', boop, true);
  window.addEventListener('puff:ready', stopPreview);
  window.addEventListener('intro:done', stopPreview);
})();
`;

const introCriticalCss = `
#ct-intro{position:fixed;inset:0;z-index:9998;overflow:hidden;background-color:var(--ct-intro-bg,#fff);color:var(--ct-intro-fg,#191919)}
[data-theme=dark] #ct-intro{--ct-intro-bg:#000;--ct-intro-fg:#fff}
#ct-intro>*{visibility:hidden}
html.ct-intro-active,html.ct-intro-active body{overflow:hidden!important}
@media(prefers-reduced-motion:no-preference){
  html.ct-intro-active:not(:has(#ct-intro[data-stage=exit])) .ct-shell{visibility:hidden;opacity:0}
}
@media(prefers-reduced-motion:reduce){#ct-intro{display:none!important}}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-design="cute"
      className={`${inter.variable} ${caveat.variable} ${baloo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any" />
        <style dangerouslySetInnerHTML={{ __html: introCriticalCss }} />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>#ct-intro{display:none!important}html.ct-intro-active,html.ct-intro-active body{overflow:visible!important}</style>',
          }}
        />
        <ThemeProvider>
          <SmoothScroll />
          <MotionProvider>
            <CuteShell>{children}</CuteShell>
            <ScrollIllumination />
            <FloatingPuff />
            <CustomCursor />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
