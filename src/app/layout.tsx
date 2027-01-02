import './globals.css';
import './portfolio.css';
import '../components/features/activity-footer/activity-footer.css';
import '../components/features/quick-note.css';
import '../components/cute/cute.css';
import '../components/sequential-preloader.css';
import type { Metadata, Viewport } from 'next';
import {
  Baloo_2,
  Inter,
} from 'next/font/google';
import { ThemeProvider } from '../components/ThemeProvider';
import { caveat } from './handwriting';
import PortfolioFrame from '../components/PortfolioFrame';
import { INTRO_SEEN_KEY } from '../lib/intro';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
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
  themeColor: '#ffffff',
  colorScheme: 'light',
};

const themeInitScript = `
(function(){
  var root = document.documentElement;
  var phone = window.frameElement && window.frameElement.getAttribute('data-phone');
  if (phone) root.dataset.phone = phone;
  try {
    if (localStorage.getItem('portfolio:theme') === 'dark') {
      root.dataset.theme = 'dark';
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    }
  } catch (e) {}
  if (location.pathname === '/' && (
    /^#(home|experience|projects|stack|quick-note|site-footer|v2-af-panel-activity)$/.test(location.hash)
    || new URLSearchParams(location.search).get('intro') === 'zip'
  )) {
    location.replace('/classic' + location.search + location.hash);
    return;
  }
  if (window.self !== window.top || location.pathname !== '/classic' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (new URLSearchParams(location.search).get('intro') === 'zip' || localStorage.getItem('${INTRO_SEEN_KEY}') !== '1') root.classList.add('ct-intro-active');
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
          <PortfolioFrame>{children}</PortfolioFrame>
        </ThemeProvider>
      </body>
    </html>
  );
}
