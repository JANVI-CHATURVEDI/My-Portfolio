import { oddspace } from '../../data/content';
import { featuredProjects, toProjectCard } from '../../data/portfolio';

export const stackLayers = [
  {
    title: "Backend", note: "Backend", projectId: 1,
    skills: ["Python", "Django", "Django REST Framework", "REST APIs", "Django Channels"],
    example: "My feed test checks that Django loads 50 posts in at most 10 database queries.",
  },
  {
    title: "Frontend", note: "Frontend", projectId: 4,
    skills: ["React", "JavaScript", "Tailwind CSS", "Next.js", "Bootstrap", "HTML5", "CSS3", "TypeScript", "Zustand"],
    example: "I used Zustand to keep your coffee bag intact when you come back to the shop.",
  },
  {
    title: "3D & maps", note: "3D & Maps", projectId: 5,
    skills: ["Three.js", "Leaflet", "OpenStreetMap"],
    example: "I put filters in the URL so a shared link opens the same map and destination list.",
  },
  {
    title: "Storage", note: "Data & Storage", projectId: 0,
    skills: ["PostgreSQL", "MongoDB", "SQLite", "Neon", "Firebase", "Appwrite", "Supabase", "IndexedDB"],
    example: "I saved guest drafts and photos in IndexedDB so you can start a book without an account.",
  },
  {
    title: "Mobile", note: "Mobile", projectId: null,
    skills: ["Flutter", "Dart"],
    example: "I built features across Flutter apps and the Django services behind them.",
  },
  {
    title: "Testing", note: "Testing", projectId: 8,
    skills: ["Playwright", "Vitest"],
    example: "In Playwright, I made the older request finish last to catch stale memories on screen.",
  },
  {
    title: "Tools", note: "Tools", projectId: 7,
    skills: ["Git", "GitHub", "Docker", "Vercel", "Postman", "Figma"],
    example: "I packaged the Django app with Docker for deployment on Render.",
  },
  {
    title: "APIs + AI", note: "AI & Integrations", projectId: 6,
    skills: ["Razorpay", "Delhivery", "Gemini API", "Wikipedia API", "Open-Meteo", "Sarvam AI"],
    example: "If Gemini can’t classify a report, my dispatch flow falls back to text and filename rules.",
  },
];

const archiveEntries = [
  { id: 8, title: "Kissa", short: "Kissa", github: "https://github.com/Shivamsinghmer/kissa", live: "https://kissa-sage.vercel.app/", extra: { label: "Walkthrough", href: "https://kissa-sage.vercel.app/walkthrough.html" }, tools: "Next.js · TypeScript · Three.js · Supabase · Sarvam AI", summary: "Walk through a family home in 3D and leave stories on objects. I built the bilingual Memories panel and led end-to-end testing on real devices." },
  { id: 1, title: "TWEET", short: "TWEET", github: "https://github.com/JANVI-CHATURVEDI/TWEET", live: "https://tweet-hveo.onrender.com/", extra: { label: "Walkthrough", href: "https://github.com/JANVI-CHATURVEDI/TWEET#demo" }, tools: "Django · PostgreSQL · Channels · Playwright", summary: "A social platform for anonymous conversations and long-form series. I added a regression test that holds a 50-post feed to 10 database queries." },
  {
    id: oddspace.id, title: oddspace.name, short: oddspace.name,
    github: oddspace.github, live: oddspace.link,
    extra: { label: "Sample book", href: oddspace.sampleBook },
    tools: oddspace.primaryStack.join(" · "),
    summary: oddspace.longDescription,
  },
  { id: 7, title: "CivicConnect", short: "CivicConnect", github: "https://github.com/JANVI-CHATURVEDI/CivicConnect", live: "https://civicconnect-z7u1.onrender.com/", extra: { label: "Walkthrough", href: "https://github.com/JANVI-CHATURVEDI/CivicConnect#see-it-in-action" }, tools: "Django REST Framework · PostgreSQL · Leaflet · Docker", summary: "Follow a street repair from complaint to resolution. I built the staff workflows, status history and a public map that keeps private report data out of view." },
  { id: 6, title: "SwachDrishti", short: "SwachDrishti", github: "https://github.com/JANVI-CHATURVEDI/SwachDrishti", live: "https://swachdrishti.vercel.app/", tools: "Django REST Framework · React · PostgreSQL · Leaflet · Gemini", summary: "Report waste by GPS and follow the cleanup. I built the dispatch map and a priority system that keeps working when Gemini is offline." },
  { id: 4, title: "Sāra Coffee Roasters", short: "Sāra Coffee", github: "https://github.com/JANVI-CHATURVEDI/Cofeeshop", live: "https://sara-roasters.vercel.app/", extra: { label: "Test checkout", href: "https://github.com/JANVI-CHATURVEDI/Cofeeshop#test-checkout" }, tools: "React · TypeScript · Zustand · PostgreSQL · Razorpay Test Mode", summary: "Find beans for your brew and try a test checkout. I built the shop, server-side price and stock checks, and Razorpay webhook verification." },
  { id: 5, title: "Travel Destination Explorer", short: "Travel Explorer", github: "https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer", live: "https://travel-destination-explorer-neon.vercel.app/", extra: { label: "Walkthrough", href: "https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer#demo" }, tools: "React · React Router · Leaflet · Open-Meteo · OpenStreetMap", summary: "Compare weather, nearby places and trip costs on a map. I put filters in the URL so a friend can open the same search." },
];

export const files = featuredProjects.map(project => {
  const entry = archiveEntries.find(item => item.id === project.id);
  if (!entry || !project.demo) throw new Error('Missing archive entry or demo for ' + project.name);
  return {
    ...entry,
    image: project.image,
    video: project.demo.src,
    detailHref: toProjectCard(project).detailHref,
    contribution: project.contribution,
    status: project.status === 'completed' ? 'Completed' : 'In development',
    year: project.year,
    role: [project.role, project.team].filter(Boolean).join(' · '),
  };
});

export type ArchiveFile = typeof files[number];
