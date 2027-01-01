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
    status: "completed" | "in-progress";
    tags: string[];
    link?: string;
    github?: string;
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
export const projects: Project[] = [
    {
        id: 6,
        name: "SwachDrishti",
        image: "/images/project-swachdrishti.jpg",
        demo: { src: "/videos/project-demos/swachdrishti.mp4", aspectRatio: "16 / 9" },
        description: "See the waste. Spark the action.",
        longDescription: "A full-stack civic sanitation app where citizens report waste on a map, AI triages it with a heuristic fallback, and supervisors dispatch workers through a priority-ranked queue. The loop closes with after-photo proof, an AI cleanup score, and citizen verification.",
        status: "completed",
        tags: ["Django", "Django REST Framework", "React", "Tailwind CSS", "PostgreSQL", "Leaflet.js", "Gemini AI"],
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
        description: "Report a street issue, follow the repair, and see local progress on a public map.",
        longDescription: "A civic reporting platform that connects residents, officers, and state teams from the first report to the confirmed repair. The redesigned homepage brings recent reports and the public map into view, while Civic Pulse lets anyone explore local service data and outcomes.",
        status: "in-progress",
        tags: ["Django", "Django REST Framework", "Supabase PostgreSQL", "Leaflet", "GSAP", "Docker", "Render", "Gemini AI"],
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
        description: "Speak Freely. Stay Anonymous.",
        longDescription: "A Django microblogging app with the core social primitives: profiles, tweets with photos, hashtags synced on every save, likes, comments, reposts, and ranked username search — all with owner-only edit/delete checks.",
        status: "completed",
        tags: ["Django", "Python", "Tailwind CSS", "PostgreSQL", "Cloudinary"],
        github: "https://github.com/JANVI-CHATURVEDI/TWEET",
        year: "2025",
        role: "Solo Developer",
    },
    {
        id: 2,
        name: "Dev LinkTree",
        image: "/images/project-devlinktree.jpg",
        description: "Drag, drop, style — your links, your layout.",
        longDescription: "A frontend-only link-in-bio builder in vanilla JavaScript. You can add draggable image blocks and editable notes, style them live, and change the background — all in the browser, with no backend wired up yet.",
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
        image: "/images/project-sara-roasters-hero.jpg",
        demo: { src: "/videos/project-demos/sara-coffee.mp4", aspectRatio: "16 / 9" },
        description: "A coffee finder with Razorpay test checkout.",
        longDescription: "I designed and built a full-stack storefront for a fictional Bengaluru café. The coffee finder pairs Indian beans with a grind and recipe. My checkout API validates stock and pricing, stores orders in PostgreSQL, and confirms Razorpay test payments through signed webhooks.",
        status: "completed",
        tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Razorpay", "Vercel", "Vite", "Tailwind CSS", "Framer Motion", "Zustand", "React Hook Form", "Zod", "Playwright"],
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
        description: "Discover the world, live as it happens.",
        longDescription: "A React travel guide that pulls live photos, weather, places, and country facts from free public APIs instead of hard-coded content. It includes a 12-month “best time to visit” climate score, URL-synced filters, and a Leaflet map.",
        status: "in-progress",
        tags: ["React", "Vite", "Tailwind CSS", "Leaflet.js", "React Router"],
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
        description: "Walk through a remembered family home and leave stories on the objects inside.",
        longDescription: "Kissa lets families revisit a home together in 3D. I built the Memories experience and was the primary tester for the site. I ran a full usability session with a friend, collected feedback, reported bugs, and verified fixes on real phones and in automated tests.",
        status: "completed",
        tags: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Supabase", "Sarvam AI", "Playwright", "Vitest"],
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
