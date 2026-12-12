export interface Project {
    id: number;
    name: string;
    image: string;
    description: string;
    longDescription?: string;
    status: "completed" | "in-progress";
    tags: string[];
    link?: string;
    github?: string;
    features?: string[];
    year?: string;
    role?: string;
}
export interface Experience {
    title: string;
    company: string;
    period: string;
    current?: boolean;
    points: string[];
    tech?: string[];
    certificate?: {
        label: string;
        href: string;
    };
}
export interface Education {
    degree: string;
    institution: string;
    location: string;
    period: string;
    current?: boolean;
}
export interface Quote {
    text: string;
    source: string;
    lang?: string;
}
export type RecognitionKind =
    | "trophy"
    | "finalist"
    | "bronze"
    | "code"
    | "award"
    | "internship";
export interface Certification {
    title: string;
    issuer: string;
    year?: string;
    note: string;
    href?: string;
    kind?: RecognitionKind;
}
interface SocialLink {
    label: string;
    url: string;
}
export const projects: Project[] = [
    {
        id: 6,
        name: "SwachDrishti",
        image: "/images/project-swachdrishti.jpg",
        description: "See the waste. Spark the action.",
        longDescription: "Full-stack civic-tech platform: citizens report garbage with GPS + photo, AI triages and scores it, supervisors dispatch workers from a live map, workers resolve with photo proof, citizens verify, and admins steer the city with insights and forecasts.",
        status: "completed",
        tags: ["Django", "React", "Tailwind CSS", "PostgreSQL", "Leaflet.js"],
        link: "https://swachdrishti.vercel.app",
        github: "https://github.com/JANVI-CHATURVEDI/SwachDrishti",
        features: ["GPS map-pin reports with AI triage", "Live dispatch queue + route optimizer", "Before/after AI cleanup audit", "Ward Cleanliness Index & forecasts", "Public transparency ledger + quiz"],
        year: "2026",
        role: "Solo Developer",
    },
    {
        id: 7,
        name: "CivicConnect AI",
        image: "/images/project-civicconnect.jpg",
        description: "Report civic issues. Get them fixed.",
        longDescription: "Civic reporting platform with transparent AI triage. Citizens file issues with photo + Hindi/Hinglish/English + voice, Gemini vision scores priority 0-100 with reasons, and staff resolve through a full lifecycle with SLA tracking, duplicates detection, and audit trail.",
        status: "in-progress",
        tags: ["Django", "Python", "PostgreSQL", "Docker", "Gemini AI"],
        github: "https://github.com/JANVI-CHATURVEDI/CivicConnect",
        features: ["Photo + multilingual + voice reports", "Gemini vision triage with fallback", "SLA tracking & escalation", "Duplicate detection + audit trail", "Dockerized deploy with health checks"],
        year: "2026",
        role: "Solo Developer",
    },
    {
        id: 1,
        name: "TWEET",
        image: "/images/project-tweet.png",
        description: "Speak Freely. Stay Anonymous.",
        longDescription: "A full-stack microblogging platform built with Django and PostgreSQL. Supports posts, likes, follows, authentication, media uploads, and optimized database filtering for performance at scale.",
        status: "completed",
        tags: ["Django", "Python", "Tailwind CSS", "PostgreSQL"],
        github: "https://github.com/JANVI-CHATURVEDI/TWEET",
        features: ["User authentication & profiles", "Posts with media uploads", "Follow / unfollow system", "Likes & engagement", "Optimized DB queries", "Responsive UI"],
        year: "2025",
        role: "Solo Developer",
    },
    {
        id: 2,
        name: "Dev LinkTree",
        image: "/images/project-devlinktree.jpg",
        description: "Drag-and-drop link builder with instant preview.",
        longDescription: "A link-in-bio builder with a drag-and-drop interface, live preview, and instant saving via localStorage. Backend integration in progress for cloud persistence.",
        status: "in-progress",
        tags: ["React", "Tailwind CSS", "Vanilla JS"],
        link: "https://dev-link-tree.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/DevLinkTree",
        features: ["Drag-and-drop editor", "Live preview", "localStorage persistence", "Mobile-first responsive", "Theme customization"],
        year: "2025",
        role: "Solo Developer",
    },
    {
        id: 3,
        name: "One-Time Secret",
        image: "/images/project-onetime.png",
        description: "Send Secrets That Only Live Once.",
        longDescription: "A secure messaging app where each message can be read only once. Includes safe media storage, automatic expiry logic, and Appwrite backend integration for robust security.",
        status: "completed",
        tags: ["React", "Appwrite", "Tailwind CSS"],
        link: "https://one-time-msg.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/one-time-msg",
        features: ["Read-once message security", "Auto-expiring secrets", "Secure media uploads", "Appwrite backend", "Clean minimal UI"],
        year: "2025",
        role: "Solo Developer",
    },
    {
        id: 4,
        name: "Coffee Shop",
        image: "/images/project-coffee.jpg",
        description: "Modern responsive landing page.",
        longDescription: "A modern, responsive landing page for a coffee shop with clean typography, mobile-first optimization, and smooth scroll-based user experience.",
        status: "completed",
        tags: ["HTML", "Tailwind CSS"],
        link: "https://cofeeshop-kappa.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/Cofeeshop",
        features: ["Mobile-first layout", "Smooth scroll animations", "Menu showcase", "Contact section", "Fast load times"],
        year: "2024",
        role: "Designer & Developer",
    },
    {
        id: 5,
        name: "Travel Explorer",
        image: "/images/project-travel.jpg",
        description: "Discover the world, live as it happens.",
        longDescription: "Live-edition travel explorer covering 24 curated places across 6 regions. Every photo, story, temperature, and country fact streams fresh from free public APIs (Wikipedia, Open-Meteo), with URL-synced explore filters, detail pages with 5-day forecasts, and an interactive Leaflet map.",
        status: "in-progress",
        tags: ["React", "Tailwind CSS", "Leaflet.js", "Vanilla JS"],
        link: "https://travel-destination-explorer-neon.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer",
        features: ["Live photos, weather & country facts via public APIs", "Explore page with URL-synced filters & sort", "Detail pages with 5-day forecast & nearby escapes", "Interactive Leaflet map with fit-bounds pins", "Cached responses with graceful offline fallback"],
        year: "2026",
        role: "Solo Developer",
    },
];
export const experience: Experience[] = [
    {
        title: "Software Developer Intern",
        company: "Ayursh",
        period: "Mar 2026 — Oct 2026",
        current: false,
        points: [
            "Engineered production REST APIs and integrated Razorpay payments and Delhivery logistics into real application workflows.",
            "Contributed to 2+ applications and 3 backend services, building features from scratch across Flutter mobile clients and Django backends, implementing dynamic filtering, and resolving production issues.",
            "Developed and maintained Python/Django backend systems with MongoDB data models, debugging across application layers and shipping production-ready features through Git workflows.",
        ],
        tech: ["Python", "Django", "Django REST Framework", "Flutter", "Dart", "MongoDB", "Razorpay API", "Delhivery API", "Git"],
        certificate: {
            label: "Internship completion certificate",
            href: "https://drive.google.com/file/d/1jiVn1nX5lSUzv_uAagApr5WJXjRGqrZl/view?usp=sharing",
        },
    },
    {
        title: "Open Source Contributor",
        company: "Zulip · CircuitVerse · wger · bugOpsX",
        period: "2025 — Present",
        current: true,
        points: [
            "Merged 6+ pull requests across production open-source repositories.",
            "Resolved UI/UX, access-control, and application issues through targeted code changes.",
            "Participated in structured code reviews and collaborative development during Hacktoberfest.",
        ],
        tech: ["Python", "Django", "JavaScript", "TypeScript", "Git", "GitHub"],
    },
    {
        title: "UI/UX Contributor",
        company: "LearnAxis",
        period: "July 2025",
        current: false,
        points: [
            "Designed UI/UX flows for a school/college management system alongside a senior-led team.",
            "Improved usability by refining navigation flow, workflow clarity, and interface consistency.",
            "Received a Certificate of Recognition for design contribution and team collaboration.",
        ],
        tech: ["Figma", "Wireframing", "Prototyping", "User Flows"],
        certificate: {
            label: "Certificate of Recognition",
            href: "https://drive.google.com/file/d/1tusDSMUl5PJI6SNy8hq49Dh_1HUZsjCT/view?usp=sharing",
        },
    },
];
export const certifications: Certification[] = [
    {
        title: "Runner-Up",
        issuer: "RE: Engineer Reality",
        note: "Second place at the RE: Engineer Reality challenge.",
        href: "https://drive.google.com/file/d/17zV3DjWvIXXNbhj6HyTQ3TTF7IUne0-E/view?usp=sharing",
        kind: "trophy",
    },
    {
        title: "Finalist",
        issuer: "TNX-CODATHON 2K26",
        year: "2026",
        note: "Made the finals at TNX-CODATHON 2K26.",
        href: "https://drive.google.com/file/d/1UxkX-Hu-4RWdrfXbnWY9atHvLexYQuKX/view?usp=sharing",
        kind: "finalist",
    },
    {
        title: "Bronze Medal",
        issuer: "Inter-Branch Kho-Kho",
        note: "Third place in the inter-branch kho-kho tournament.",
        kind: "bronze",
    },
    {
        title: "Hacktoberfest 2025 Contributor",
        issuer: "bugOpsX",
        year: "2025",
        note: "Shipped a pull request to py-libs during Hacktoberfest.",
        href: "https://github.com/bugOpsX/py-libs/pull/47",
        kind: "code",
    },
    {
        title: "Certificate of Recognition",
        issuer: "LearnAxis",
        year: "2025",
        note: "UI/UX flows and interface consistency for a school management system.",
        href: "https://drive.google.com/file/d/1tusDSMUl5PJI6SNy8hq49Dh_1HUZsjCT/view?usp=sharing",
        kind: "award",
    },
    {
        title: "Internship Completion",
        issuer: "Ayursh",
        year: "2026",
        note: "Software development internship across Django, REST APIs and Flutter.",
        href: "https://drive.google.com/file/d/1jiVn1nX5lSUzv_uAagApr5WJXjRGqrZl/view?usp=sharing",
        kind: "internship",
    },
];

