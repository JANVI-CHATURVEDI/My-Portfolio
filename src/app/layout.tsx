import './globals.css';
import type { Metadata, Viewport } from 'next';
import PageTransition from '../components/PageTransition';
import MotionProvider from '../components/MotionProvider';
import SmoothScroll from '../components/SmoothScroll';
import CustomCursor from '../components/CustomCursor';
import Preloader from '../components/Preloader';
import FooterBar from '../components/FooterBar';
import FloatingPuff from '../components/FloatingPuff';
export const metadata: Metadata = {
    title: 'Janvi Chaturvedi — Full-Stack Developer',
    description: 'Full-stack developer in Kanpur, India. Django, React and PostgreSQL — civic platforms, quiet interfaces, and the backends behind them.',
    openGraph: {
        title: 'Janvi Chaturvedi — Full-Stack Developer',
        description: 'Full-stack developer in Kanpur, India. Civic platforms, quiet interfaces, and the backends behind them.',
        type: 'website',
    },
};
export const viewport: Viewport = {
    themeColor: '#f1efe9',
    colorScheme: 'light',
};
export default function RootLayout({ children, }: {
    children: React.ReactNode;
}) {
    return (<html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@300;400&display=swap" rel="stylesheet"/>
      </head>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <MotionProvider>
          <Preloader />
          <CustomCursor />
          <PageTransition>
            {children}
            <FooterBar />
          </PageTransition>
          <FloatingPuff />
        </MotionProvider>
      </body>
    </html>);
}
