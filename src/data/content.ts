export interface ProjectDemo {
    src: string;
    aspectRatio: string;
}

export interface Project {
    id: number;
    name: string;
    slug?: string;
    image: string;
    demo?: ProjectDemo;
    description: string;
    longDescription?: string;
    contribution?: string;
    primaryStack?: string[];
    status: "completed" | "in-progress";
    tags: string[];
    link?: string;
    github?: string;
    sampleBook?: string;
    unlisted?: boolean;
    year?: string;
    role?: string;
    team?: string;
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
const oddspaceStack = ["Next.js", "TypeScript", "Supabase", "SVG", "IndexedDB"];

export const oddspace = {
    id: 0,
    name: "Oddspace",
    image: "/doodle/oddspace.webp",
    demo: { src: "/doodle/oddspace.mp4", aspectRatio: "16 / 9" },
    description: "Turn photos into shareable flipbooks.",
    longDescription: "I built a browser-based scrapbook studio where photos become interactive flipbooks. People can create illustrated spreads, turn their own photos into stickers, connect pages and invite friends to build a book together.",
    contribution: "My work covered the SVG editor, local-first draft storage and collaborative editing, including field-level conflict handling that keeps unsynced work recoverable.",
    status: "completed",
    primaryStack: oddspaceStack,
    tags: [...oddspaceStack, "React", "Zustand", "PostgreSQL", "MediaPipe", "Cloudflare Workers AI", "Vitest", "Playwright"],
    link: "https://somewhereodd.vercel.app/",
    sampleBook: "https://somewhereodd.vercel.app/s/demo",
    github: "https://github.com/JANVI-CHATURVEDI/Oddspace",
    year: "2027",
    role: "Full-stack Developer",
} satisfies Project;

export const projects: Project[] = [
    {
        id: 6,
        name: "SwachDrishti",
        image: "/images/project-swachdrishti.jpg",
        demo: { src: "/videos/project-demos/swachdrishti.mp4", aspectRatio: "16 / 9" },
        description: "From waste report to verified cleanup.",
        longDescription: "I connected citizen reports, supervisor dispatch and worker routes in one map-based app. Each job carries the reasons for its priority and a way for residents to challenge a cleanup.",
        status: "completed",
        tags: ["Django", "React", "Leaflet.js", "Django REST Framework", "Tailwind CSS", "PostgreSQL"],
        link: "https://swachdrishti.vercel.app",
        github: "https://github.com/JANVI-CHATURVEDI/SwachDrishti",
        year: "2026",
        role: "Solo Developer",
    },
    {
        id: 7,
        name: "CivicConnect",
        slug: "civicconnect-ai",
        image: "/images/project-civicconnect-hero.jpg",
        demo: { src: "/videos/project-demos/civicconnect.mp4", aspectRatio: "8 / 5" },
        description: "Track a repair from report to resident sign-off.",
        longDescription: "I built a reporting system that follows a street issue from a resident’s photo through staff assignment, repair and public tracking. Residents can reopen a case if the fix fails.",
        status: "in-progress",
        tags: ["Django", "PostgreSQL", "Leaflet", "Django REST Framework", "Docker", "Render"],
        link: "https://civicconnect-z7u1.onrender.com/",
        github: "https://github.com/JANVI-CHATURVEDI/CivicConnect",
        year: "2026",
        role: "Solo Developer",
    },
    {
        id: 1,
        name: "TWEET",
        image: "/images/project-tweet-preview.jpg",
        demo: { src: "/videos/project-demos/tweet.mp4", aspectRatio: "8 / 5" },
        description: "Follow people, topics and evolving stories.",
        longDescription: "I built a Django publishing app where readers can follow one creator’s work on a topic, subscribe to a single post as it evolves and trace what it inspires.",
        status: "completed",
        tags: ["Django", "PostgreSQL", "Django Channels", "Python", "Django REST Framework", "JavaScript", "Playwright"],
        link: "https://tweet-hveo.onrender.com/",
        github: "https://github.com/JANVI-CHATURVEDI/TWEET",
        year: "2025–26",
        role: "Solo Developer",
    },
    oddspace,
    {
        id: 2,
        unlisted: true,
        name: "Dev LinkTree",
        image: "/images/project-devlinktree.jpg",
        description: "A drag-and-drop canvas for your links.",
        longDescription: "I built a desktop canvas for arranging social links, photos and editable notes. The editor runs in the browser, with direct control over the position and appearance of each block.",
        status: "in-progress",
        tags: ["HTML", "Tailwind CSS", "Vanilla JavaScript"],
        link: "https://dev-link-tree.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/DevLinkTree",
        year: "2025",
        role: "Solo Developer",
    },
    {
        id: 4,
        name: "Sāra Coffee Roasters",
        slug: "coffee-shop",
        image: "/images/project-sara-roasters-hero.jpg?v=2",
        demo: { src: "/videos/project-demos/sara-coffee.mp4", aspectRatio: "16 / 9" },
        description: "Find a coffee, brew it or try checkout.",
        longDescription: "I designed an illustrated storefront for a fictional Bengaluru café and built the backend for guest checkout. A coffee recommendation carries through to a recipe, a bag and a Razorpay test order.",
        status: "completed",
        tags: ["React", "TypeScript", "PostgreSQL", "Node.js", "Razorpay", "Vercel", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "React Hook Form", "Zod", "Playwright"],
        link: "https://sara-roasters.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/Cofeeshop",
        year: "2026",
        role: "Designer & Developer",
    },
    {
        id: 5,
        name: "Travel Explorer",
        image: "/images/project-travel.jpg",
        demo: { src: "/videos/project-demos/travel-explorer.mp4", aspectRatio: "16 / 9" },
        description: "Compare places, seasons and daily costs.",
        longDescription: "I built a map-based guide that combines a curated destination list with weather, historical rainfall and nearby places. Travellers can see why a month ranks well and share the search that got them there.",
        status: "in-progress",
        tags: ["React", "Leaflet.js", "React Router", "Vite", "Tailwind CSS"],
        link: "https://travel-destination-explorer-neon.vercel.app/",
        github: "https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer",
        year: "2026",
        role: "Solo Developer",
    },
    {
        id: 8,
        name: "Kissa",
        image: "/images/project-kissa.jpg",
        demo: { src: "/videos/project-demos/kissa.mp4", aspectRatio: "16 / 9" },
        description: "A family home rebuilt from memory.",
        longDescription: "In Kissa, families describe a home and rebuild it in 3D. I built Memories, where relatives leave stories on objects, and led testing across the site.",
        status: "completed",
        tags: ["Next.js", "Three.js", "TypeScript", "React", "React Three Fiber", "Supabase", "Sarvam AI", "Playwright", "Vitest"],
        link: "https://kissa-sage.vercel.app/",
        github: "https://github.com/Shivamsinghmer/kissa",
        year: "2026",
        role: "Developer",
        team: "BRX Devs",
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
        skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Zustand", "Framer Motion", "Leaflet"],
    },
    {
        title: "Backend",
        note: "the part that decides",
        color: "#0f7a52",
        skills: ["Python", "Django", "Django REST Framework", "Django Channels", "Node.js", "Zod"],
    },
    {
        title: "Data & APIs",
        note: "what powers the features",
        color: "#2461d6",
        skills: ["PostgreSQL", "SQLite", "Django ORM", "Supabase", "OpenStreetMap", "Open-Meteo", "Razorpay (test mode)"],
    },
    {
        title: "Testing & deployment",
        note: "how I check and ship",
        color: "#b8336f",
        skills: ["Playwright", "Vitest", "PGlite", "Git", "GitHub", "Vite", "Docker", "Render", "Vercel"],
    },
];
export const socials: SocialLink[] = [
    { label: "GitHub", url: "https://github.com/JANVI-CHATURVEDI" },
    { label: "LinkedIn", url: "https://linkedin.com/in/janvi1010" },
    { label: "X / Twitter", url: "https://x.com/janvi_0x" },
    { label: "Email", url: "mailto:janvichaturvedi82@gmail.com" },
    { label: "Resume", url: "https://drive.google.com/file/d/15Ib6Xr4-UN7ON3BZvNLy9jFr9yXYiLLq/view?usp=sharing" },
];
