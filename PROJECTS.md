# Janvi Chaturvedi · Project case studies

## Contents

1. [Kissa](#kissa) — A family home rebuilt from memory.
2. [TWEET](#tweet) — Follow people, topics and evolving stories.
3. [Oddspace](#oddspace) — Turn photos into shareable flipbooks.
4. [CivicConnect](#civicconnect) — Track a repair from report to resident sign-off.
5. [Sāra Coffee Roasters](#sāra-coffee-roasters) — Find a coffee, brew it or try checkout.
6. [SwachDrishti](#swachdrishti) — From waste report to verified cleanup.
7. [Travel Explorer](#travel-explorer) — Compare places, seasons and daily costs.

---

## Kissa

*Sarvam Year-End Hackathon · Call Family More*

**A family home you can walk through and remember together.**

In Kissa, families describe a home and rebuild it in 3D. I built Memories, where relatives leave stories on objects, and led testing across the site.

| Project details | |
| --- | --- |
| My role | Developer |
| Team | BRX Devs |
| Status | Completed |
| Year | 2026 |
| Built with | Next.js, Three.js, TypeScript |

[Live project](https://kissa-sage.vercel.app/) · [Source](https://github.com/Shivamsinghmer/kissa) · [README](https://github.com/Shivamsinghmer/kissa#readme) · [Watch demo (MP4)](public/videos/project-demos/kissa.mp4)

![Kissa’s illustrated family courtyard with a neem tree and a doorway into the home.](public/images/project-kissa.jpg)

### Why I built it

#### Who planted the neem tree?

A photo can show you where the tree stood. It takes a relative to tell you who planted it. I wanted someone to ask that question at the tree and find the answer there on their next visit.

### Features

- **Recreate and walk through a family home** — The team’s room editor turns a spoken or written description into a layout the family can correct. Invited relatives can walk through the shared 3D home.
- **Stories and questions on objects** — I tied each story, question and reply to its room and object. Two rooms can each have a charpai without sharing a conversation. Members can request Hindi or English captions alongside the original.
- **Preview and share your voice** — I built the recording preview alongside the text. Contributors can discard a take, save just their words or explicitly consent to sharing the recording with room members.

### How it works

#### One tree, two phones

1. **Ask at the tree** — A relative selects the neem in the courtyard and leaves a question in Memories.
2. **Add a voice** — Another member opens that same tree, writes a reply and listens back before attaching a recording.
3. **Come back** — The first relative sees the new reply, can play shared audio and can request a translated caption alongside the original.

### How I tested the full site

I took a friend through the whole site on two phones. I explained why we built Kissa, then watched where she paused. We made a home, corrected the preview, left a memory, asked a question and exited the room. We even added a thali for fun.

- **What she told me** — She liked the interface, but we got stuck saving a voice note. I asked what she would change, anonymised the session notes and shared the sticking points with the team.
- **Getting around** — I struggled to walk backwards and missed the arrows. I proposed clearer arrows and a short first-visit guide showing phone users how to move through the room.
- **What we checked together** — She recorded on a Samsung and I listened on a Motorola. After she withdrew consent and I reloaded, the player disappeared and the text stayed. We also checked text-only saving and that cancelling released the microphone.

#### My findings and regression tests

- **Saving a voice note** — I reported a disabled save button after recording and consenting. The team isolated the missing step in Chrome. Adding text enabled saving with the same recording. [PR #66](https://github.com/Shivamsinghmer/kissa/pull/66)
- **A missing courtyard** — I reported a partial mobile render. After the fix I switched from floor plan to 3D three times and saw the full scene each time. [PR #67](https://github.com/Shivamsinghmer/kissa/pull/67)
- **Two signed-in accounts** — I checked that a reply survived reload, stayed on the neem and was hidden from nonmembers. I also checked Hindi translation. [PR #55](https://github.com/Shivamsinghmer/kissa/pull/55)
- **Two rooms, two charpais** — I used Vitest to check that switching rooms or selecting a similar object kept their stories separate. [PR #28](https://github.com/Shivamsinghmer/kissa/pull/28)
- **Keyboard and touch** — I checked focus after dismissal and whether scrolling inside the panel moved the 3D camera. [PR #31](https://github.com/Shivamsinghmer/kissa/pull/31)
- **Retry and access loss** — I fixed focus on retry and added Playwright coverage for sign-out, revoked access and out-of-order responses. [PR #42](https://github.com/Shivamsinghmer/kissa/pull/42)

The team’s Day 4 CI run passed 232 unit tests, a production build and 100 browser tests using fixtures.

[My contributor guide](https://github.com/Shivamsinghmer/kissa/blob/main/team/JANVI.md) · [Usability notes](https://github.com/Shivamsinghmer/kissa/blob/main/tests/usability/2026-12-28-family-session.md) · [Day 4 CI](https://github.com/Shivamsinghmer/kissa/actions/runs/52288997221) · [Testing record](https://github.com/Shivamsinghmer/kissa/blob/main/TESTING.md)

### Engineering decisions

#### When the first request finishes last

I switched objects and deliberately let the earlier request finish last. The regression test checks that the new panel never displays the previous object’s story. [e2e/memories-room.spec.ts#L582](https://github.com/Shivamsinghmer/kissa/blob/main/e2e/memories-room.spec.ts#L582)

#### Keep late saves in their room

A save can finish after someone has walked away. I cancel obsolete reads and check a version number before applying each write result. A slow upload can finish without changing the next object’s panel. [components/memories/MemoryPanel.tsx](https://github.com/Shivamsinghmer/kissa/blob/main/components/memories/MemoryPanel.tsx)

#### Distinguish a lost connection from lost access

I keep the draft in the open panel after a retryable error. When the server confirms access has ended, I clear the draft, stories and player, then move focus to the close control. [e2e/memories-room.spec.ts#L489](https://github.com/Shivamsinghmer/kissa/blob/main/e2e/memories-room.spec.ts#L489)

#### Update without interrupting

I poll the open object, pause in hidden tabs and check again on focus or reconnect. New replies are announced to screen readers and wait while someone is writing. [components/memories/MemoryPanel.tsx](https://github.com/Shivamsinghmer/kissa/blob/main/components/memories/MemoryPanel.tsx)

#### Playback after consent is withdrawn

The server rechecks membership and consent before issuing a playback link. After withdrawal, a link already issued can still work for up to one minute. The written story stays visible to members, and audio deletion is a separate action. [lib/server/audio.ts](https://github.com/Shivamsinghmer/kissa/blob/main/lib/server/audio.ts)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| My feature | React and TypeScript manage the panel, drafts, recording and playback inside the Next.js app. |
| Shared home | The team used React Three Fiber and Three.js for rooms, with Supabase for connected homes and private media. |
| Language | Configured Sarvam services support speech, translation and room interpretation. The practice flow also works with fixtures. |
| Verification | Vitest checks panel state. Playwright exercises navigation, focus and access changes in the browser. |

[Back to contents](#contents) · Next project → [TWEET](#tweet)

---

## TWEET

*Social publishing*

**Follow an idea long after it leaves the feed.**

I built a Django publishing app where readers can follow one creator’s work on a topic, subscribe to a single post as it evolves and trace what it inspires.

| Project details | |
| --- | --- |
| My role | Solo Developer |
| Status | Completed |
| Year | 2025–26 |
| Built with | Django, PostgreSQL, Django Channels |

[Live project](https://tweet-hveo.onrender.com/) · [Source](https://github.com/JANVI-CHATURVEDI/TWEET) · [README](https://github.com/JANVI-CHATURVEDI/TWEET#readme) · [Watch demo (MP4)](public/videos/project-demos/tweet.mp4)

![TWEET’s “Small posts. Big conversations.” homepage with featured posts and invitations to publish or browse.](public/images/project-tweet-preview.jpg)

### Why I built it

#### What happens after the first post?

Say an illustrator shares a first print. The useful part might come a week later, when they explain why the ink looked wrong. I wanted readers to find that update without having to follow everything the artist publishes.

### Features

- **Follow people, topics and series** — Readers can follow an author, a topic from that author or a single post as it becomes a series. Authors can credit the post that inspired a project, and readers can explore what came from the original.
- **Publish work at different stages** — Write a short post, poll or article, save a draft, schedule it or set it to expire. Studio supports copyable code and responsive project previews, and photo comparisons show before and after.
- **Discover through distinct feeds** — Following gives readers their subscriptions. For You ranks visible posts using freshness, engagement and relationship signals. Gallery and Articles views let readers browse by format.
- **Parallel Lives** — Answer the Daily Spark prompt to see your response beside another person’s answer from the same day. A seven-day archive lets you revisit the pairings.
- **Choose how to connect** — Unsaid keeps an author’s name out of the public thread. Two people must agree before exchanging handles. Staff retain moderation access.
- **Collect together** — Readers can discuss work in group chats and save posts to a shared board. Each member sees only the originals they still have permission to read.

### How it works

#### From a sketch to a series

1. **Find a print** — A reader follows one artist’s illustration tag. The Following feed includes work matching that artist and topic.
2. **Watch the post** — The reader follows a sketch. When the artist adds a chapter, it inherits the original audience.
3. **Catch up** — Updates shows visible chapters since the reader’s last visit. A new piece can link back to the sketch as its inspiration.

### Engineering decisions

#### 50 posts, at most 10 database queries

That’s the budget in my feed regression test. I joined author data, annotated counts, prefetched attachments and deferred article bodies and file bytes. The test counts queries on a fixture. It doesn’t measure production latency. [tweet/tests/test_platform.py#L182](https://github.com/JANVI-CHATURVEDI/TWEET/blob/main/tweet/tests/test_platform.py#L182)

#### Model a specific interest

A reader-to-tag link would follow every illustrator. I made the reader, creator and tag a unique combination, so the same person can follow different topics from different creators. [tweet/models.py](https://github.com/JANVI-CHATURVEDI/TWEET/blob/main/tweet/models.py)

#### Write once per chapter

I store a last-seen time per subscription. Opening the inbox takes a more complex query to find visible chapters since that time, but publishing avoids one notification write per follower. [tweet/selectors.py](https://github.com/JANVI-CHATURVEDI/TWEET/blob/main/tweet/selectors.py)

#### Recheck saved posts

A board stores a reference. If an author moves a public recipe into their Circle, the next board request drops it for readers outside that audience. I tested the change after a member had already joined. [tweet/tests/test_boards.py](https://github.com/JANVI-CHATURVEDI/TWEET/blob/main/tweet/tests/test_boards.py)

#### Keep live updates small

Someone can leave a group while a socket stays open. I send a refresh signal over WebSockets and fetch the content through Django’s permission checks. The extra request keeps access decisions in one place. [tweet/events.py](https://github.com/JANVI-CHATURVEDI/TWEET/blob/main/tweet/events.py)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Publishing | Django templates and vanilla JavaScript drive the interface. Django REST Framework serves the JSON feed. |
| Data | Django ORM supports local SQLite development and PostgreSQL with full-text search. |
| Live activity | Daphne and Django Channels deliver refresh signals. Polling covers gaps in the connection. |
| Verification | Django tests cover permissions and migrations. Playwright checks desktop and mobile flows, with PostgreSQL in CI. |

[Back to contents](#contents) · Next project → [Oddspace](#oddspace)

---

## Oddspace

*Collaborative editor*

**A scrapbook you can explore together.**

I built a browser-based scrapbook studio where photos become interactive flipbooks. People can create illustrated spreads, turn their own photos into stickers, connect pages and invite friends to build a book together.

My work covered the SVG editor, local-first draft storage and collaborative editing, including field-level conflict handling that keeps unsynced work recoverable.

| Project details |  |
| --- | --- |
| My role | Full-stack Developer |
| Status | Completed · 2027 |
| Built with | Next.js, TypeScript, Supabase, SVG, IndexedDB |

[Live project](https://somewhereodd.vercel.app/) · [Sample book](https://somewhereodd.vercel.app/s/demo) · [Source](https://github.com/JANVI-CHATURVEDI/Oddspace)

![An illustrated scrapbook from Oddspace.](public/doodle/oddspace.webp)

### Overview

**What if a ticket stub could turn the page?**

A photo grid can put a trip in order, but it leaves out the small things that made the trip yours. In the sample book, a ticket tucked beside four photos takes you to a trip log. I wanted people to decide how their memories connect, rather than just arrange them in chronological order.

### Features

#### Build a spread

Start with a blank page, choose from six photo stories or copy the starter scrapbook. Arrange photos in editable frames, add handwriting and create extra pages for pictures that don't fit.

#### Make the pages interactive

Turn photos into stickers, connect objects to other pages and add interactive elements. A birthday invitation can open in an envelope with a countdown, poll or RSVP.

#### Invite another editor

Friends can work on private boards, pin feedback to pictures and revisit earlier versions. Published books can also appear in Explore, where creators decide whether others can remix them.

#### Create with Oddy

Use AI-assisted editing to describe changes to your scrapbook. Oddy can help with layout adjustments while keeping proposed changes reviewable before they are applied.

### How it works

**From four photos to a shareable book**

#### 01 · Start locally

Guests can create a book without signing in. IndexedDB keeps their drafts and photos in the browser.

#### 02 · Arrange the layers

Move a frame, write a caption, create stickers and link a ticket to another page. The editor and reader share the same SVG renderer, keeping the published layout consistent.

#### 03 · Send the book

Export an interactive HTML book as a guest, or sign in to publish a shareable link. You can update or revoke that link later.

### Engineering decisions

#### Two editors, one field

Collaborative editing gets complicated when two people change the same thing. I built a command-based editing flow where the server applies edits against the latest saved revision. Changes to different fields can merge, while competing edits to the same field trigger a conflict. The editor preserves unsynced work so it can be recovered.

I tested this using two independent Playwright browser sessions.

[Two-user collaboration test](https://github.com/JANVI-CHATURVEDI/Oddspace/blob/main/tests/browser/live-editing.spec.ts)

#### Publish a snapshot

A reader shouldn't see a half-written page. Publishing creates a snapshot of the current draft, keeping later edits private until the creator publishes again. A browser test verifies that changes don't leak into an already published book.

[Publishing test](https://github.com/JANVI-CHATURVEDI/Oddspace/blob/main/tests/browser/publish.spec.ts)

#### Keep photos local during AI edits

Photo placement and background removal run in the browser. Oddy sends prompts and relevant layout details to Cloudflare Workers AI, then validates proposed changes before the creator reviews them.

[AI editing API](https://github.com/JANVI-CHATURVEDI/Oddspace/blob/main/src/app/api/ai/route.ts)

#### Preserve guest drafts

Creating a scrapbook shouldn't depend on creating an account. I used IndexedDB to store drafts and their photos locally, allowing guests to leave and return without losing their work in the same browser.

[Guest draft storage](https://github.com/JANVI-CHATURVEDI/Oddspace/blob/main/src/features/editor/storage.ts)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Editor & reader | Next.js, React, TypeScript, Zustand and SVG. |
| Persistence | IndexedDB for guest drafts, Supabase Auth, PostgreSQL and Supabase Storage for shared work. |
| Creative tools | MediaPipe for photo cutouts and Cloudflare Workers AI for Oddy. |
| Verification | Vitest, Playwright and GitHub Actions. |

### Why I built it

I wanted to make a scrapbook feel less like a collection of pictures and more like a story someone could actually explore, with little details leading to places the viewer wouldn't expect.

[Live project](https://somewhereodd.vercel.app/) · [Source](https://github.com/JANVI-CHATURVEDI/Oddspace) · [README](https://github.com/JANVI-CHATURVEDI/Oddspace#readme)

[Back to contents](#contents) · Next project → [CivicConnect](#civicconnect)

---

## CivicConnect

*Civic infrastructure*

**A repair history residents can question.**

I built a reporting system that follows a street issue from a resident’s photo through staff assignment, repair and public tracking. Residents can reopen a case if the fix fails.

| Project details | |
| --- | --- |
| My role | Solo Developer |
| Status | In development |
| Year | 2026 |
| Built with | Django, PostgreSQL, Leaflet |

[Live project](https://civicconnect-z7u1.onrender.com/) · [Source](https://github.com/JANVI-CHATURVEDI/CivicConnect) · [README](https://github.com/JANVI-CHATURVEDI/CivicConnect#readme) · [Watch demo (MP4)](public/videos/project-demos/civicconnect.mp4)

![CivicConnect’s Mumbai skyline, report button, recent issue and public service totals.](public/images/project-civicconnect-hero.jpg)

### Why I built it

#### What does “resolved” mean?

A crew can complete a job while the water main is still leaking. I gave the resident a separate decision about the outcome and kept the history visible when a case goes back to staff.

### Features

- **Report and track a street issue** — Residents can pin a location, attach a photo and check for nearby reports before submitting. The receipt leads back to the same case, with a timeline of what changed and when.
- **Assign and review repairs** — State teams assign officers and track overdue work. Difficult-to-route reports go to manual review. Residents can confirm the repair or reopen it, with a separate rating for the service.
- **Explore local progress in Civic Pulse** — The public map, searchable report directory and trend charts share filters for state, period, category and status. They show a limited public record of the repair.

### How it works

#### Follow a leaking main

1. **Route the report** — The location guides routing. If the state and coordinates disagree, the case waits for review.
2. **Record the repair** — An officer acknowledges the assignment and records progress. Each status change leaves a dated event.
3. **Check the outcome** — The resident confirms or reopens the repair separately from rating the service. Reopening resets the response deadline.

### Engineering decisions

#### Two officers, one open report

A PostgreSQL concurrency test sends competing status changes against the same report and checks that only one succeeds. A second test puts a resident edit behind a staff lock. [reports/test_concurrency.py#L39](https://github.com/JANVI-CHATURVEDI/CivicConnect/blob/main/reports/test_concurrency.py#L39)

#### Make retries safe

If the connection drops after submission, a second attempt can create another job. I lock the submitting account during the check and reuse the existing receipt for the same submission key. [reports/services.py](https://github.com/JANVI-CHATURVEDI/CivicConnect/blob/main/reports/services.py)

#### Commit status and history together

I lock the report, check the actor’s role against its current state and write the change and audit event in one transaction. A competing edit waits and has to pass the checks again. [reports/lifecycle.py](https://github.com/JANVI-CHATURVEDI/CivicConnect/blob/main/reports/lifecycle.py)

#### Separate public and staff data

I defined the public fields explicitly, rounded map coordinates to three decimal places and limited previews to approved images. This gives residents a useful area to search while keeping the exact pin off the public map. [reports/public.py](https://github.com/JANVI-CHATURVEDI/CivicConnect/blob/main/reports/public.py)

#### Keep a photo reviewable

I limit the decoded image size and re-encode uploads to strip EXIF metadata. Originals require a permission check. If automated review is down, staff still receive the report and the image stays private. [reports/uploads.py#L38](https://github.com/JANVI-CHATURVEDI/CivicConnect/blob/main/reports/uploads.py#L38)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Intake | Django templates and REST Framework endpoints share the reporting workflow. |
| State | PostgreSQL transactions protect edits, assignments and status history. |
| Public view | Leaflet plots rounded points. Django aggregates the same filtered reports for trends and service metrics. |
| Deployment | Docker and Render configuration package the app. Scheduled escalation requires a separate command. Uploads default to local disk, with private Supabase Storage available when configured. Changing storage backends requires moving existing files separately. |

[Back to contents](#contents) · Next project → [Sāra Coffee Roasters](#sāra-coffee-roasters)

---

## Sāra Coffee Roasters

*Full-stack commerce*

**From the brewer on your counter to the right grind.**

I designed an illustrated storefront for a fictional Bengaluru café and built the backend for guest checkout. A coffee recommendation carries through to a recipe, a bag and a Razorpay test order.

| Project details | |
| --- | --- |
| My role | Designer & Developer |
| Status | Completed |
| Year | 2026 |
| Built with | React, TypeScript, PostgreSQL |

[Live project](https://sara-roasters.vercel.app/) · [Source](https://github.com/JANVI-CHATURVEDI/Cofeeshop) · [README](https://github.com/JANVI-CHATURVEDI/Cofeeshop#readme) · [Watch demo (MP4)](public/videos/project-demos/sara-coffee.mp4)

![Sāra’s Bengaluru greeting, illustrated coffee beans and taped café photographs beside the shop link.](public/images/project-sara-roasters-hero.jpg)

### Why I built it

#### “I have a French press. What should I buy?”

Someone who knows their brewer may have no idea which beans or grind to order. I made the brewer the starting point and kept that choice with the shopper all the way to checkout.

### Features

- **Find beans and grind for your brewer** — Shoppers choose their brew method and taste preferences. The finder suggests an in-stock Indian coffee and preselects a grind that shoppers can change on the product page.
- **Brew from a recipe** — The recommendation links to a matching recipe. Pour-over and French press guides include timers so shoppers can follow the recipe while brewing.
- **Try guest checkout** — The bag survives a refresh, and WELCOME15 applies to an eligible first order with a subtotal of at least ₹500. Razorpay runs in test mode. No real money changes hands and nothing ships.

### How it works

#### One French press order

1. **Pick a grind** — The finder preselects the grind. Two bags of the same coffee with different grinds remain separate items.
2. **Price the bag** — The checkout API verifies stock and options, recomputes delivery and discounts, then saves a pending order in PostgreSQL.
3. **Wait for confirmation** — A private token lets the browser check order status. Purchased items leave the bag only after the server confirms payment.

### Engineering decisions

#### Failure → capture → duplicate → late failure

I replayed this sequence against an isolated PGlite database. The test expects one record per event ID and a paid order at the end. It also rejects tampered signatures and mismatched totals. [tests/backend.test.ts](https://github.com/JANVI-CHATURVEDI/Cofeeshop/blob/main/tests/backend.test.ts)

#### Rebuild totals on the server

I send product IDs, options and quantities to checkout. The server validates those choices against the catalogue and calculates the total from shared pricing rules, ignoring client-side prices. [server/pricing.ts](https://github.com/JANVI-CHATURVEDI/Cofeeshop/blob/main/server/pricing.ts)

#### Reserve the first-order discount

Two tabs can try to use WELCOME15 at once. I lock the email, phone and token in a consistent order, then check existing orders inside the transaction. An unresolved checkout can hold up a second attempt. [server/checkoutStore.ts#L74](https://github.com/JANVI-CHATURVEDI/Cofeeshop/blob/main/server/checkoutStore.ts#L74)

#### Handle a checkout retry

I store a fingerprint of the order alongside the checkout token hash. If the same request arrives twice, I return its receipt. A different bag using that token gets a conflict response. [server/checkoutStore.ts#L86](https://github.com/JANVI-CHATURVEDI/Cofeeshop/blob/main/server/checkoutStore.ts#L86)

#### Make payment events safe to repeat

After signature verification, I record each event ID once, lock the order and compare the amount and currency. Once the order is paid, a delayed failure cannot reverse it. [server/checkoutStore.ts#L117](https://github.com/JANVI-CHATURVEDI/Cofeeshop/blob/main/server/checkoutStore.ts#L117)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Storefront | React and TypeScript connect the finder, catalogue and recipe timers. Zustand keeps the bag across visits. |
| Checkout | Node.js functions on Vercel use Zod to validate guest orders before creating Razorpay test payments. |
| Records | PostgreSQL stores checkout state, token hashes and processed webhook IDs. |
| Verification | Playwright follows shopper journeys. Node tests exercise pricing and payment events with PGlite. |

[Back to contents](#contents) · Next project → [SwachDrishti](#swachdrishti)

---

## SwachDrishti

*Sanitation operations*

**Which waste report should a crew tackle first?**

I connected citizen reports, supervisor dispatch and worker routes in one map-based app. Each job carries the reasons for its priority and a way for residents to challenge a cleanup.

| Project details | |
| --- | --- |
| My role | Solo Developer |
| Status | Completed |
| Year | 2026 |
| Built with | Django, React, Leaflet.js |

[Live project](https://swachdrishti.vercel.app) · [Source](https://github.com/JANVI-CHATURVEDI/SwachDrishti) · [README](https://github.com/JANVI-CHATURVEDI/SwachDrishti#readme) · [Watch demo (MP4)](public/videos/project-demos/swachdrishti.mp4)

![SwachDrishti’s green dashboard introduction with a collection crew and a cleanup review.](public/images/project-swachdrishti.jpg)

### Why I built it

#### A queue needs more than a timestamp

Two equally large piles need different responses if one is outside a school and neighbours have reported it repeatedly. I wanted supervisors to see why a job moved up the queue before sending a crew.

### Features

- **Report waste or book a pickup** — Residents can pin waste on a map, attach a photo and check for similar reports nearby before submitting. Separate pickup slots cover items such as e-waste.
- **Dispatch with the reasons in view** — Supervisors can inspect the factors behind a report’s priority, see crew workloads and assign a worker. The worker’s map suggests an order for their assigned stops.
- **Check and reopen cleanups** — Supervisors can review before-and-after photos and a cleanup assessment. Image-based scoring depends on Gemini availability. Residents can confirm the result or send the job back with a reason.

### How it works

#### A waste pile outside a school

1. **Classify** — The resident adds a pin and description. The app suggests a waste category and severity for review.
2. **Prioritise** — The server checks nearby open reports, active hotspots and address clues. A supervisor sees the reasons alongside the score.
3. **Revisit** — The crew submits an after photo. If waste remains, reopening adds 25 points and records the resident’s reason in the priority factors.

### Engineering decisions

#### The reasons are part of the result

I test the score, its priority band and the factors returned with it. A change to the calculation can affect both the order of work and what a supervisor sees. [backend/core/tests.py](https://github.com/JANVI-CHATURVEDI/SwachDrishti/blob/main/backend/core/tests.py)

#### Keep dispatch independent of AI

Gemini can suggest a category and severity when configured. If image analysis is unavailable, the service falls back to text and filename rules. The queue uses a separate scoring function either way. [backend/ai_service/service.py](https://github.com/JANVI-CHATURVEDI/SwachDrishti/blob/main/backend/ai_service/service.py)

#### Put a ceiling on repetition

Every nearby report contributes eight points, capped at 32. This lets repeated complaints raise urgency without letting volume outweigh every other factor indefinitely. [backend/core/priority.py](https://github.com/JANVI-CHATURVEDI/SwachDrishti/blob/main/backend/core/priority.py)

#### Explain a sensitive location

At intake I check open reports within 150 metres and look for words such as “school” or “hospital” in the address. The rule is easy to inspect but can miss an unlabelled school. [backend/reports/views.py](https://github.com/JANVI-CHATURVEDI/SwachDrishti/blob/main/backend/reports/views.py)

#### Trade route precision for simplicity

I start with a high-priority task, then weight the distance to each remaining stop by urgency. The result is an ordering aid. It cannot account for street closures or traffic. [frontend/src/pages/WorkerDashboard.jsx](https://github.com/JANVI-CHATURVEDI/SwachDrishti/blob/main/frontend/src/pages/WorkerDashboard.jsx)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Dashboards | React and Tailwind CSS provide citizen, worker, supervisor and admin views. |
| Operations | Django REST Framework connects reports, assignments, pickups and verification records. |
| Mapping | Leaflet displays report pins, active hotspots and the suggested route between jobs. |
| Checks | Django API tests cover reporting, duplicate checks, task assignment and citizen verification. |

[Back to contents](#contents) · Next project → [Travel Explorer](#travel-explorer)

---

## Travel Explorer

*Travel planning*

**Pick a place, then find a good month to go.**

I built a map-based guide that combines a curated destination list with weather, historical rainfall and nearby places. Travellers can see why a month ranks well and share the search that got them there.

| Project details | |
| --- | --- |
| My role | Solo Developer |
| Status | In development |
| Year | 2026 |
| Built with | React, Leaflet.js, React Router |

[Live project](https://travel-destination-explorer-neon.vercel.app/) · [Source](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer) · [README](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer#readme) · [Watch demo (MP4)](public/videos/project-demos/travel-explorer.mp4)

![Travel Explorer’s destination search over a mountain landscape with suggested searches.](public/images/project-travel.jpg)

### Why I built it

#### Will October be too wet?

For a trip next week I need the forecast. For a trip months away I want to compare seasons. I put those questions in the same guide and kept the evidence for each separate.

### Features

- **Search and share a map view** — Search the destination index and filter by region, mood, budget and rating. Hovering on a card highlights its map pin. Shared links restore both filters and sort order.
- **Compare travel dates** — The five-day forecast helps with near-term plans. A separate 12-month view uses archived temperature, rainfall and wet-day data to explain which months score well.
- **Plan stops and daily costs** — Switch between sights, stays and restaurants on the map. Dietary filters depend on available tags, and estimated spending by budget tier covers accommodation, meals and transport.

### How it works

#### Planning a trip to Kyoto

1. **Find Kyoto** — Choose Asia and search for Kyoto. The results list and pins come from the same filtered collection.
2. **Look beyond this week** — Open Best time and compare the highlighted months with their wet-day counts and average temperatures.
3. **Plan around the weather** — Check the map for nearby stops and review meal, stay and transport estimates before sharing the filtered search.

### Engineering decisions

#### 65% temperature, 35% rainfall

I give 18–27 °C the highest comfort score and penalise both wet days and total rainfall. Months with fewer than 20 days of data cannot place in the top three. The ranking reflects my comfort preferences and recent observations. [src/lib/climate.js](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer/blob/main/src/lib/climate.js)

#### Give the search one owner

I read filters directly from URL parameters. Changing one preserves the others, strips defaults and replaces the current history entry so typing doesn’t fill the Back stack. [src/components/ExplorePage.jsx](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer/blob/main/src/components/ExplorePage.jsx)

#### Limit concurrent requests

Four workers pull destinations from a queue. Summary and weather requests can fail independently. Completed cards update progressively, and a run ID prevents earlier requests from replacing newer results. [src/hooks/useLivePlaces.js](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer/blob/main/src/hooks/useLivePlaces.js)

#### Cache by how quickly data ages

I reuse weather for up to 30 minutes and historical climate for up to seven days within a session. Request timeouts and limited retries let the guide carry on when a provider stalls. [src/lib/api.js](https://github.com/JANVI-CHATURVEDI/Travel-Destination-Explorer/blob/main/src/lib/api.js)

### Tech stack

| Responsibility | Implementation |
| --- | --- |
| Discovery | React and React Router connect the destination index, search parameters and guide pages. |
| Geography | Leaflet plots destination coordinates and nearby places from OpenStreetMap via Overpass. |
| Conditions | Open-Meteo supplies forecasts and historical observations. Wikipedia supplies summaries and imagery. |

[Back to contents](#contents) · Next project → [Kissa](#kissa)
