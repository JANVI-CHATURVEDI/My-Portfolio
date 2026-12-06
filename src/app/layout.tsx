import './globals.css';
import './portfolio.css';
import '../components/portfolio/activity-footer/activity-footer.css';
import '../components/portfolio/quick-note.css';
import type { Metadata, Viewport } from 'next';
import { Baloo_2, Bricolage_Grotesque, Chewy, IBM_Plex_Mono, Instrument_Serif, Pinyon_Script, Space_Grotesk } from 'next/font/google';
import PageTransition from '../components/PageTransition';
import MotionProvider from '../components/MotionProvider';
import SmoothScroll from '../components/SmoothScroll';
import CustomCursor from '../components/CustomCursor';
import FooterBar from '../components/FooterBar';
import FloatingPuff from '../components/FloatingPuff';
import BottomDock from '../components/BottomDock';
import CommandPalette from '../components/CommandPalette';
import { ThemeProvider } from '../components/ThemeProvider';
import ThemeToggle from '../components/portfolio/ThemeToggle';
import PortfolioDock from '../components/portfolio/PortfolioDock';
import PortfolioCommandPalette from '../components/portfolio/PortfolioCommandPalette';
import PortfolioFooter from '../components/portfolio/PortfolioFooter';
import ScrollReveal from '../components/ScrollReveal';

const isNewDesign = process.env.NEXT_PUBLIC_NEW_DESIGN === 'true';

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

const plexMono = IBM_Plex_Mono({
    subsets: ['latin'],
    weight: ['400', '500'],
    variable: '--font-plex-mono',
    display: 'swap',
});

const baloo = Baloo_2({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    variable: '--font-friendly',
    display: 'swap',
});

const playful = Chewy({
    subsets: ['latin'],
    weight: '400',
    variable: '--font-playful',
    display: 'swap',
});

export const metadata: Metadata = isNewDesign
    ? {
          title: 'Janvi',
          description: 'Software engineer in Kanpur, India. Pipelines, quiet interfaces, and systems that just work.',
          openGraph: {
              title: 'Janvi',
              description: 'Software engineer in Kanpur, India. Pipelines, quiet interfaces, and systems that just work.',
              type: 'website',
          },
      }
    : {
          title: 'Janvi Chaturvedi — Full-Stack Developer',
          description: 'Full-stack developer in Kanpur, India. Django, React and PostgreSQL — civic platforms, quiet interfaces, and the backends behind them.',
          openGraph: {
              title: 'Janvi Chaturvedi — Full-Stack Developer',
              description: 'Full-stack developer in Kanpur, India. Civic platforms, quiet interfaces, and the backends behind them.',
              type: 'website',
          },
      };

export const viewport: Viewport = {
    themeColor: isNewDesign
        ? [
              { media: '(prefers-color-scheme: light)', color: '#f7f7f5' },
              { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
          ]
        : [
              { media: '(prefers-color-scheme: light)', color: '#f6f5fa' },
              { media: '(prefers-color-scheme: dark)', color: '#0e0d12' },
          ],
    colorScheme: 'dark light',
};

const themeInitScript = `
(function(){
  var root = document.documentElement;
  if (root.dataset.design === 'v2') {
    try {
      root.dataset.blackholeIntro =
        sessionStorage.getItem('portfolio:blackhole-intro-seen') === 'true'
          ? 'seen'
          : 'pending';
    } catch (e) {
      root.dataset.blackholeIntro = 'pending';
    }
    window.setTimeout(function () {
      if (root.dataset.blackholeIntro === 'pending') root.dataset.blackholeIntro = 'seen';
    }, 10000);
  }
  try {
    var saved = localStorage.getItem('portfolio:theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : 'light';
    root.dataset.theme = theme;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    if (isNewDesign) {
        return (
          <html
            lang="en"
            data-theme="light"
            data-design="v2"
            className={`${spaceGrotesk.variable} ${pinyonScript.variable} ${instrumentSerif.variable} ${bricolage.variable} ${plexMono.variable} ${baloo.variable} ${playful.variable}`}
            suppressHydrationWarning
          >
            <head>
              <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
              <link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any" />
            </head>
            <body className={`${spaceGrotesk.className} font-sans antialiased`}>
              <ThemeProvider>
                <SmoothScroll />
                <MotionProvider>
                  <CustomCursor />
                  <ThemeToggle />
                  <PortfolioCommandPalette />
                  <PageTransition>
                    {children}
                    <PortfolioFooter />
                  </PageTransition>
                  <ScrollReveal />
                  <PortfolioDock />
                  <FloatingPuff />
                </MotionProvider>
              </ThemeProvider>
            </body>
          </html>
        );
    }

    return (
      <html lang="en" data-theme="light" suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" sizes="any" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body className="font-sans antialiased">
          <ThemeProvider>
            <SmoothScroll />
            <MotionProvider>
              <CustomCursor />
              <CommandPalette />
              <PageTransition>
                {children}
                <FooterBar />
              </PageTransition>
              <ScrollReveal />
              <BottomDock />
              <FloatingPuff />
            </MotionProvider>
          </ThemeProvider>
        </body>
      </html>
    );
}
