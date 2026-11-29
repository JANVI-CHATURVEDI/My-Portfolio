'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { ArrowUpRight, Code } from 'lucide-react';
import type { IconName } from 'tech-stack-icons';
const StackIcon = dynamic(() => import('tech-stack-icons'), { ssr: false });
import { SiLeaflet } from 'react-icons/si';
import { FaMobileAlt, FaPlug, FaNetworkWired } from 'react-icons/fa';
import { skillCategories, skillMeta, skillsByCategory, type SkillCategory, } from '../data/content';
import { EASE } from '../lib/motion';
function tech(name: IconName) {
    return function Tech({ size, className }: {
        size?: number;
        className?: string;
    }) {
        return <StackIcon name={name} className={className} style={{ width: size, height: size }}/>;
    };
}
const ICONS: Record<string, React.ComponentType<{
    size?: number;
    className?: string;
}>> = {
    Python: tech('python'),
    Java: tech('java'),
    JavaScript: tech('js'),
    HTML5: tech('html5'),
    CSS3: tech('css3'),
    'React.js': tech('react'),
    'Next.js': tech('nextjs'),
    'Tailwind CSS': tech('tailwindcss'),
    Bootstrap: tech('bootstrap5'),
    'Responsive Web Design': FaMobileAlt,
    Django: tech('django'),
    'Django REST Framework': tech('django'),
    'REST API Development': FaPlug,
    'API Integration': FaNetworkWired,
    PostgreSQL: tech('postgresql'),
    SQLite: tech('sqlite'),
    MongoDB: tech('mongodb'),
    Neon: tech('neon'),
    Firebase: tech('firebase'),
    Appwrite: tech('appwrite'),
    Git: tech('git'),
    GitHub: tech('github'),
    'VS Code': tech('vscode'),
    PyCharm: tech('pycharm'),
    Postman: tech('postman'),
    Vercel: tech('vercel'),
    Figma: tech('figma'),
    Docker: tech('docker'),
    Flutter: tech('flutter'),
    'Leaflet.js': SiLeaflet,
};
const NOTES: Record<string, string> = {
    Languages: 'The base layer.',
    'Frontend Development': 'The part you touch.',
    'Backend Development': 'Where the logic lives.',
    'Databases & Backend Services': 'State, kept honest.',
    'Tools & Platforms': 'The bench.',
    'Additional Technologies': 'The rest of the shelf.',
};
const MOBILE_GROUPS: {
    num: string;
    name: string;
    tools: {
        label: string;
        icon?: string;
    }[];
}[] = [
    { num: '01', name: 'Language', tools: [{ label: 'Python' }, { label: 'Java' }, { label: 'JavaScript' }] },
    { num: '02', name: 'Frontend', tools: [{ label: 'HTML5' }, { label: 'CSS3' }, { label: 'React', icon: 'React.js' }, { label: 'Next.js' }, { label: 'Tailwind CSS' }] },
    { num: '03', name: 'Backend', tools: [{ label: 'Django' }, { label: 'Django REST Framework' }] },
    { num: '04', name: 'Database', tools: [{ label: 'PostgreSQL' }, { label: 'SQLite' }, { label: 'MongoDB' }] },
    { num: '05', name: 'Tools', tools: [{ label: 'Git' }, { label: 'Docker' }, { label: 'Figma' }] },
];
const groups = skillCategories.filter((category): category is Exclude<SkillCategory, 'All'> => category !== 'All');
const total = Object.keys(skillMeta).length;
function MobileChips() {
    return (<div className="m-chip-groups md:hidden" aria-label="Tools I use">
      {MOBILE_GROUPS.map((group) => (<section key={group.name} className="m-chip-group" aria-label={`${group.num} ${group.name}`}>
          <p className="m-chip-label">{group.num} {group.name}</p>
          <ul className="m-chip-row" role="list">
            {group.tools.map((tool) => {
                const Icon = ICONS[tool.icon ?? tool.label] ?? Code;
                return (<li key={tool.label} role="listitem" className="tool-chip" title={tool.label}>
                <Icon size={16} aria-hidden="true"/>
                <span className="tool-chip__name">{tool.label}</span>
              </li>);
            })}
          </ul>
        </section>))}
    </div>);
}
export default function SkillsBox() {
    const [active, setActive] = useState<Exclude<SkillCategory, 'All'>>('Frontend Development');
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const skills = skillsByCategory(active);
    const index = groups.indexOf(active);
    return (<section id="skills" data-chapter className="relative flex min-h-[100svh] flex-col overflow-hidden py-20 sm:py-24 max-md:overflow-visible">
      <div className="shell">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3">
          <span className="micro text-ink/50">04 — The stack</span>
          <span className="micro hidden text-ink/50 sm:block">
            {total} tools · {groups.length} areas
          </span>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="display-lg max-md:hidden">
              The tools <span className="serif-italic">behind it.</span>
            </h2>

            <div className="mt-8 border-t border-ink/10">
              {groups.map((group, i) => {
            const isActive = group === active;
            return (<button key={group} type="button" onMouseEnter={() => setActive(group)} onFocus={() => setActive(group)} onClick={() => setActive(group)} data-hv="skill" aria-pressed={isActive} className="group flex w-full items-center justify-between gap-4 border-b border-ink/10 py-3.5 text-left">
                    <span className="flex items-baseline gap-3">
                      <span className={`micro-sm transition-colors duration-300 ${isActive ? 'text-ink' : 'text-ink/30'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className={`text-[clamp(1.15rem,2vw,1.6rem)] tracking-[-0.02em] transition-all duration-500 ${isActive ? 'text-ink' : 'text-ink/35 group-hover:text-ink/70'}`}>
                        {group}
                      </span>
                    </span>
                    <span className={`micro-sm transition-all duration-500 ${isActive ? 'translate-x-0 text-ink' : '-translate-x-1 text-ink/25'}`}>
                      {skillsByCategory(group).length}
                    </span>
                  </button>);
        })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:self-center">
            <div className="glass relative flex min-h-[300px] flex-col rounded-[4px] p-5 sm:p-7">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="micro-sm text-ink/40">{NOTES[active]}</p>
                  <p className="display-md mt-2">{active}</p>
                </div>
                <span className="numeral text-[3.5rem] text-ink/12">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-6 h-px w-full bg-ink/10"/>

              <AnimatePresence mode="wait">
                <motion.div key={active} initial={isReduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={isReduced ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }} className="mt-5 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
                  {skills.map((name) => {
            const Icon = ICONS[name] ?? Code;
            return (<div key={name} className="group flex items-center gap-3 border-b border-ink/[0.07] py-3">
                        <Icon size={17} className="shrink-0 text-ink/45 transition-colors duration-300 group-hover:text-ink"/>
                        <span className="text-[12.5px] leading-tight text-ink/75 transition-colors duration-300 group-hover:text-ink">
                          {name}
                        </span>
                      </div>);
        })}
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="micro-sm text-ink/35">
                  {skills.length} tools in this area
                </span>
                <a href="https://github.com/JANVI-CHATURVEDI" target="_blank" rel="noopener noreferrer" className="link-line text-[12px] font-medium">
                  See them in use
                  <ArrowUpRight size={12}/>
                </a>
              </div>
            </div>
          </div>
        </div>

        <h2 className="m-stack-heading md:hidden">
          The tools <span className="serif-italic">behind it.</span>
        </h2>

        <MobileChips />

        <div className="marquee mt-9 border-y border-ink/10 py-3">
          <div className="marquee-track">
            {[0, 1].map((copyIndex) => (<span key={copyIndex} aria-hidden={copyIndex === 1} className="flex items-center">
                {Object.keys(skillMeta).map((name) => (<span key={name} className="flex items-center">
                    <span className="micro px-4 text-ink/45">{name}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/20"/>
                  </span>))}
              </span>))}
          </div>
        </div>
      </div>
    </section>);
}
