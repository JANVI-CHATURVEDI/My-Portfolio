import AboutHome from '../../components/AboutHome';
import SkillsBox from '../../components/SkillsBox';
import EducationHome from '../../components/EducationHome';
import ChapterRail from '../../components/ChapterRail';
import QuickNoteComposer from '../../components/portfolio/QuickNoteComposer';

const ABOUT_CHAPTERS = [
  { id: 'about', label: 'Profile', num: '01' },
  { id: 'skills', label: 'Stack', num: '02' },
  { id: 'offclock', label: 'Off clock', num: '03' },
  { id: 'quick-note', label: 'Quick note', num: '04' },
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
