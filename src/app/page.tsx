import type { Metadata, Viewport } from 'next';
import { Instrument_Serif } from 'next/font/google';
import { caveat } from './handwriting';
import Profile from './doodle/Profile';
import './doodle/doodle.css';
import './doodle/profile.css';
import './doodle/play.css';
import './doodle/panels.css';
import './doodle/files.css';
import './doodle/toolkit.css';
import './doodle/phone.css';

const editorial = Instrument_Serif({
  variable: '--archive-serif',
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Janvi’s Archive — Janvi Chaturvedi',
  description: 'A paper archive of Janvi Chaturvedi’s projects, experience and tools. Full-stack developer in Kanpur, India.',
};

export const viewport: Viewport = { themeColor: '#141413', colorScheme: 'dark' };

export default function HomePage() {
  return <Profile fonts={caveat.variable + ' ' + editorial.variable} />;
}
