import AboutHome from '../../components/AboutHome';
import ExperienceSlider from '../../components/ExperienceSlider';
import SkillsBox from '../../components/SkillsBox';
import EducationHome from '../../components/EducationHome';
import ChapterRail from '../../components/ChapterRail';

const ABOUT_CHAPTERS = [
  { id: 'about', label: 'Profile', num: '01' },
  { id: 'experience', label: 'Record', num: '02' },
  { id: 'skills', label: 'Stack', num: '03' },
  { id: 'offclock', label: 'Off clock', num: '04' },
];

export default function AboutPage() {
  return (
    <>
      <ChapterRail items={ABOUT_CHAPTERS} />
      <main className="relative overflow-x-clip">
        <AboutHome />
        <ExperienceSlider />
        <SkillsBox compact />
        <EducationHome />
      </main>
    </>
  );
}
