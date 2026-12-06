import AboutHome from '../../components/AboutHome';
import SkillsBox from '../../components/SkillsBox';
import EducationHome from '../../components/EducationHome';
import ChapterRail, { type ChapterItem } from '../../components/ChapterRail';
import QuickNoteComposer from '../../components/portfolio/QuickNoteComposer';

const ABOUT_CHAPTERS: ChapterItem[] = [
  { id: 'about', label: 'Profile', icon: 'profile' },
  { id: 'skills', label: 'Stack', icon: 'stack' },
  { id: 'offclock', label: 'Off clock', icon: 'sparkle' },
  { id: 'quick-note', label: 'Quick note', icon: 'mail' },
];

export default function AboutPage() {
  return (
    <>
      <ChapterRail items={ABOUT_CHAPTERS} />
      <main className="relative overflow-x-clip">
        <AboutHome />
        <SkillsBox compact />
        <EducationHome />
        <QuickNoteComposer />
      </main>
    </>
  );
}
