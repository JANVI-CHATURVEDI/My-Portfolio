/** Case-study copy per project, sourced from the project research document. */

export interface WorkflowStep {
  num: string;
  title: string;
  body: string;
}

export interface ArchitectureHighlight {
  title: string;
  body: string;
}

export interface ProjectDetailContent {
  overview: string;
  howItWorks: WorkflowStep[];
  underTheHood: {
    intro: string;
    flow: string[];
    parts: ArchitectureHighlight[];
  };
  learnings: string;
}

export const projectDetails: Record<number, ProjectDetailContent> = {
  6: {
    overview:
      'I built SwachDrishti because most civic complaint systems stop at "someone reported something." I wanted the full loop: a citizen drops a pin and a photo, the system decides how urgent it is, a worker gets a clear route, and the citizen can actually confirm the cleanup happened. AI helps with triage and before/after scoring, but the app never depends on it — if Gemini is down, a simple rule engine still does the job.',
    howItWorks: [
      {
        num: '01',
        title: 'Report',
        body:
          'Open the map, drop a GPS pin, add a photo. The system suggests a category and severity (Gemini vision when available, keyword rules otherwise) and quietly checks for near-duplicates within about 100 metres.',
      },
      {
        num: '02',
        title: 'Prioritise & dispatch',
        body:
          'Severity, how many nearby reports exist, age, recurrence and whether it\'s a sensitive area all feed a single priority score. The score comes with a plain-English "why this priority" list. Supervisors assign from a live map; workers see a priority-weighted route.',
      },
      {
        num: '03',
        title: 'Close the loop',
        body:
          'Worker uploads an after-photo and gets an AI cleanup score from 0–100. The original reporter can confirm the fix or reopen it with a reason. Admins get ward cleanliness, hotspot clusters and short forecasts.',
      },
    ],
    underTheHood: {
      intro:
        'React + Vite on the front, Django + DRF + PostgreSQL on the back, Gemini as an optional layer behind deterministic rules.',
      flow: ['React + Leaflet UI', 'Django REST API', 'PostgreSQL / Neon', 'Gemini + heuristics'],
      parts: [
        {
          title: 'AI that fails open',
          body:
            'One service tries Gemini first for text, vision and cleanup comparison. If the key is missing or the response is messy, the heuristic path runs and the result still records which source was used.',
        },
        {
          title: 'Explainable priority',
          body:
            'The scoring function returns the number, the level (CRITICAL → LOW) and the list of factors that produced it. Those factors are stored on the report so the UI can show them.',
        },
        {
          title: 'Map-first operations',
          body:
            'Pins, dispatch markers and route polylines all live in Leaflet. Density of reports also drives hotspot detection.',
        },
      ],
    },
    learnings:
      'The biggest lesson was that AI is useful only when the product still works without it. Designing the heuristic path forced me to write down the actual domain rules instead of hiding behind the model. I also learned that a priority number is useless to a supervisor unless you can explain it in one sentence. And building four different role surfaces (citizen, worker, supervisor, admin) taught me how quickly permission logic spreads if you don\'t centralise it early.',
  },

  7: {
    overview:
      'CivicConnect started from a simple frustration: most public issue trackers either hide what happens after you submit, or they publish more personal data than they should. I wanted a system where every status change is auditable, staff can only see what their role and location allow, and the public map only ever shows privacy-safe information. AI can suggest a category or priority, but it is always labelled as a suggestion — never a decision.',
    howItWorks: [
      {
        num: '01',
        title: 'File the issue',
        body:
          'Photo + map pin. EXIF location is pulled when present and metadata is stripped. Before you submit, the system can offer a category and priority suggestion (Gemini or plain rules).',
      },
      {
        num: '02',
        title: 'Move it through a real lifecycle',
        body:
          'Officers and admins change status through a fixed transition matrix. Every change is scoped by role, state and department, and the status update plus its audit event are written in the same database transaction.',
      },
      {
        num: '03',
        title: 'Resolve and show the public only what is safe',
        body:
          'Hazard reports take a short SLA and escalation path. Citizens can confirm or reopen a resolution. Civic Pulse shows rounded coordinates and blurred photos — never exact location, name or internal notes.',
      },
    ],
    underTheHood: {
      intro:
        'Django (server-rendered views + DRF API) sharing one service layer, PostgreSQL, Docker, CSP headers and rate limits.',
      flow: ['Django views + DRF', 'Shared services', 'PostgreSQL', 'Civic Pulse (public)'],
      parts: [
        {
          title: 'Atomic lifecycle',
          body:
            'select_for_update locks the row; status and StatusEvent are saved together so the timeline cannot lie.',
        },
        {
          title: 'One permission source',
          body:
            'Role, state and department checks live in a single module and are reused by dashboards, maps, exports and the API.',
        },
        {
          title: 'Privacy by allow-list',
          body:
            'The public queryset only exposes approved fields. Coordinates are rounded, photos are blurred, and tests check that sensitive keys never appear.',
        },
      ],
    },
    learnings:
      'I used to think "hide the button in the template" was enough for permissions. This project forced me to treat every queryset and mutation as a security boundary. I also learned that auditability is not just logging — it is making it structurally hard for the current state and the history to disagree. And designing the public surface taught me that privacy is easier when you decide the allow-list first instead of trying to strip things later.',
  },

  1: {
    overview:
      'TWEET is the project where I learned how the basic social primitives actually fit together in a relational database. Profiles, tweets with photos, hashtags that stay clean when you edit, likes that toggle without duplicates, comments, and reposts that still point back to the original.',
    howItWorks: [
      {
        num: '01',
        title: 'Account & post',
        body:
          'Sign up creates a user and a linked profile with an optional avatar. You can write a tweet with a photo; only the owner can edit or delete it.',
      },
      {
        num: '02',
        title: 'Tags & engagement',
        body:
          'Hashtags are pulled from the text on every save, lowercased, and kept in sync. Likes toggle, comments attach to the tweet, and a repost creates a new tweet that still remembers the original.',
      },
      {
        num: '03',
        title: 'Find people',
        body:
          'Search ranks exact username matches above partial ones. Each profile shows that person’s tweets.',
      },
    ],
    underTheHood: {
      intro:
        'A server-rendered Django MVT app with Tailwind templates, relational models for the social graph, Cloudinary for media, and PostgreSQL in production (SQLite locally).',
      flow: ['Django views + templates', 'Tweet / Tag / Like models', 'PostgreSQL', 'Cloudinary media'],
      parts: [
        {
          title: 'Clean hashtag sync',
          body:
            'On save the old tags are cleared and new ones are extracted so edits never leave orphaned links.',
        },
        {
          title: 'Ownership in the query',
          body:
            'Edit and delete look up the tweet with user=request.user, so another person’s tweet simply does not exist for that request.',
        },
        {
          title: 'Idempotent likes',
          body:
            'get_or_create plus delete gives a clean toggle without duplicate rows.',
        },
      ],
    },
    learnings:
      'I learned how easy it is for many-to-many data to drift if you only ever add and never clean up. Forcing the hashtag list to rebuild on every save was a small decision that saved a lot of inconsistency later. I also got comfortable with self-referential foreign keys (reposts) and with putting ownership checks in the lookup itself instead of after the fact.',
  },

  2: {
    overview:
      'I wanted to see how far I could get building a link-in-bio editor with nothing but the browser. No React, no backend — just HTML, Tailwind and a single JavaScript file that creates blocks, makes them draggable, and lets you style them live.',
    howItWorks: [
      {
        num: '01',
        title: 'Add blocks',
        body:
          'A floating “+” menu lets you drop image blocks and editable notes onto the canvas. Images stay local via FileReader.',
      },
      {
        num: '02',
        title: 'Move and style',
        body:
          'Drag any block, resize it, open a small panel for border radius, size, shadow and colour. The drag logic deliberately ignores the controls so they don’t fight each other.',
      },
      {
        num: '03',
        title: 'Background',
        body:
          'Solid colour, CSS gradient or your own image. Everything is session-only for now; refresh clears it.',
      },
    ],
    underTheHood: {
      intro:
        'Pure DOM. One script builds the UI imperatively and keeps state in the elements themselves.',
      flow: ['index.html', 'script.js DOM builders', 'FileReader', 'Session-only DOM state'],
      parts: [
        {
          title: 'Drag that respects controls',
          body:
            'Pointer offset tracking plus careful target filtering so resize handles and inputs are never treated as drag starts.',
        },
        {
          title: 'Hover panels that stay open',
          body:
            'Two flags and a short timeout keep the style panel visible while you move between the block and the panel.',
        },
        {
          title: 'Local media only',
          body:
            'Nothing is uploaded. Files never leave the browser.',
        },
      ],
    },
    learnings:
      'Working without a framework makes you feel every event listener and every layout decision. I learned how easy drag-and-drop is to get almost right and how many edge cases (resize vs drag, panel hover, contentEditable) appear the moment you try to make it feel smooth. It also made me appreciate why libraries exist — and when you might still choose not to use them.',
  },

  3: {
    overview:
      'Sometimes you need to share something sensitive and be reasonably sure it will not sit on a server forever. One-Time Secret encrypts the message in the browser, stores only the ciphertext, and deletes the record the first time someone successfully opens the link (or when the short timer runs out).',
    howItWorks: [
      {
        num: '01',
        title: 'Write',
        body:
          'Type the secret, optionally attach an image, choose a short lifetime.',
      },
      {
        num: '02',
        title: 'Encrypt & store',
        body:
          'The payload is encrypted with AES-256 in the browser, then sent to Appwrite. You get a one-time link.',
      },
      {
        num: '03',
        title: 'Read once',
        body:
          'Opening the link decrypts the content and deletes the record. If nobody opens it in time, the TTL removes it. Spent or expired links show a clear “already gone” state.',
      },
    ],
    underTheHood: {
      intro:
        'React + Vite front end, Appwrite for storage, no custom server.',
      flow: ['React + Vite routes', 'Browser AES-256', 'Appwrite DB + Storage', 'One-time /view/:token'],
      parts: [
        {
          title: 'Client-side encryption',
          body:
            'The backend never sees plaintext.',
        },
        {
          title: 'Destructive read',
          body:
            'A successful view is also a delete.',
        },
        {
          title: 'Deliberately small surface',
          body:
            'Only landing, create and view. No accounts, no history.',
        },
      ],
    },
    learnings:
      'I learned the difference between “the server promises not to look” and “the server never receives the plaintext.” Designing the destructive-read path also forced me to think carefully about race conditions and about what the user should see when a link is already spent.',
  },

  4: {
    overview:
      'A single-page marketing site for a fictional coffee shop. I wanted to practise layout and visual hierarchy with nothing but HTML and CSS — no JavaScript, no framework.',
    howItWorks: [
      {
        num: '01',
        title: 'Hero & icons',
        body:
          'Full-width image, headline, call-to-action, then a row of feature icons.',
      },
      {
        num: '02',
        title: 'Menu & social proof',
        body:
          'Product and dessert card grids, a mid-page banner, and review cards.',
      },
      {
        num: '03',
        title: 'Close',
        body:
          'Newsletter-style form (visual only) and a multi-column footer with social links. Layout reflows at 1024, 768 and 480 px.',
      },
    ],
    underTheHood: {
      intro:
        'One HTML file, embedded CSS, Grid for the card sections, Flexbox for the rest.',
      flow: ['index.html', 'Embedded CSS', 'Grid / Flexbox', '1024 / 768 / 480px'],
      parts: [
        {
          title: 'Layout',
          body: 'Grid and Flexbox doing the heavy lifting.',
        },
        {
          title: 'Responsive',
          body: 'Three hand-tuned breakpoints.',
        },
        {
          title: 'Polish',
          body: 'Hover states and tooltips done entirely in CSS.',
        },
      ],
    },
    learnings:
      'Constraints are useful. Limiting myself to plain CSS made me pay attention to spacing, type scale and how sections feel when the viewport shrinks. It is still the project I point to when someone asks whether I can make a clean page without a component library.',
  },

  5: {
    overview:
      'Most travel sites ship with hard-coded photos and “best time to visit” text that is years out of date. I built Travel Explorer so the only things stored in code are stable place IDs and coordinates. Everything else — photos, weather, climate history, hotels, restaurants, sights — is fetched live from free public APIs, with caching and retries so a flaky response never blanks the page.',
    howItWorks: [
      {
        num: '01',
        title: 'Choose a place',
        body:
          'Search, trending chips and region cards. Filters and sort live in the URL so a view is shareable. Hovering a card starts prefetching its detail data.',
      },
      {
        num: '02',
        title: 'Live facts',
        body:
          'Wikipedia for photos and summaries, Open-Meteo for current weather and forecast, Overpass for real hotels, restaurants and sights (including diet tags so veg filters actually work).',
      },
      {
        num: '03',
        title: 'Best months',
        body:
          'A climate engine looks at a year of archive data, scores each month for temperature comfort versus rain, and ranks the top three with short human reasons. Budget numbers are clearly labelled as estimates.',
      },
    ],
    underTheHood: {
      intro:
        'React + Vite + React Router + Leaflet. Small library modules for fetching, caching and scoring. No custom backend.',
      flow: ['React + Router', 'lib/api · pois · climate', 'Wikipedia / Open-Meteo / Overpass', 'sessionStorage cache'],
      parts: [
        {
          title: 'Resilient data layer',
          body:
            'Timeouts, limited retries, and session cache with different TTLs for weather, climate and points of interest.',
        },
        {
          title: 'Climate scorer',
          body:
            'Monthly buckets, comfort score, precipitation penalty, ranked results with readable explanations.',
        },
        {
          title: 'URL as state',
          body:
            'Explore filters live in the query string; the map and list stay in sync; an error boundary keeps one failed request from taking the whole page down.',
        },
      ],
    },
    learnings:
      'I learned to treat third-party APIs as unreliable by default. Building the cache and retry layer made the difference between a demo that works on a good day and one that still feels solid when an endpoint is slow. The climate scorer also taught me that a simple, transparent scoring function is often more useful (and easier to explain) than a black-box model.',
  },
};
