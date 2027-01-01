import type { IconType } from 'react-icons';
import {
  SiAppwrite,
  SiBootstrap,
  SiCss,
  SiDart,
  SiDjango,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLeaflet,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiReactrouter,
  SiRazorpay,
  SiSqlite,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';

export interface TechIconMeta {
  name: string;
  icon: IconType;
  colorDark: string;
  colorLight: string;
}

export const TECH_ICONS: Record<string, TechIconMeta> = {
  'Three.js': {
    name: 'Three.js',
    icon: SiThreedotjs,
    colorDark: '#F2F2F2',
    colorLight: '#0A0A0A',
  },
  'Node.js': {
    name: 'Node.js',
    icon: SiNodedotjs,
    colorDark: '#83CD29',
    colorLight: '#39782C',
  },
  'React Router': {
    name: 'React Router',
    icon: SiReactrouter,
    colorDark: '#FF7777',
    colorLight: '#C82735',
  },
  Vite: {
    name: 'Vite',
    icon: SiVite,
    colorDark: '#B79AFF',
    colorLight: '#7254DA',
  },
  Django: {
    name: 'Django',
    icon: SiDjango,
    colorDark: '#44B78B',
    colorLight: '#092E20',
  },
  'Django REST Framework': {
    name: 'Django REST Framework',
    icon: SiDjango,
    colorDark: '#44B78B',
    colorLight: '#092E20',
  },
  React: {
    name: 'React',
    icon: SiReact,
    colorDark: '#61DAFB',
    colorLight: '#087EA4',
  },
  'React.js': {
    name: 'React.js',
    icon: SiReact,
    colorDark: '#61DAFB',
    colorLight: '#087EA4',
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    colorDark: '#38BDF8',
    colorLight: '#0284C7',
  },
  PostgreSQL: {
    name: 'PostgreSQL',
    icon: SiPostgresql,
    colorDark: '#6094E8',
    colorLight: '#336791',
  },
  'Leaflet.js': {
    name: 'Leaflet.js',
    icon: SiLeaflet,
    colorDark: '#78C845',
    colorLight: '#199900',
  },
  Python: {
    name: 'Python',
    icon: SiPython,
    colorDark: '#4B8BBE',
    colorLight: '#306998',
  },
  Docker: {
    name: 'Docker',
    icon: SiDocker,
    colorDark: '#38A1F3',
    colorLight: '#2496ED',
  },
  'Gemini AI': {
    name: 'Gemini AI',
    icon: SiGooglegemini,
    colorDark: '#8E75FF',
    colorLight: '#5B3DF5',
  },
  'Vanilla JS': {
    name: 'JavaScript',
    icon: SiJavascript,
    colorDark: '#F7DF1E',
    colorLight: '#B59B00',
  },
  JavaScript: {
    name: 'JavaScript',
    icon: SiJavascript,
    colorDark: '#F7DF1E',
    colorLight: '#B59B00',
  },
  TypeScript: {
    name: 'TypeScript',
    icon: SiTypescript,
    colorDark: '#3178C6',
    colorLight: '#235A97',
  },
  Appwrite: {
    name: 'Appwrite',
    icon: SiAppwrite,
    colorDark: '#FD366E',
    colorLight: '#D81E5B',
  },
  'Next.js': {
    name: 'Next.js',
    icon: SiNextdotjs,
    colorDark: '#F2F2F2',
    colorLight: '#0A0A0A',
  },
  HTML: {
    name: 'HTML5',
    icon: SiHtml5,
    colorDark: '#E34F26',
    colorLight: '#C53B16',
  },
  HTML5: {
    name: 'HTML5',
    icon: SiHtml5,
    colorDark: '#E34F26',
    colorLight: '#C53B16',
  },
  CSS3: {
    name: 'CSS3',
    icon: SiCss,
    colorDark: '#2965F1',
    colorLight: '#1552D6',
  },
  Bootstrap: {
    name: 'Bootstrap',
    icon: SiBootstrap,
    colorDark: '#9B6BFF',
    colorLight: '#7952B3',
  },
  SQLite: {
    name: 'SQLite',
    icon: SiSqlite,
    colorDark: '#5CA8E6',
    colorLight: '#003B57',
  },
  MongoDB: {
    name: 'MongoDB',
    icon: SiMongodb,
    colorDark: '#47A248',
    colorLight: '#2F7A32',
  },
  Firebase: {
    name: 'Firebase',
    icon: SiFirebase,
    colorDark: '#FFCA28',
    colorLight: '#C77700',
  },
  Git: {
    name: 'Git',
    icon: SiGit,
    colorDark: '#F05032',
    colorLight: '#D4381E',
  },
  GitHub: {
    name: 'GitHub',
    icon: SiGithub,
    colorDark: '#F2F2F2',
    colorLight: '#0A0A0A',
  },
  Postman: {
    name: 'Postman',
    icon: SiPostman,
    colorDark: '#FF6C37',
    colorLight: '#D94E1F',
  },
  Vercel: {
    name: 'Vercel',
    icon: SiVercel,
    colorDark: '#F2F2F2',
    colorLight: '#0A0A0A',
  },
  Figma: {
    name: 'Figma',
    icon: SiFigma,
    colorDark: '#F24E1E',
    colorLight: '#D13B0E',
  },
  Flutter: {
    name: 'Flutter',
    icon: SiFlutter,
    colorDark: '#54C5F8',
    colorLight: '#02569B',
  },
  Dart: {
    name: 'Dart',
    icon: SiDart,
    colorDark: '#54C5F8',
    colorLight: '#02569B',
  },
  'Razorpay API': {
    name: 'Razorpay API',
    icon: SiRazorpay,
    colorDark: '#2B84EA',
    colorLight: '#0A5AC2',
  },
  Wireframing: {
    name: 'Wireframing',
    icon: SiFigma,
    colorDark: '#F24E1E',
    colorLight: '#D13B0E',
  },
  Prototyping: {
    name: 'Prototyping',
    icon: SiFigma,
    colorDark: '#F24E1E',
    colorLight: '#D13B0E',
  },
  'User Flows': {
    name: 'User Flows',
    icon: SiFigma,
    colorDark: '#F24E1E',
    colorLight: '#D13B0E',
  },
};

export function getTechIcon(name: string): TechIconMeta | null {
  if (name === 'Leaflet') return TECH_ICONS['Leaflet.js'];
  if (name === 'Django Channels') return { ...TECH_ICONS.Django, name };
  return TECH_ICONS[name] ?? null;
}
