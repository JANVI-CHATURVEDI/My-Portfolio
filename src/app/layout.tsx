import './globals.css';
import './portfolio.css';
import '../components/features/activity-footer/activity-footer.css';
import '../components/features/quick-note.css';
import '../components/cute/cute.css';
import '../components/daisy-reveal.css';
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
});

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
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
  if (location.pathname === '/') root.classList.add('ct-daisy-active');
})();
`;

const introCriticalCss = `
#ct-daisy{position:fixed;inset:0;z-index:9998;overflow:hidden;background:#fff}
#ct-daisy>*{visibility:hidden}
html.ct-daisy-active,html.ct-daisy-active body{overflow:hidden!important}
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
        {/* Covers the page from the very first paint, even before the
            stylesheet / hydration is ready, so the intro always comes first. */}
        <style dangerouslySetInnerHTML={{ __html: introCriticalCss }} />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>#ct-daisy{display:none!important}html.ct-daisy-active,html.ct-daisy-active body{overflow:visible!important}</style>',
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
