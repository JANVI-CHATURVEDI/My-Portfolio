interface Point {
  title: string;
  body: string;
}

export interface SourcePoint extends Point {
  path: string;
  sourceLabel?: string;
}

interface Testing {
  intro: string;
  session: Point[];
  checks: (Point & { pr: number })[];
  teamResult: string;
  evidence: { label: string; href: string }[];
}

export interface ProjectDetailContent {
  category: string;
  headline: string;
  previewAlt: string;
  focus: string;
  problem: string;
  features: Point[];
  journey: string;
  steps: Point[];
  decisions: SourcePoint[];
  evidence: SourcePoint & { verification?: string };
  motivation?: string;
  stack: Point[];
  testing?: Testing;
}

export const projectDetails: Partial<Record<number, ProjectDetailContent>> = {
  0: {
    category: 'Collaborative editor',
    headline: 'A scrapbook you can explore together.',
    previewAlt: 'An illustrated scrapbook from Oddspace.',
    focus: 'What if a ticket stub could turn the page?',
    problem: 'A photo grid can put a trip in order, but it leaves out the small things that made the trip yours. In the sample book, a ticket tucked beside four photos takes you to a trip log. I wanted people to decide how their memories connect, rather than just arrange them in chronological order.',
    features: [
      { title: 'Build a spread', body: "Start with a blank page, choose from six photo stories or copy the starter scrapbook. Arrange photos in editable frames, add handwriting and create extra pages for pictures that don't fit." },
      { title: 'Make the pages interactive', body: 'Turn photos into stickers, connect objects to other pages and add interactive elements. A birthday invitation can open in an envelope with a countdown, poll or RSVP.' },
      { title: 'Invite another editor', body: 'Friends can work on private boards, pin feedback to pictures and revisit earlier versions. Published books can also appear in Explore, where creators decide whether others can remix them.' },
      { title: 'Create with Oddy', body: 'Use AI-assisted editing to describe changes to your scrapbook. Oddy can help with layout adjustments while keeping proposed changes reviewable before they are applied.' },
    ],
    journey: 'From four photos to a shareable book',
    steps: [
      { title: 'Start locally', body: 'Guests can create a book without signing in. IndexedDB keeps their drafts and photos in the browser.' },
      { title: 'Arrange the layers', body: 'Move a frame, write a caption, create stickers and link a ticket to another page. The editor and reader share the same SVG renderer, keeping the published layout consistent.' },
      { title: 'Send the book', body: 'Export an interactive HTML book as a guest, or sign in to publish a shareable link. You can update or revoke that link later.' },
    ],
    evidence: {
      title: 'Two editors, one field',
      body: 'Collaborative editing gets complicated when two people change the same thing. I built a command-based editing flow where the server applies edits against the latest saved revision. Changes to different fields can merge, while competing edits to the same field trigger a conflict. The editor preserves unsynced work so it can be recovered.',
      verification: 'I tested this using two independent Playwright browser sessions.',
      path: 'tests/browser/live-editing.spec.ts',
      sourceLabel: 'Two-user collaboration test',
    },
    decisions: [
      { title: 'Publish a snapshot', body: "A reader shouldn't see a half-written page. Publishing creates a snapshot of the current draft, keeping later edits private until the creator publishes again. A browser test verifies that changes don't leak into an already published book.", path: 'tests/browser/publish.spec.ts', sourceLabel: 'Publishing test' },
      { title: 'Keep photos local during AI edits', body: 'Photo placement and background removal run in the browser. Oddy sends prompts and relevant layout details to Cloudflare Workers AI, then validates proposed changes before the creator reviews them.', path: 'src/app/api/ai/route.ts', sourceLabel: 'AI editing API' },
      { title: 'Preserve guest drafts', body: "Creating a scrapbook shouldn't depend on creating an account. I used IndexedDB to store drafts and their photos locally, allowing guests to leave and return without losing their work in the same browser.", path: 'src/features/editor/storage.ts', sourceLabel: 'Guest draft storage' },
    ],
    stack: [
      { title: 'Editor & reader', body: 'Next.js, React, TypeScript, Zustand and SVG.' },
      { title: 'Persistence', body: 'IndexedDB for guest drafts, Supabase Auth, PostgreSQL and Supabase Storage for shared work.' },
      { title: 'Creative tools', body: 'MediaPipe for photo cutouts and Cloudflare Workers AI for Oddy.' },
      { title: 'Verification', body: 'Vitest, Playwright and GitHub Actions.' },
    ],
    motivation: "I wanted to make a scrapbook feel less like a collection of pictures and more like a story someone could actually explore, with little details leading to places the viewer wouldn't expect.",
  },
  8: {
    category: 'Sarvam Year-End Hackathon · Call Family More',
    headline: 'A family home you can walk through and remember together.',
    previewAlt: 'Kissa’s illustrated family courtyard with a neem tree and a doorway into the home.',
    focus: 'Who planted the neem tree?',
    problem: 'A photo can show you where the tree stood. It takes a relative to tell you who planted it. I wanted someone to ask that question at the tree and find the answer there on their next visit.',
    features: [
      { title: 'Recreate and walk through a family home', body: 'The team’s room editor turns a spoken or written description into a layout the family can correct. Invited relatives can walk through the shared 3D home.' },
      { title: 'Stories and questions on objects', body: 'I tied each story, question and reply to its room and object. Two rooms can each have a charpai without sharing a conversation. Members can request Hindi or English captions alongside the original.' },
      { title: 'Preview and share your voice', body: 'I built the recording preview alongside the text. Contributors can discard a take, save just their words or explicitly consent to sharing the recording with room members.' },
    ],
    journey: 'One tree, two phones',
    steps: [
      { title: 'Ask at the tree', body: 'A relative selects the neem in the courtyard and leaves a question in Memories.' },
      { title: 'Add a voice', body: 'Another member opens that same tree, writes a reply and listens back before attaching a recording.' },
      { title: 'Come back', body: 'The first relative sees the new reply, can play shared audio and can request a translated caption alongside the original.' },
    ],
    decisions: [
      { title: 'Keep late saves in their room', body: 'A save can finish after someone has walked away. I cancel obsolete reads and check a version number before applying each write result. A slow upload can finish without changing the next object’s panel.', path: 'components/memories/MemoryPanel.tsx' },
      { title: 'Distinguish a lost connection from lost access', body: 'I keep the draft in the open panel after a retryable error. When the server confirms access has ended, I clear the draft, stories and player, then move focus to the close control.', path: 'e2e/memories-room.spec.ts#L489' },
      { title: 'Update without interrupting', body: 'I poll the open object, pause in hidden tabs and check again on focus or reconnect. New replies are announced to screen readers and wait while someone is writing.', path: 'components/memories/MemoryPanel.tsx' },
      { title: 'Playback after consent is withdrawn', body: 'The server rechecks membership and consent before issuing a playback link. After withdrawal, a link already issued can still work for up to one minute. The written story stays visible to members, and audio deletion is a separate action.', path: 'lib/server/audio.ts' },
    ],
    evidence: { title: 'When the first request finishes last', body: 'I switched objects and deliberately let the earlier request finish last. The regression test checks that the new panel never displays the previous object’s story.', path: 'e2e/memories-room.spec.ts#L582' },
    stack: [
      { title: 'My feature', body: 'React and TypeScript manage the panel, drafts, recording and playback inside the Next.js app.' },
      { title: 'Shared home', body: 'The team used React Three Fiber and Three.js for rooms, with Supabase for connected homes and private media.' },
      { title: 'Language', body: 'Configured Sarvam services support speech, translation and room interpretation. The practice flow also works with fixtures.' },
      { title: 'Verification', body: 'Vitest checks panel state. Playwright exercises navigation, focus and access changes in the browser.' },
    ],
    testing: {
      intro: 'I took a friend through the whole site on two phones. I explained why we built Kissa, then watched where she paused. We made a home, corrected the preview, left a memory, asked a question and exited the room. We even added a thali for fun.',
      session: [
        { title: 'What she told me', body: 'She liked the interface, but we got stuck saving a voice note. I asked what she would change, anonymised the session notes and shared the sticking points with the team.' },
        { title: 'Getting around', body: 'I struggled to walk backwards and missed the arrows. I proposed clearer arrows and a short first-visit guide showing phone users how to move through the room.' },
        { title: 'What we checked together', body: 'She recorded on a Samsung and I listened on a Motorola. After she withdrew consent and I reloaded, the player disappeared and the text stayed. We also checked text-only saving and that cancelling released the microphone.' },
      ],
      checks: [
        { title: 'Saving a voice note', pr: 66, body: 'I reported a disabled save button after recording and consenting. The team isolated the missing step in Chrome. Adding text enabled saving with the same recording.' },
        { title: 'A missing courtyard', pr: 67, body: 'I reported a partial mobile render. After the fix I switched from floor plan to 3D three times and saw the full scene each time.' },
        { title: 'Two signed-in accounts', pr: 55, body: 'I checked that a reply survived reload, stayed on the neem and was hidden from nonmembers. I also checked Hindi translation.' },
        { title: 'Two rooms, two charpais', pr: 28, body: 'I used Vitest to check that switching rooms or selecting a similar object kept their stories separate.' },
        { title: 'Keyboard and touch', pr: 31, body: 'I checked focus after dismissal and whether scrolling inside the panel moved the 3D camera.' },
        { title: 'Retry and access loss', pr: 42, body: 'I fixed focus on retry and added Playwright coverage for sign-out, revoked access and out-of-order responses.' },
      ],
      teamResult: 'The team’s Day 4 CI run passed 232 unit tests, a production build and 100 browser tests using fixtures.',
      evidence: [
        { label: 'My contributor guide', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/team/JANVI.md' },
        { label: 'Usability notes', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/tests/usability/2026-12-28-family-session.md' },
        { label: 'Day 4 CI', href: 'https://github.com/Shivamsinghmer/kissa/actions/runs/52288997221' },
        { label: 'Testing record', href: 'https://github.com/Shivamsinghmer/kissa/blob/main/TESTING.md' },
      ],
    },
  },
  7: {
    category: 'Civic infrastructure',
    headline: 'A repair history residents can question.',
    previewAlt: 'CivicConnect’s Mumbai skyline, report button, recent issue and public service totals.',
    focus: 'What does “resolved” mean?',
    problem: 'A crew can complete a job while the water main is still leaking. I gave the resident a separate decision about the outcome and kept the history visible when a case goes back to staff.',
    features: [
      { title: 'Report and track a street issue', body: 'Residents can pin a location, attach a photo and check for nearby reports before submitting. The receipt leads back to the same case, with a timeline of what changed and when.' },
      { title: 'Assign and review repairs', body: 'State teams assign officers and track overdue work. Difficult-to-route reports go to manual review. Residents can confirm the repair or reopen it, with a separate rating for the service.' },
      { title: 'Explore local progress in Civic Pulse', body: 'The public map, searchable report directory and trend charts share filters for state, period, category and status. They show a limited public record of the repair.' },
    ],
    journey: 'Follow a leaking main',
    steps: [
      { title: 'Route the report', body: 'The location guides routing. If the state and coordinates disagree, the case waits for review.' },
      { title: 'Record the repair', body: 'An officer acknowledges the assignment and records progress. Each status change leaves a dated event.' },
      { title: 'Check the outcome', body: 'The resident confirms or reopens the repair separately from rating the service. Reopening resets the response deadline.' },
    ],
    decisions: [
      { title: 'Make retries safe', body: 'If the connection drops after submission, a second attempt can create another job. I lock the submitting account during the check and reuse the existing receipt for the same submission key.', path: 'reports/services.py' },
      { title: 'Commit status and history together', body: 'I lock the report, check the actor’s role against its current state and write the change and audit event in one transaction. A competing edit waits and has to pass the checks again.', path: 'reports/lifecycle.py' },
      { title: 'Separate public and staff data', body: 'I defined the public fields explicitly, rounded map coordinates to three decimal places and limited previews to approved images. This gives residents a useful area to search while keeping the exact pin off the public map.', path: 'reports/public.py' },
      { title: 'Keep a photo reviewable', body: 'I limit the decoded image size and re-encode uploads to strip EXIF metadata. Originals require a permission check. If automated review is down, staff still receive the report and the image stays private.', path: 'reports/uploads.py#L38' },
    ],
    evidence: { title: 'Two officers, one open report', body: 'A PostgreSQL concurrency test sends competing status changes against the same report and checks that only one succeeds. A second test puts a resident edit behind a staff lock.', path: 'reports/test_concurrency.py#L39' },
    stack: [
      { title: 'Intake', body: 'Django templates and REST Framework endpoints share the reporting workflow.' },
      { title: 'State', body: 'PostgreSQL transactions protect edits, assignments and status history.' },
      { title: 'Public view', body: 'Leaflet plots rounded points. Django aggregates the same filtered reports for trends and service metrics.' },
      { title: 'Deployment', body: 'Docker and Render configuration package the app. Scheduled escalation requires a separate command. Uploads default to local disk, with private Supabase Storage available when configured. Changing storage backends requires moving existing files separately.' },
    ],
  },
  1: {
    category: 'Social publishing',
    headline: 'Follow an idea long after it leaves the feed.',
    previewAlt: 'TWEET’s “Small posts. Big conversations.” homepage with featured posts and invitations to publish or browse.',
    focus: 'What happens after the first post?',
    problem: 'Say an illustrator shares a first print. The useful part might come a week later, when they explain why the ink looked wrong. I wanted readers to find that update without having to follow everything the artist publishes.',
    features: [
      { title: 'Follow people, topics and series', body: 'Readers can follow an author, a topic from that author or a single post as it becomes a series. Authors can credit the post that inspired a project, and readers can explore what came from the original.' },
      { title: 'Publish work at different stages', body: 'Write a short post, poll or article, save a draft, schedule it or set it to expire. Studio supports copyable code and responsive project previews, and photo comparisons show before and after.' },
      { title: 'Discover through distinct feeds', body: 'Following gives readers their subscriptions. For You ranks visible posts using freshness, engagement and relationship signals. Gallery and Articles views let readers browse by format.' },
      { title: 'Parallel Lives', body: 'Answer the Daily Spark prompt to see your response beside another person’s answer from the same day. A seven-day archive lets you revisit the pairings.' },
      { title: 'Choose how to connect', body: 'Unsaid keeps an author’s name out of the public thread. Two people must agree before exchanging handles. Staff retain moderation access.' },
      { title: 'Collect together', body: 'Readers can discuss work in group chats and save posts to a shared board. Each member sees only the originals they still have permission to read.' },
    ],
    journey: 'From a sketch to a series',
    steps: [
      { title: 'Find a print', body: 'A reader follows one artist’s illustration tag. The Following feed includes work matching that artist and topic.' },
      { title: 'Watch the post', body: 'The reader follows a sketch. When the artist adds a chapter, it inherits the original audience.' },
      { title: 'Catch up', body: 'Updates shows visible chapters since the reader’s last visit. A new piece can link back to the sketch as its inspiration.' },
    ],
    decisions: [
      { title: 'Model a specific interest', body: 'A reader-to-tag link would follow every illustrator. I made the reader, creator and tag a unique combination, so the same person can follow different topics from different creators.', path: 'tweet/models.py' },
      { title: 'Write once per chapter', body: 'I store a last-seen time per subscription. Opening the inbox takes a more complex query to find visible chapters since that time, but publishing avoids one notification write per follower.', path: 'tweet/selectors.py' },
      { title: 'Recheck saved posts', body: 'A board stores a reference. If an author moves a public recipe into their Circle, the next board request drops it for readers outside that audience. I tested the change after a member had already joined.', path: 'tweet/tests/test_boards.py' },
      { title: 'Keep live updates small', body: 'Someone can leave a group while a socket stays open. I send a refresh signal over WebSockets and fetch the content through Django’s permission checks. The extra request keeps access decisions in one place.', path: 'tweet/events.py' },
    ],
    evidence: { title: '50 posts, at most 10 database queries', body: 'That’s the budget in my feed regression test. I joined author data, annotated counts, prefetched attachments and deferred article bodies and file bytes. The test counts queries on a fixture. It doesn’t measure production latency.', path: 'tweet/tests/test_platform.py#L182' },
    stack: [
      { title: 'Publishing', body: 'Django templates and vanilla JavaScript drive the interface. Django REST Framework serves the JSON feed.' },
      { title: 'Data', body: 'Django ORM supports local SQLite development and PostgreSQL with full-text search.' },
      { title: 'Live activity', body: 'Daphne and Django Channels deliver refresh signals. Polling covers gaps in the connection.' },
      { title: 'Verification', body: 'Django tests cover permissions and migrations. Playwright checks desktop and mobile flows, with PostgreSQL in CI.' },
    ],
  },
  6: {
    category: 'Sanitation operations',
    headline: 'Which waste report should a crew tackle first?',
    previewAlt: 'SwachDrishti’s green dashboard introduction with a collection crew and a cleanup review.',
    focus: 'A queue needs more than a timestamp',
    problem: 'Two equally large piles need different responses if one is outside a school and neighbours have reported it repeatedly. I wanted supervisors to see why a job moved up the queue before sending a crew.',
    features: [
      { title: 'Report waste or book a pickup', body: 'Residents can pin waste on a map, attach a photo and check for similar reports nearby before submitting. Separate pickup slots cover items such as e-waste.' },
      { title: 'Dispatch with the reasons in view', body: 'Supervisors can inspect the factors behind a report’s priority, see crew workloads and assign a worker. The worker’s map suggests an order for their assigned stops.' },
      { title: 'Check and reopen cleanups', body: 'Supervisors can review before-and-after photos and a cleanup assessment. Image-based scoring depends on Gemini availability. Residents can confirm the result or send the job back with a reason.' },
    ],
    journey: 'A waste pile outside a school',
    steps: [
      { title: 'Classify', body: 'The resident adds a pin and description. The app suggests a waste category and severity for review.' },
      { title: 'Prioritise', body: 'The server checks nearby open reports, active hotspots and address clues. A supervisor sees the reasons alongside the score.' },
      { title: 'Revisit', body: 'The crew submits an after photo. If waste remains, reopening adds 25 points and records the resident’s reason in the priority factors.' },
    ],
    decisions: [
      { title: 'Keep dispatch independent of AI', body: 'Gemini can suggest a category and severity when configured. If image analysis is unavailable, the service falls back to text and filename rules. The queue uses a separate scoring function either way.', path: 'backend/ai_service/service.py' },
      { title: 'Put a ceiling on repetition', body: 'Every nearby report contributes eight points, capped at 32. This lets repeated complaints raise urgency without letting volume outweigh every other factor indefinitely.', path: 'backend/core/priority.py' },
      { title: 'Explain a sensitive location', body: 'At intake I check open reports within 150 metres and look for words such as “school” or “hospital” in the address. The rule is easy to inspect but can miss an unlabelled school.', path: 'backend/reports/views.py' },
      { title: 'Trade route precision for simplicity', body: 'I start with a high-priority task, then weight the distance to each remaining stop by urgency. The result is an ordering aid. It cannot account for street closures or traffic.', path: 'frontend/src/pages/WorkerDashboard.jsx' },
    ],
    evidence: { title: 'The reasons are part of the result', body: 'I test the score, its priority band and the factors returned with it. A change to the calculation can affect both the order of work and what a supervisor sees.', path: 'backend/core/tests.py' },
    stack: [
      { title: 'Dashboards', body: 'React and Tailwind CSS provide citizen, worker, supervisor and admin views.' },
      { title: 'Operations', body: 'Django REST Framework connects reports, assignments, pickups and verification records.' },
      { title: 'Mapping', body: 'Leaflet displays report pins, active hotspots and the suggested route between jobs.' },
      { title: 'Checks', body: 'Django API tests cover reporting, duplicate checks, task assignment and citizen verification.' },
    ],
  },
  4: {
    category: 'Full-stack commerce',
    headline: 'From the brewer on your counter to the right grind.',
    previewAlt: 'Sāra’s Bengaluru greeting, illustrated coffee beans and taped café photographs beside the shop link.',
    focus: '“I have a French press. What should I buy?”',
    problem: 'Someone who knows their brewer may have no idea which beans or grind to order. I made the brewer the starting point and kept that choice with the shopper all the way to checkout.',
    features: [
      { title: 'Find beans and grind for your brewer', body: 'Shoppers choose their brew method and taste preferences. The finder suggests an in-stock Indian coffee and preselects a grind that shoppers can change on the product page.' },
      { title: 'Brew from a recipe', body: 'The recommendation links to a matching recipe. Pour-over and French press guides include timers so shoppers can follow the recipe while brewing.' },
      { title: 'Try guest checkout', body: 'The bag survives a refresh, and WELCOME15 applies to an eligible first order with a subtotal of at least ₹500. Razorpay runs in test mode. No real money changes hands and nothing ships.' },
    ],
    journey: 'One French press order',
    steps: [
      { title: 'Pick a grind', body: 'The finder preselects the grind. Two bags of the same coffee with different grinds remain separate items.' },
      { title: 'Price the bag', body: 'The checkout API verifies stock and options, recomputes delivery and discounts, then saves a pending order in PostgreSQL.' },
      { title: 'Wait for confirmation', body: 'A private token lets the browser check order status. Purchased items leave the bag only after the server confirms payment.' },
    ],
    decisions: [
      { title: 'Rebuild totals on the server', body: 'I send product IDs, options and quantities to checkout. The server validates those choices against the catalogue and calculates the total from shared pricing rules, ignoring client-side prices.', path: 'server/pricing.ts' },
      { title: 'Reserve the first-order discount', body: 'Two tabs can try to use WELCOME15 at once. I lock the email, phone and token in a consistent order, then check existing orders inside the transaction. An unresolved checkout can hold up a second attempt.', path: 'server/checkoutStore.ts#L74' },
      { title: 'Handle a checkout retry', body: 'I store a fingerprint of the order alongside the checkout token hash. If the same request arrives twice, I return its receipt. A different bag using that token gets a conflict response.', path: 'server/checkoutStore.ts#L86' },
      { title: 'Make payment events safe to repeat', body: 'After signature verification, I record each event ID once, lock the order and compare the amount and currency. Once the order is paid, a delayed failure cannot reverse it.', path: 'server/checkoutStore.ts#L117' },
    ],
    evidence: { title: 'Failure → capture → duplicate → late failure', body: 'I replayed this sequence against an isolated PGlite database. The test expects one record per event ID and a paid order at the end. It also rejects tampered signatures and mismatched totals.', path: 'tests/backend.test.ts' },
    stack: [
      { title: 'Storefront', body: 'React and TypeScript connect the finder, catalogue and recipe timers. Zustand keeps the bag across visits.' },
      { title: 'Checkout', body: 'Node.js functions on Vercel use Zod to validate guest orders before creating Razorpay test payments.' },
      { title: 'Records', body: 'PostgreSQL stores checkout state, token hashes and processed webhook IDs.' },
      { title: 'Verification', body: 'Playwright follows shopper journeys. Node tests exercise pricing and payment events with PGlite.' },
    ],
  },
  5: {
    category: 'Travel planning',
    headline: 'Pick a place, then find a good month to go.',
    previewAlt: 'Travel Explorer’s destination search over a mountain landscape with suggested searches.',
    focus: 'Will October be too wet?',
    problem: 'For a trip next week I need the forecast. For a trip months away I want to compare seasons. I put those questions in the same guide and kept the evidence for each separate.',
    features: [
      { title: 'Search and share a map view', body: 'Search the destination index and filter by region, mood, budget and rating. Hovering on a card highlights its map pin. Shared links restore both filters and sort order.' },
      { title: 'Compare travel dates', body: 'The five-day forecast helps with near-term plans. A separate 12-month view uses archived temperature, rainfall and wet-day data to explain which months score well.' },
      { title: 'Plan stops and daily costs', body: 'Switch between sights, stays and restaurants on the map. Dietary filters depend on available tags, and estimated spending by budget tier covers accommodation, meals and transport.' },
    ],
    journey: 'Planning a trip to Kyoto',
    steps: [
      { title: 'Find Kyoto', body: 'Choose Asia and search for Kyoto. The results list and pins come from the same filtered collection.' },
      { title: 'Look beyond this week', body: 'Open Best time and compare the highlighted months with their wet-day counts and average temperatures.' },
      { title: 'Plan around the weather', body: 'Check the map for nearby stops and review meal, stay and transport estimates before sharing the filtered search.' },
    ],
    decisions: [
      { title: 'Give the search one owner', body: 'I read filters directly from URL parameters. Changing one preserves the others, strips defaults and replaces the current history entry so typing doesn’t fill the Back stack.', path: 'src/components/ExplorePage.jsx' },
      { title: 'Limit concurrent requests', body: 'Four workers pull destinations from a queue. Summary and weather requests can fail independently. Completed cards update progressively, and a run ID prevents earlier requests from replacing newer results.', path: 'src/hooks/useLivePlaces.js' },
      { title: 'Cache by how quickly data ages', body: 'I reuse weather for up to 30 minutes and historical climate for up to seven days within a session. Request timeouts and limited retries let the guide carry on when a provider stalls.', path: 'src/lib/api.js' },
    ],
    evidence: { title: '65% temperature, 35% rainfall', body: 'I give 18–27 °C the highest comfort score and penalise both wet days and total rainfall. Months with fewer than 20 days of data cannot place in the top three. The ranking reflects my comfort preferences and recent observations.', path: 'src/lib/climate.js' },
    stack: [
      { title: 'Discovery', body: 'React and React Router connect the destination index, search parameters and guide pages.' },
      { title: 'Geography', body: 'Leaflet plots destination coordinates and nearby places from OpenStreetMap via Overpass.' },
      { title: 'Conditions', body: 'Open-Meteo supplies forecasts and historical observations. Wikipedia supplies summaries and imagery.' },
    ],
  },
  2: {
    category: 'Browser editor · Prototype',
    headline: 'A link page you arrange by hand.',
    previewAlt: 'Dev LinkTree’s dark landing page with a link to start building a profile.',
    focus: 'Where does a drag begin?',
    problem: 'A note has to move like a card, accept text like a document and resize like a window. I built the interactions in plain JavaScript to work through what a mouse press should mean in each part of the block.',
    features: [
      { title: 'Compose freely', body: 'Add an image, type into a note or turn a social URL into a card. Arrange the blocks anywhere on the canvas.' },
      { title: 'Edit in place', body: 'Adjust the active block’s dimensions, corners and shadow while looking at the result. Pick a colour, gradient or uploaded image for the background.' },
    ],
    journey: 'Build a profile in one session',
    steps: [
      { title: 'Add a photo', body: 'Open the add menu and choose a local image. It appears as a movable block.' },
      { title: 'Set the layout', body: 'Drag from the body or resize from the corner. Add an editable note beside the image.' },
      { title: 'Link out', body: 'Paste a social URL and style its card. The link opens the destination directly from the canvas.' },
    ],
    decisions: [
      { title: 'Reserve the resize corner', body: 'I leave the bottom-right 16 pixels to native resizing and skip form controls when a drag begins. That keeps a slider adjustment from moving the whole card.', path: 'script.js#L292' },
      { title: 'Preserve the grab point', body: 'I measure the distance between the mouse and the block’s top-left corner on press. Subtracting that offset during movement keeps the card from snapping its corner to the cursor.', path: 'script.js#L314' },
      { title: 'Keep controls within reach', body: 'When the mouse leaves a social card, I check where it went. If the next target is inside the style panel, the controls stay open. The interaction depends on hover and a mouse.', path: 'script.js#L864' },
    ],
    evidence: { title: 'What survives a refresh?', body: 'The public prototype uses browser object URLs for local images and keeps layout changes in the current page. Refreshing clears the composition. Saving and publishing a profile are outside this build.', path: 'script.js#L119' },
    stack: [
      { title: 'Canvas', body: 'HTML, Tailwind CSS and inline styles position blocks and update their appearance.' },
      { title: 'Interaction', body: 'Vanilla JavaScript handles mouse events and file previews. The browser provides editable text and native resizing.' },
    ],
  },
};
