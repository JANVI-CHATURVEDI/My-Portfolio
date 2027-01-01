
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
  accent: 'mint' | 'blue' | 'lavender' | 'peach' | 'pink' | 'butter';
  motivation: string;
  howItWorks: WorkflowStep[];
  underTheHood: {
    intro: string;
    layers: ArchitectureHighlight[];
    parts: ArchitectureHighlight[];
  };
  testing?: {
    intro: string;
    session: ArchitectureHighlight[];
    checks: (ArchitectureHighlight & { pr: number })[];
    teamResult: string;
    evidence: { label: string; href: string }[];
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
      'Designed rule-based fallbacks alongside AI classification so core sanitation workflows don\'t depend entirely on an external AI service.',
      'Made priority scoring explainable by exposing the factors behind each report\'s severity and urgency.',
      'Learned to coordinate multi-role workflows where citizen reports, supervisor assignments, worker updates and citizen verification must remain connected.',
    ],
  },

  7: {
    category: 'Civic issue reporting',
    summary: 'CivicConnect connects residents and municipal teams from the first report to the confirmed repair. Residents can pin a pothole or water leak, follow the assigned work, and confirm the fix or reopen the report. The redesigned homepage puts recent reports, service metrics, and a live map within reach, with a fuller public view in Civic Pulse.',
    previewAlt: 'CivicConnect homepage with the Mumbai skyline, a Report an Issue button, a live pothole update, and public service metrics.',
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
      'Learned to enforce role-based permissions at the backend, rather than treating hidden frontend actions as security.',
      'Kept status updates and their audit records inside a single database transaction to avoid inconsistent histories.',
      'Designed explicit public data fields so maps, directories and public dashboards can share data without exposing internal records.',
    ],
  },

  1: {
    category: 'Microblogging',
    summary: 'TWEET is a small social app where people create a profile, publish short posts and photos, and discover other users by username. They can like, comment on, and repost what others share.',
    previewAlt: 'TWEET homepage with the heading “Small posts. Big conversations.” and links to write a tweet or open the feed.',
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
      'Explored relational data modelling through many-to-many hashtag relationships and self-referencing post relationships.',
      'Learned to build permission-aware queries so saved posts, shared boards and reposts respect the original author\'s current visibility settings.',
      'Discovered how database query budgets shape application design, using joins, prefetching and annotated queries to avoid unnecessary database calls.',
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
      'Learned that complex drag-and-drop interfaces need carefully separated interaction targets for moving, resizing and editing elements.',
      'Worked through pointer and hover-state transitions to keep editing controls accessible while interacting with individual blocks.',
      'Building interactions manually helped me understand the trade-offs between custom UI behaviour and using an established interaction library.',
    ],
  },

  4: {
    category: 'Full-stack coffee storefront',
    summary: 'Sāra Coffee Roasters helps shoppers choose Indian coffee for the brewer they own. I designed the illustrated storefront and built the checkout API, from checking stock and pricing the bag to storing orders in PostgreSQL and verifying Razorpay test payments.',
    previewAlt: 'Sāra Coffee homepage with a Bengaluru greeting, hand-drawn coffee beans, taped café photos, and a Shop our coffee button.',
    accent: 'butter',
    motivation: '“Which beans work with my French press?” That’s the question I wanted my one-page Bengaluru café design to answer. I built a coffee finder that recommends beans and a grind, then connected it to a timed recipe and a guest checkout.',
    howItWorks: [
      {
        num: '01',
        title: 'Find a coffee for your brewer',
        points: [
          'Choose how you brew and the flavours you like. The finder recommends an in-stock coffee and the right grind.',
          'Browse the illustrated café menu for drinks and bakery items, or explore the journal and opening hours.',
        ],
      },
      {
        num: '02',
        title: 'Choose a roast and brew it',
        points: [
          'Open the recommended beans with the grind already selected, then adjust the pack size and quantity.',
          'Follow one of four recipes. The French press and pour-over guides include timers.',
        ],
      },
      {
        num: '03',
        title: 'Try guest checkout',
        points: [
          'Choose delivery and review the total. WELCOME15 takes 15% off a first order with a subtotal of at least ₹500.',
          'Use fictional contact details and Razorpay Test Mode to try payment. No money changes hands and nothing ships.',
        ],
      },
    ],
    underTheHood: {
      intro:
        'Closing the payment window, losing a connection, and completing an order can look similar in a browser. I built the checkout so shoppers can come back to a pending order and keep their bag until the server confirms payment.',
      layers: [
        { title: 'Storefront', body: 'I paired hand-drawn details and responsive WebP photos with swipe controls and reduced-motion support. Zustand restores the bag after a refresh.' },
        { title: 'Checkout API', body: 'My Node.js endpoint on Vercel validates the request with Zod, checks stock and grind options, then calculates the total from the server catalogue.' },
        { title: 'Order storage', body: 'I store the order lines, receipt, total, and payment status in PostgreSQL. A private checkout token lets guests check their order without an account.' },
        { title: 'Payment confirmation', body: 'I verify Razorpay’s webhook signature against the original request body and match the order, amount, and currency before marking a captured payment as paid.' },
      ],
      parts: [
        {
          title: 'Apply the discount once',
          body: 'I check prior orders by email and phone and reserve WELCOME15 during checkout so two open tabs can’t both claim the first-order discount.',
        },
        {
          title: 'Handle retries safely',
          body: 'A retry of the same checkout reuses the existing order. I record webhook event IDs so repeat deliveries don’t process a payment twice.',
        },
        {
          title: 'Protect the bag',
          body: 'I tested cancelled, failed, and pending payments with Playwright. Only a confirmed payment removes the purchased items from the bag.',
        },
      ],
    },
    learnings: [
      'Learned to carry product recommendations across the shopping journey so customers don\'t have to repeat decisions they\'ve already made.',
      'Kept pricing calculations consistent between product selection and checkout, while making the server authoritative for the final amount.',
      'Tested payment handling against duplicate events, mismatched amounts and out-of-order updates using an isolated database.',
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
      'Used URL parameters as the source of truth for search and filters, keeping map results and destination cards synchronized across reloads and shared links.',
      'Learned to handle external data sources independently with different cache lifetimes, timeouts and limited retries.',
      'Turned weather and climate data into explainable travel recommendations by scoring temperature and rainfall instead of presenting rankings without context.',
    ],
  },

  8: {
    category: 'Sarvam Year-End Hackathon · Call Family More',
    summary: 'Kissa lets families rebuild a home from memory, walk through it in 3D, and leave stories on familiar objects. I built the Memories panel and was the project’s primary tester, from automated regression tests to a full walkthrough with a friend on two phones.',
    previewAlt: 'Kissa’s illustrated courtyard with an invitation to try the sample home or start a place.',
    accent: 'peach',
    motivation: 'A photo of the courtyard might show the neem tree. Who planted it? Where did Dadi sit in the afternoon? I wanted someone walking through the house to be able to ask right there, and a relative to come back later and answer.',
    howItWorks: [
      {
        num: '01',
        title: 'Recreate the courtyard',
        points: [
          'Describe the home by voice or text, correct the suggested floor plan, and place the furniture. Invite relatives to walk through the private home and suggest changes.',
        ],
      },
      {
        num: '02',
        title: 'Ask a question at the tree',
        points: [
          'Select the neem tree to open Memories. Ask who planted it, add a written story, or preview a voice note before deciding whether to share it.',
        ],
      },
      {
        num: '03',
        title: 'Return to the same spot',
        points: [
          'A relative can reply on the tree. The next time you visit, read their words in the original language or request a caption alongside them.',
        ],
      },
    ],
    underTheHood: {
      intro: 'I built the first version of Memories with fictional data, then connected it to the 3D editor and the team’s live services. I used two identical charpais to test the integration. One was empty. The other held a story about the first hot roti.',
      layers: [
        { title: 'Selection', body: 'I used the room and object IDs from the editor’s confirmed selection to decide which memories to load and where to save them.' },
        { title: 'Reading and retrying', body: 'I built reusable story and question cards. I gave a failed load its own retry state so it couldn’t look like an empty room.' },
        { title: 'Keyboard and touch', body: 'I built a side drawer on desktop and a bottom sheet on phones. Closing either with Escape or the close button returns focus to the opener.' },
        { title: 'Languages and captions', body: 'I added English and Hindi controls, a language choice for each draft, and on-demand captions for stories, questions, and replies.' },
      ],
      parts: [
        {
          title: 'Switching objects',
          body: 'I cancel pending reads and check the version of each write before applying its result. A late save or upload can’t change the next object’s panel.',
        },
        {
          title: 'Losing access',
          body: 'When the server reports a loss of access, I clear stories and drafts, reset playback, and show the member why the stories are unavailable.',
        },
        {
          title: 'Receiving replies',
          body: 'I poll only the open object, pause in hidden tabs, and check again on focus or reconnect. I mark new replies and announce them to screen readers.',
        },
      ],
    },
    testing: {
      intro: 'I asked a friend to try Kissa with me. I explained why we built it, then watched how she found her way around. We created a home, corrected the preview, added a memory, asked a question, and left the room. Somewhere along the way, we added a thali just for fun.',
      session: [
        { title: 'What she thought', body: 'I asked what felt easy and what she’d change. She liked the interface, but we got stuck saving a recording. I anonymized my notes and shared the feedback and suggested improvements with the team.' },
        { title: 'Where I got stuck', body: 'I couldn’t see the arrows and found it frustrating to walk backwards. I asked how a first-time visitor on a phone would know where to tap. I proposed visible arrows and a short introduction to moving around in 3D.' },
        { title: 'What changed on the second phone', body: 'She recorded a story on her Samsung. I played it on my Motorola. When she withdrew consent and I reloaded, the player disappeared and her words stayed. We also checked that she could save text alone and that cancelling a take turned off the microphone.' },
      ],
      checks: [
        { title: 'Saving a voice note', pr: 66, body: 'I reported that “Save with voice” stayed disabled after recording and consenting. In Chrome, the team kept the recording and consent unchanged. Entering text enabled the button.' },
        { title: 'A missing courtyard', pr: 67, body: 'I reported a partially rendered courtyard on mobile. After the fix, I switched from floor plan to 3D three times. All three attempts rendered the full scene.' },
        { title: 'Two signed-in accounts', pr: 55, body: 'I verified that a reply survived reload, stayed on the neem tree, and was hidden from nonmembers. I also checked Hindi translation.' },
        { title: 'Two rooms, two charpais', pr: 28, body: 'I used Vitest to check that changing rooms or selecting a similar object never mixed up the stories.' },
        { title: 'Keyboard and touch', pr: 31, body: 'I checked where focus landed after closing the panel and whether scrolling inside it moved the 3D camera.' },
        { title: 'Retry and access loss', pr: 42, body: 'I fixed a focus bug on retry and added Playwright coverage for sign-out, revoked access, and responses arriving out of order.' },
      ],
      teamResult: 'The team’s Day 4 CI run passed 232 unit tests, the production build, and 100 browser tests using fixtures.',
      evidence: [
        { label: 'My contributor guide', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/team/JANVI.md' },
        { label: 'My usability notes', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/tests/usability/2026-12-28-family-session.md' },
        { label: 'Day 4 CI', href: 'https://github.com/Shivamsinghmer/kissa/actions/runs/52299359237' },
        { label: 'Testing record', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/TESTING.md' },
      ],
    },
    learnings: [
      'Tested asynchronous request handling by deliberately reversing response order to catch stale updates and race conditions.',
      'Learned to separate locally saved drafts from server-authoritative permissions, so temporary network failures don\'t erase work but revoked access does.',
      'Usability testing taught me that a working voice-note flow isn\'t necessarily an intuitive one. Watching where people hesitate matters just as much.',
    ],
  },
};
