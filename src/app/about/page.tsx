import AboutHome from '../../components/AboutHome';
import SkillsBox from '../../components/SkillsBox';
import EducationHome from '../../components/EducationHome';
import ChapterRail, { type ChapterItem } from '../../components/ChapterRail';

const ABOUT_CHAPTERS: ChapterItem[] = [
  { id: 'about', label: 'Profile', icon: 'profile' },
  { id: 'skills', label: 'Stack', icon: 'stack' },
  { id: 'offclock', label: 'Off clock', icon: 'sparkle' },
];

export default function AboutPage() {
  return (
    <>
      <ChapterRail items={ABOUT_CHAPTERS} />
      <main className="relative overflow-x-clip">
        <AboutHome />
        <SkillsBox compact />
        <EducationHome />
      </main>
    </>
  );
}
