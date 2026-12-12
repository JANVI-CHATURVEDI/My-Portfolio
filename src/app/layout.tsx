import './globals.css';
import './portfolio.css';
import '../components/portfolio/activity-footer/activity-footer.css';
import '../components/portfolio/quick-note.css';
import '../components/cute/cute.css';
import type { Metadata, Viewport } from 'next';
import {
  Baloo_2,
  Bricolage_Grotesque,
  Caveat,
  Chewy,
  Instrument_Serif,
  Inter,
  Pinyon_Script,
  Space_Grotesk,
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

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-signature',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: 'variable',
  variable: '--font-bricolage',
  display: 'swap',
});

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-friendly',
  display: 'swap',
});

const playful = Chewy({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-playful',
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
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-design="cute"
      className={`${inter.variable} ${caveat.variable} ${spaceGrotesk.variable} ${pinyonScript.variable} ${instrumentSerif.variable} ${bricolage.variable} ${baloo.variable} ${playful.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any" />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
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