export const education: Education[] = [
    {
        degree: "Bachelor of Computer Applications (BCA)",
        institution: "Dr. Virendra Swarup Institute of Computer Studies",
        location: "Kanpur, India",
        period: "2024 — 2027",
        current: true,
    },
    {
        degree: "Senior Secondary (Class XII)",
        institution: "Gulmohar Public School",
        location: "Kanpur, India · CBSE",
        period: "2023 — 2024",
    },
];
export const quote: Quote = {
    text: "For one who has conquered the mind, the mind is the best of friends; but for one who has failed to do so, the mind remains the greatest enemy.",
    lang: "बन्धुरात्मात्मनस्तस्य येनात्मैवात्मना जितः। अनात्मनस्तु शत्रुत्वे वर्तेतात्मैव शत्रुवत्॥",
    source: "Bhagavad Gita, Chapter 6, Verse 6",
};
const skillGroups = [
    'Languages',
    'Frontend Development',
    'Backend Development',
    'Databases & Backend Services',
    'Tools & Platforms',
    'Additional Technologies',
] as const;
type SkillGroup = (typeof skillGroups)[number];
export const skillMeta: Record<string, {
    category: SkillGroup;
}> = {
    Python: { category: 'Languages' },
    Java: { category: 'Languages' },
    JavaScript: { category: 'Languages' },
    HTML5: { category: 'Languages' },
    CSS3: { category: 'Languages' },
    'React.js': { category: 'Frontend Development' },
    'Next.js': { category: 'Frontend Development' },
    'Tailwind CSS': { category: 'Frontend Development' },
    Bootstrap: { category: 'Frontend Development' },
    'Responsive Web Design': { category: 'Frontend Development' },
    Django: { category: 'Backend Development' },
    'Django REST Framework': { category: 'Backend Development' },
    'REST API Development': { category: 'Backend Development' },
    'API Integration': { category: 'Backend Development' },
    PostgreSQL: { category: 'Databases & Backend Services' },
    SQLite: { category: 'Databases & Backend Services' },
    MongoDB: { category: 'Databases & Backend Services' },
    Neon: { category: 'Databases & Backend Services' },
    Firebase: { category: 'Databases & Backend Services' },
    Appwrite: { category: 'Databases & Backend Services' },
    Git: { category: 'Tools & Platforms' },
    GitHub: { category: 'Tools & Platforms' },
    'VS Code': { category: 'Tools & Platforms' },
    PyCharm: { category: 'Tools & Platforms' },
    Postman: { category: 'Tools & Platforms' },
    Vercel: { category: 'Tools & Platforms' },
    Figma: { category: 'Tools & Platforms' },
    Docker: { category: 'Additional Technologies' },
    Flutter: { category: 'Additional Technologies' },
    'Leaflet.js': { category: 'Additional Technologies' },
};
export const featuredProjectIds = [6, 7, 5, 1];

