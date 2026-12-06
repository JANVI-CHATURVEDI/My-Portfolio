import Hero from '../components/Hero';
import ProjectsShowcase from '../components/ProjectsShowcase';
import SkillsBox from '../components/SkillsBox';
import ChapterRail, { type ChapterItem } from '../components/ChapterRail';
import PortfolioHomePage from '../components/portfolio/HomePage';
import HomeActivitySection from '../components/portfolio/HomeActivitySection';
import QuickNoteShelf from '../components/portfolio/QuickNoteShelf';
import NotesKeptCollection from '../components/portfolio/NotesKeptCollection';

const isNewDesign = process.env.NEXT_PUBLIC_NEW_DESIGN === 'true';

const HOME_CHAPTERS: ChapterItem[] = [
  { id: 'home', label: 'Index', icon: 'stack' },
  { id: 'projects', label: 'Work', icon: 'sparkle' },
  { id: 'skills', label: 'Stack', icon: 'stack' },
];

export default function HomePage() {
  if (isNewDesign) {
    return (
      <>
        <PortfolioHomePage />
        <HomeActivitySection />
      </>
    );
  }

  return (
    <>
      <ChapterRail items={HOME_CHAPTERS} />
      <main className="relative overflow-x-clip">
        <Hero />
        <ProjectsShowcase />
        <QuickNoteShelf />
        <NotesKeptCollection />
        <SkillsBox />
      </main>
    </>
  );
}
