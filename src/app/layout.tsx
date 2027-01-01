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
import { INTRO_SEEN_KEY } from '../lib/intro';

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
  if (window.self !== window.top && new URLSearchParams(location.search).has('puff-drive')) return;
  try {
    if (localStorage.getItem('${INTRO_SEEN_KEY}') !== '1') root.classList.add('ct-intro-active');
  } catch (e) {}
})();
`;

const introCriticalCss = `
#ct-intro{display:none;position:fixed;inset:0;z-index:9998;overflow:hidden;background:var(--ct-bg,#fcfcfc);color:var(--ct-ink,#171619);font-family:${caveat.style.fontFamily},cursive}
html.ct-intro-active #ct-intro{display:block}
html[data-theme=dark] #ct-intro{background:var(--ct-bg,#000)}
html.ct-intro-active #ct-intro[data-ready]{background:transparent}
html.ct-intro-active,html.ct-intro-active body{overflow:hidden!important;overscroll-behavior:none}
html.ct-intro-active:not(:has(#ct-intro[data-ready])) .ct-shell,
html.ct-intro-active .floating-puff:not([data-arriving]){opacity:0}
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