export const stackLayers: {
    title: string;
    note: string;
    color: string;
    skills: string[];
}[] = [
    {
        title: "Interface",
        note: "the part you touch",
        color: "#5b4be0",
        skills: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    },
    {
        title: "API",
        note: "the part that decides",
        color: "#0f7a52",
        skills: ["Django", "Django REST Framework", "REST API Development", "API Integration", "Python", "Java"],
    },
    {
        title: "Data",
        note: "the part that remembers",
        color: "#2461d6",
        skills: ["PostgreSQL", "SQLite", "MongoDB", "Neon", "Firebase", "Appwrite"],
    },
    {
        title: "Shipping",
        note: "the part that gets it out",
        color: "#b8336f",
        skills: ["Git", "GitHub", "Docker", "Vercel", "Postman", "Figma", "VS Code", "PyCharm", "Flutter", "Leaflet.js"],
    },
];
export const socials: SocialLink[] = [
    { label: "GitHub", url: "https://github.com/JANVI-CHATURVEDI" },
    { label: "LinkedIn", url: "https://linkedin.com/in/janvi1010" },
    { label: "X / Twitter", url: "https://x.com/janvi_0x" },
    { label: "Email", url: "mailto:janvichaturvedi82@gmail.com" },
    { label: "Resume", url: "https://drive.google.com/file/d/15Ib6Xr4-UN7ON3BZvNLy9jFr9yXYiLLq/view?usp=sharing" },
];
