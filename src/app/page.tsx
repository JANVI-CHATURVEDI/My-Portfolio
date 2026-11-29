import Hero from '../components/Hero';
import AboutHome from '../components/AboutHome';
import FeaturedProjects from '../components/FeaturedProjects';
import SkillsBox from '../components/SkillsBox';
import ExperienceSlider from '../components/ExperienceSlider';
import EducationHome from '../components/EducationHome';
import HomeConnect from '../components/HomeConnect';
import ChapterRail from '../components/ChapterRail';
import MinStay from '../components/MinStay';
export default function HomePage() {
    return (<>
      <ChapterRail />
      <MinStay ms={5000}/>
      <main className="relative overflow-x-clip">
        <Hero />
        <AboutHome />
        <FeaturedProjects />
        <SkillsBox />
        <ExperienceSlider />
        <EducationHome />
        <HomeConnect />
      </main>
    </>);
}
