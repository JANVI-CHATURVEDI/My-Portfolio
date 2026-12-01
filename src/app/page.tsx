import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';
import SkillsBox from '../components/SkillsBox';
import ChapterRail from '../components/ChapterRail';
import PortfolioHomePage from '../components/portfolio/HomePage';
import HomeActivitySection from '../components/portfolio/HomeActivitySection';

const isNewDesign = process.env.NEXT_PUBLIC_NEW_DESIGN === 'true';

const HOME_CHAPTERS = [
  { id: 'home', label: 'Index', num: '01' },
  { id: 'projects', label: 'Work', num: '02' },
  { id: 'skills', label: 'Stack', num: '03' },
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
        <FeaturedProjects />
        <SkillsBox />
      </main>
    </>
  );
}
