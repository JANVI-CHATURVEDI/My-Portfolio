
export interface WorkflowStep {
  num: string;
  title: string;
  points: string[];
}

export interface ArchitectureHighlight {
  title: string;
  body: string;
}

export interface ProjectDetailContent {
  category: string;
  summary: string;
  previewAlt: string;
  previewAspectRatio?: string;
  accent: 'mint' | 'blue' | 'lavender' | 'peach' | 'pink' | 'butter';
  motivation: string;
  howItWorks: WorkflowStep[];
  underTheHood: {
    intro: string;
    layers: ArchitectureHighlight[];
    parts: ArchitectureHighlight[];
  };
  learnings: string[];
}

export const projectDetails: Partial<Record<number, ProjectDetailContent>> = {
  6: {
    category: 'Waste reporting and cleanup',
    summary: 'SwachDrishti is a web app for reporting and clearing neighbourhood waste. Residents pin a location and upload a photo, sanitation supervisors decide which jobs to assign first, and crews upload proof so residents can verify the cleanup.',
    previewAlt: 'SwachDrishti home page with links to the dashboard and demo beside a sample cleanup score.',
    accent: 'mint',
    motivation: 'A complaint form can tell a resident their report was received. I wanted them to be able to see what happened next. I connected that form to a dispatch queue so supervisors could explain why a job came first, crews could see where to go, and residents could see the result.',
    howItWorks: [
      {
        num: '01',
        title: 'Report',
        points: [
          'The citizen drops a GPS pin and uploads a photo. Gemini vision or keyword rules suggest a category and severity.',
          'The app checks for near-duplicate reports within about 100 metres.',
        ],
      },
      {
        num: '02',
        title: 'Prioritise & dispatch',
        points: [
          'Severity, nearby reports, age, recurrence, and sensitive areas determine the score. The app shows a plain-English breakdown.',
          'Supervisors assign work from a live map. Workers see a priority-weighted route.',
        ],
      },
      {
        num: '03',
        title: 'Close the loop',
        points: [
          'The worker uploads an after-photo for a 0–100 AI cleanup score.',
          'The original reporter confirms the fix or reopens it with a reason.',
          'Admins can review ward cleanliness, hotspot clusters, and short forecasts.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'Reporting, dispatch, and verification share the same record. That lets a supervisor see what drove an assignment and what evidence came back from the crew.',
      layers: [
        { title: 'Role workspaces', body: 'React and Leaflet for report pins, dispatch, and crew routes.' },
        { title: 'Report and dispatch API', body: 'Django REST Framework handles the workflow and priority score.' },
        { title: 'Report history', body: 'PostgreSQL on Neon stores reports, assignments, and scoring factors.' },
        { title: 'AI and fallback rules', body: 'Gemini assists with triage and photo comparison. Rules cover unavailable responses.' },
      ],
      parts: [
        {
          title: 'Triage that survives an AI outage',
          body:
            'The same service handles text, photos, and cleanup comparisons. It falls back to rules if Gemini is missing or returns an unusable result, and records which method ran.',
        },
        {
          title: 'Explainable priority',
          body:
            'I stored the score, the level from Critical to Low, and the factors behind it. Supervisors can explain an assignment from the report itself.',
        },
        {
          title: 'Map-first operations',
          body:
            'Pins, dispatch markers and route polylines all live in Leaflet. Density of reports also drives hotspot detection.',
        },
      ],
    },
    learnings: [
      'Write down the triage rules before adding AI, so the workflow can fall back to them.',
      'Show supervisors the factors behind a priority score.',
      'Centralise checks early when citizens, workers, supervisors, and admins share a workflow.',
    ],
  },

  7: {
    category: 'Civic issue reporting',
    summary: 'CivicConnect connects residents and municipal teams from the first report to the confirmed repair. Residents can pin a pothole or water leak, follow the assigned work, and confirm the fix or reopen the report. The redesigned homepage puts recent reports, service metrics, and a live map within reach, with a fuller public view in Civic Pulse.',
    previewAlt: 'CivicConnect homepage with the Mumbai skyline, a Report an Issue button, a live pothole update, and public service metrics.',
    previewAspectRatio: '16 / 10',
    accent: 'blue',
    motivation: 'I built CivicConnect so residents could follow a report all the way to a verified fix. The revamp brings that journey onto the homepage. A first-time visitor can choose a category, watch how reporting works, or open a recent update and see what happened. Staff get clearer queues for triage and assignment, and Civic Pulse gives the public a view of progress with identifying details removed.',
    howItWorks: [
      {
        num: '01',
        title: 'Find and report a local issue',
        points: [
          'Start with the reporting categories, the walkthrough, or a nearby report on the homepage map.',
          'Describe the issue, attach a photo, and pin the location. The form can surface nearby duplicates and suggest a category or priority before submission.',
          'Residents can follow the timeline, comment, and upvote. Gemini photo checks require configuration, and text suggestions can use built-in rules.',
        ],
      },
      {
        num: '02',
        title: 'Review and update the report',
        points: [
          'Staff can triage, assign, and update reports within their role, state, and department. Their work queues include filters, bulk actions, internal notes, CSV exports, and alerts for response deadlines.',
          'Officers see their assigned work. Every allowed status change writes an audit event in the same transaction.',
        ],
      },
      {
        num: '03',
        title: 'Resolve and share',
        points: [
          'Officers can attach an after photo. The resident can confirm, rate, or reopen the resolution.',
          'Civic Pulse offers a filterable map, status counts, and trends. A searchable directory and marker previews let visitors follow individual public reports. Locations are rounded and public photos are blurred when available.',
          'Optional features cover urgent hazard escalation, resolution photo comparisons, public data questions, and estimates based on past reports.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'I redesigned the public pages and staff screens around the same Django workflow. Dashboards and the API share rules for access and status changes, and Civic Pulse reads a limited view of the data for public display.',
      layers: [
        { title: 'Interface and API', body: 'Django 5.2 templates and Django REST Framework, with Leaflet for maps and GSAP for the reporting walkthrough. A static step layout supports reduced motion.' },
        { title: 'Shared workflow', body: 'Permission checks, scoped queries, and report transitions run in common services.' },
        { title: 'Live deployment', body: 'A Docker service on Render runs Django and uses Supabase PostgreSQL for report data.' },
        { title: 'Optional background work', body: 'Gemini features are enabled separately. Redis and RQ can queue AI and email work when configured.' },
      ],
      parts: [
        {
          title: 'Keep the report and history in sync',
          body:
            'Django’s select_for_update locks the report row while its status and StatusEvent are written in one transaction. The two records succeed or fail together.',
        },
        {
          title: 'One permission source',
          body:
            'Role, state and department checks live in a single module and are reused by dashboards, maps, exports and the API.',
        },
        {
          title: 'Publish only approved fields',
          body:
            'The public queryset only exposes approved fields. Coordinates are rounded, photos are blurred, and tests check that sensitive keys never appear.',
        },
        {
          title: 'Validate and protect photos',
          body: 'The server size-limits and re-encodes uploads to remove EXIF metadata. Original images are served through permission checks. The Render deployment persists reports in Supabase, while uploaded files still use the service’s local filesystem.',
        },
      ],
    },
    learnings: [
      'Enforce permissions in server queries and mutations, even when the UI hides restricted actions.',
      'Write the status change and its audit event in one transaction.',
      'Start with an explicit list of public fields so the homepage, map, and directory can all use the same safe record.',
    ],
  },

  1: {
    category: 'Microblogging',
    summary: 'TWEET is a small social app where people create a profile, publish short posts and photos, and discover other users by username. They can like, comment on, and repost what others share.',
    previewAlt: 'TWEET home page with buttons to create an account, browse posts, and log in.',
    accent: 'lavender',
    motivation: 'I used TWEET to learn how familiar social features fit together in a relational database. Editing a post has to update its hashtags, a like has to belong to a specific user and post, and a repost has to keep pointing to the original.',
    howItWorks: [
      {
        num: '01',
        title: 'Account & post',
        points: [
          'Sign-up creates a user and a linked profile with an optional avatar.',
          'Users can publish a tweet with a photo. Only the owner can edit or delete it.',
        ],
      },
      {
        num: '02',
        title: 'Tags & engagement',
        points: [
          'On save, hashtags are extracted from the text, lowercased, and synced.',
          'Likes toggle, comments attach to the post, and a repost creates a new tweet linked to the original.',
        ],
      },
      {
        num: '03',
        title: 'Find people',
        points: ['Search ranks exact username matches first. Each profile shows that person’s tweets.'],
      },
    ],
    underTheHood: {
      intro:
        'The app renders its pages on the server. Relationships in the database track who owns a post, how people engage with it, and which post a repost came from.',
      layers: [
        { title: 'Pages', body: 'Django views and Tailwind templates render account and publishing screens.' },
        { title: 'Social data', body: 'Django models connect profiles, tweets, tags, likes, and comments.' },
        { title: 'Database', body: 'PostgreSQL in production and SQLite for local development.' },
        { title: 'Images', body: 'Cloudinary stores uploaded media.' },
      ],
      parts: [
        {
          title: 'Clean hashtag sync',
          body:
            'On save the old tags are cleared and new ones are extracted so edits never leave orphaned links.',
        },
        {
          title: 'Ownership in the query',
          body:
            'The edit and delete views fetch the tweet using both its ID and the signed-in user. The lookup enforces ownership before either action runs.',
        },
        {
          title: 'A like toggle without duplicate rows',
          body:
            'get_or_create plus delete gives a clean toggle without duplicate rows.',
        },
      ],
    },
    learnings: [
      'Rebuild hashtag links on save so edits remove tags that are no longer in the post.',
      'Use a self-referencing relationship to keep reposts connected to their original post.',
      'Check ownership in the same query that loads the post for editing.',
    ],
  },

  2: {
    category: 'Link-in-bio editor',
    summary: 'Dev LinkTree is a browser editor for developers who want to lay out their own link-in-bio page. Its demo gives you a canvas for arranging images and editable notes, resizing blocks, and choosing a background.',
    previewAlt: 'Dev LinkTree home page with Start Building and View Examples buttons.',
    accent: 'peach',
    motivation: 'I wanted to see how much control a link page could give its owner, starting with a free-form layout. I built the prototype with HTML, Tailwind, and a single vanilla JavaScript file. The current version runs entirely in the browser and clears the canvas on refresh.',
    howItWorks: [
      {
        num: '01',
        title: 'Add blocks',
        points: ['Add image blocks or editable notes from the floating “+” menu. FileReader keeps images local.'],
      },
      {
        num: '02',
        title: 'Move and style',
        points: [
          'Drag or resize blocks and adjust border radius, size, shadow, and colour in the style panel.',
          'The drag handler ignores inputs and resize handles so controls stay usable.',
        ],
      },
      {
        num: '03',
        title: 'Background',
        points: ['Choose a colour, gradient, or image. The current version keeps edits only until a refresh.'],
      },
    ],
    underTheHood: {
      intro:
        'One script creates the blocks, attaches the editor controls, and stores the current state in the DOM elements. That kept the first version small enough to build without a framework.',
      layers: [
        { title: 'Page', body: 'HTML and Tailwind provide the canvas and controls.' },
        { title: 'Editor', body: 'Vanilla JavaScript builds and moves blocks in the DOM.' },
        { title: 'Images', body: 'FileReader loads files directly into the browser.' },
        { title: 'State', body: 'Edits live in the page and reset on refresh.' },
      ],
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
    learnings: [
      'Give dragging, resizing, and editing separate interaction targets.',
      'Keep the style panel open while the pointer moves from a block to its controls.',
      'Building the interactions by hand made it clearer when a library could reduce event and layout complexity.',
    ],
  },

  3: {
    category: 'Private message sharing',
    summary: 'One-Time Secret lets someone share a private message or image using a link with an expiry time. The sender creates and shares the link. The recipient opens it to read the message, and the app deletes the record after a successful read or when an unused link expires.',
    previewAlt: 'One-Time Secret home page with Get Started and Learn How It Works buttons.',
    accent: 'pink',
    motivation: 'Some messages are only useful for a short time. I designed the experience around three actions: create the message, share the link, and read it. The browser encrypts the content before upload, and the app tells the recipient clearly when a link has already been used or has expired.',
    howItWorks: [
      {
        num: '01',
        title: 'Write',
        points: ['Type the message, optionally attach an image, and choose a short lifetime.'],
      },
      {
        num: '02',
        title: 'Encrypt & store',
        points: ['The browser encrypts the payload with AES-256 and uploads it to Appwrite. The app returns a one-time link.'],
      },
      {
        num: '03',
        title: 'Read once',
        points: [
          'Opening the link decrypts the content and deletes the record. The TTL removes unread records when they expire.',
          'Spent or expired links get a clear “already gone” state.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'The browser handles encryption and decryption. Appwrite stores the encrypted content, and a dedicated link route handles opening the message.',
      layers: [
        { title: 'Interface', body: 'React and Vite serve the landing, create, and read screens.' },
        { title: 'Encryption', body: 'The browser encrypts the payload with AES-256 before upload.' },
        { title: 'Storage', body: 'Appwrite Database and Storage hold the encrypted content.' },
        { title: 'Read route', body: '/view/:token opens the message and handles the used-link or expired state.' },
      ],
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
          title: 'Keep sharing account-free',
          body:
            'The experience has just three screens for landing, creating, and reading. There is no account setup or message history.',
        },
      ],
    },
    learnings: [
      'Encrypt the message in the browser before it reaches storage.',
      'Consider what happens when two readers open the same link at once.',
      'Explain clearly when a link has already been used or has expired.',
    ],
  },

  4: {
    category: 'Specialty coffee storefront',
    summary: 'Sāra Coffee Roasters is an interactive storefront for a fictional Bengaluru café. Visitors can find a roast, choose a grind for their brewer, start a timed recipe, and build a bag of coffee, drinks, or bakery items. The experience includes a simulated checkout and browser-local order history.',
    previewAlt: 'Sāra Coffee homepage with a Bengaluru greeting, hand-drawn coffee beans, taped café photos, and a Shop our coffee button.',
    previewAspectRatio: '16 / 10',
    accent: 'butter',
    motivation: 'I started with a one-page café design and rebuilt it around the things I’d want to do at a real coffee counter. The coffee finder helps narrow down the beans, the product page explains the grind options, and the brew guide carries that choice home. I used taped photos, hand-drawn details, and regional coffee language to give the storefront a distinct Bengaluru identity.',
    howItWorks: [
      {
        num: '01',
        title: 'Discover the café',
        points: [
          'Swipe or use the illustrated hero controls to browse coffee, drinks, and bakery items.',
          'Use the coffee finder to narrow down the beans, or explore the journal, café story, and opening hours.',
        ],
      },
      {
        num: '02',
        title: 'Choose a roast and brew it',
        points: [
          'Search and filter the catalogue, save a favourite, and choose a size or grind on the product page.',
          'Pick a brewing method, follow the recipe, and use its timer while the coffee brews.',
        ],
      },
      {
        num: '03',
        title: 'Build a bag and check out',
        points: [
          'Adjust quantities in the bag and see discounts and delivery totals update.',
          'The demo checkout validates the form, shows an order confirmation, and saves the order in the current browser.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'I built the storefront in React and TypeScript, with a shared product catalogue and commerce calculations behind the shop, bag, and checkout. Keeping state in the browser makes the full demo usable without an account setup.',
      layers: [
        { title: 'Pages and navigation', body: 'React Router and Vite split the storefront, product pages, checkout, and journal into route bundles.' },
        { title: 'Design and motion', body: 'Tailwind CSS, responsive WebP photos, and Framer Motion support the illustrated layout, with reduced-motion controls.' },
        { title: 'Commerce state', body: 'Zustand persists the bag, wishlist, and demo account. Order history stays in local browser storage.' },
        { title: 'Form validation', body: 'React Hook Form and Zod validate the simulated checkout. The demo has no payment provider or order fulfilment.' },
      ],
      parts: [
        {
          title: 'Reuse the same commerce rules',
          body: 'The bag and checkout share calculations for subtotals, coupon thresholds, delivery charges, and order totals.',
        },
        {
          title: 'Let visitors control the hero',
          body: 'The hero supports swipes, direct slide selection, and playback controls. Reduced-motion preferences disable autoplay.',
        },
        {
          title: 'Keep photo-heavy pages responsive',
          body: 'I generated smaller WebP variants for narrower screens and split routes so visitors load the sections they open.',
        },
      ],
    },
    learnings: [
      'Keep the bag and checkout on the same pricing rules so totals stay consistent.',
      'Put the coffee finder, grind selection, and brew guide where they can support a decision.',
      'Give visitors control over motion, especially on a homepage they may want to read at their own pace.',
    ],
  },

  5: {
    category: 'Destination planning',
    summary: 'Travel Explorer helps travellers decide where to go, when to visit, and what to do there. Visitors browse 24 destinations across six regions, check live weather and nearby places, and compare the best months to travel based on temperature and rainfall.',
    previewAlt: 'Travel Explorer landing page with destination search, trending destinations, and coverage across six regions.',
    accent: 'blue',
    motivation: 'I wanted to put the information I’d normally check in several tabs into one destination guide. The app keeps stable place IDs and coordinates in code and fetches the changing information from public APIs. Caching and retries help the guide stay useful when one of those sources is slow.',
    howItWorks: [
      {
        num: '01',
        title: 'Choose a place',
        points: [
          'Find destinations through search, trending options, or region cards. Filters and sort are shareable through the URL.',
          'Hovering over a card prefetches its detail data.',
        ],
      },
      {
        num: '02',
        title: 'Live facts',
        points: [
          'Wikipedia supplies photos and summaries. Open-Meteo supplies current weather and forecasts.',
          'Overpass provides hotels, restaurants, and sights, including diet tags for vegetarian filters.',
        ],
      },
      {
        num: '03',
        title: 'Best months',
        points: [
          'A year of climate archive data goes into monthly comfort and rainfall scores.',
          'The guide ranks the best three months with short explanations and labels budget numbers as estimates.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'The React app fetches public data directly, without a custom backend. It separates network requests and caching from the climate calculations so each source can be handled on its own.',
      layers: [
        { title: 'Explore views', body: 'React Router keeps the list filters and Leaflet map in sync.' },
        { title: 'Data sources', body: 'Wikipedia for photos and summaries, Open-Meteo for weather, and Overpass for places.' },
        { title: 'Cache', body: 'sessionStorage keeps recently fetched data for each destination.' },
        { title: 'Climate ranking', body: 'A separate module scores archived records by temperature and rain.' },
      ],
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
    learnings: [
      'Give weather, climate, and places separate cache lifetimes.',
      'Use timeouts and limited retries so a slow data source does not hold up the guide.',
      'Show how temperature and rainfall affect the month ranking.',
    ],
  },
};
