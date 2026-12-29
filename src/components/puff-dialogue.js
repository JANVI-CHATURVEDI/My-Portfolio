export const PROJECT_LINES = {
  swachdrishti: ['curious|Who picks up a waste report?~Follow it to the cleanup crew.', 'thinking|Open the map and follow a report.'],
  'civicconnect-ai': ['curious|Spot a pothole?~Report it and track the repair.~Check the fix for yourself.', 'happy|A fixed pothole! That’s a good ending.'],
  tweet: ['thinking|Got something to say?~Try posting without your name.', 'shy|I’d post a little hello.'],
  'dev-linktree': ['joy|Drag a link where you want it.', 'curious|Which link would you put first?'],
  'one-time-secret': ['shy|Send it for one read.~Open it before it disappears.', 'curious|One peek. Who would you send it to?'],
  'coffee-shop': ['happy|Take a peek at the coffee menu.', 'love|I’d order a cupcake with my coffee.'],
  'travel-explorer': ['curious|Pick a place.~Check the weather before you pack.', 'joy|Can I come if it’s cloudy?'],
};

export const SECTION_LINES = {
  home: ['happy|Hi, I’m Puff. I’ll float with you.'],
  experience: ['curious|See what Janvi worked on.'],
  certifications: ['happy|There’s a little surprise in this list.'],
  projects: ['curious|Pick a project. I’ll come along.'],
  overview: ['curious|Start with the problem Janvi saw.'],
  workflow: ['thinking|Follow what happens after the click.'],
  engineering: ['curious|Peek at how Janvi built it.'],
  reflection: ['happy|See what Janvi would try next.'],
  about: ['happy|I’ll make room for Janvi’s story.'],
  education: ['happy|See where Janvi got her start.'],
  skills: ['curious|Look for Django in the backend.~Then spot React in the UI.'],
  offclock: ['happy|Meet Janvi outside the editor.'],
  gallery: ['happy|Take your time with the photos.'],
  'quick-note': ['love|Leave Janvi a little doodle.'],
  components: ['curious|Try the tree or pick a postcard.'],
  'preview-code': ['thinking|Try it first. Then peek at the code.'],
  installation: ['curious|Here’s how to get it running.'],
  foot: ['happy|Come back for another little tour.'],
};

export const ROUTE_LINES = {
  '/about': SECTION_LINES.about,
  '/projects': ['curious|Try searching by name or tool.'],
  '/components': SECTION_LINES.components,
  '/components/forest-tree': ['joy|Wave at the tree.~Watch the leaves sway.'],
  '/components/quick-note': ['happy|Try a paper. Then peek at the code.'],
};

export const CONTROL_LINES = {
  paper: ['love|Pick a paper to write or draw on.'],
  'note-link': ['love|Want to leave Janvi a hello?'],
  email: ['shy|I’ll leave the hello to you.'],
  resume: ['happy|Find Janvi’s experience in one place.'],
  'project-preview': ['curious|Peek here. Open the full story next.'],
  'project-live': ['excited|Go give the real thing a try.'],
  'project-source': ['thinking|Open the code and see how it fits.'],
  github: ['curious|See what Janvi’s building next.'],
  linkedin: ['happy|You can say hello to Janvi here.'],
  'social-x': ['curious|See what Janvi’s sharing lately.'],
  leetcode: ['curious|Hover a square to see that day.'],
  theme: ['happy|Try the other light. I’ll adjust.'],
  'projects-nav': ['excited|That folder holds Janvi’s projects.'],
  experience: ['curious|Open this to see what Janvi did there.'],
  credential: ['curious|You can open the original credential.'],
  gallery: ['happy|Open a photo for a closer look.'],
  'project-list': ['curious|Use the list if you’re skimming.'],
  'project-cards': ['joy|Try cards for a bigger look.'],
  'activity-day': ['curious|See what Janvi did that day.'],
  'code-preview': ['curious|Give the component a little test drive.'],
  'code-tab': ['thinking|Here’s where you can see the code.'],
  'copy-code': ['happy|Take a little code with you.'],
  'tree-variant': ['joy|Try another tree. I’ll find some shade.'],
  'component-search': ['curious|Try searching for “tree” or “note.”'],
  'medal-open': ['joy|There it is! Janvi’s kho-kho bronze.', 'happy|Look at that little swing.'],
  'medal-mouse': ['excited|See the bronze card?~Hover to bring the medal down.'],
  'medal-touch': ['excited|See the bronze card?~Tap it to reveal Janvi’s medal.'],
  'medal-keyboard': ['excited|A little surprise!~Press Enter to reveal the medal.'],
};

export const AMBIENT_LINES = {
  home: ['happy|I think I’ll float here with you.', 'curious|I wonder what Janvi will build next.'],
  projects: ['thinking|I’d put a tiny cloud in every demo.', 'curious|Which of these would you use first?'],
  about: ['happy|If Janvi plays guitar, I’ll hum along.'],
  certifications: ['joy|One day I’ll learn to run. Somehow.'],
  components: ['joy|I wonder if that tree likes rain.'],
  'quick-note': ['love|I’d draw you a very small cloud.'],
};

export const MOMENT_LINES = {
  hello: {
    morning: ['happy|Morning! I’m Puff.~I’ll float with you.'],
    afternoon: ['happy|Hey, I’m Puff.~Want a little tour?'],
    evening: ['happy|Good evening. I’m Puff.~Make yourself at home.'],
    night: ['shy|Up late? I’m Puff.~We can take the quiet tour.'],
  },
  return: {
    morning: ['happy|Morning, welcome back!'],
    afternoon: ['love|Welcome back. Shall we keep looking?'],
    evening: ['happy|Good evening. Nice to see you again.'],
    night: ['shy|Back for a little late-night look?'],
  },
  theme: {
    dark: ['shy|Lights down. The stars can come out.', 'happy|A little night sky. Lovely.'],
    light: ['joy|Hello, sunshine!', 'happy|Lights up! I can see my fluff.'],
  },
  resumed: {
    short: ['happy|You’re back. Where were we?'],
    long: ['shy|I had a little nap. Shall we carry on?'],
  },
  lateAside: ['sleepy|I’ll keep the late shift with you.'],
  goodbye: ['love|Thanks for the late-night company.'],
  sameProject: ['curious|Back for another look at this one?'],
  samePlace: ['happy|Want to pick up where we left off?'],
};

export function puffDayPart(hour) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 22) return 'evening';
  return 'night';
}

export function readPuffVisit(storage, now) {
  try {
    const visit = JSON.parse(storage.getItem('puff:last-visit:v1'));
    if (typeof visit?.at === 'number' && visit.at > 0 && visit.at <= now &&
        now - visit.at < 30 * 86400000 && typeof visit.path === 'string') return visit;
  } catch {
    return null;
  }
  return null;
}

export function savePuffVisit(storage, at, path) {
  try {
    storage.setItem('puff:last-visit:v1', JSON.stringify({ at, path }));
  } catch {}
}

export const SHAPE_LINES = {
  cat: ['Give me a second to find my meow.'],
  dragon: ['Want to see a tiny spark?'],
  bunny: ['I’ll try a little hop.'],
  whale: ['Shall we swim through the sky?'],
  heart: ['Save this tiny heart for later.'],
};

export const PUFF_LINES = {
  pickUp: ['surprised|Where are we off to?'],
  drop: ['happy|I’ll sit here for a bit.', 'love|Can we do that again sometime?'],
  dropEdge: ['happy|I’ll keep watch from here.'],
  dropText: ['shy|I’ll scoot so you can read.'],
  dragFast: ['joy|Let’s do one more swoop.'],
  boop: ['love|Boop! What shall we explore?', 'joy|That tickles. Try it again.', 'love|Hi, you. I’ll tag along.'],
  back: ['happy|I’ll be a cloud for a while.'],
  trick: ['curious|Tap twice for a little trick.'],
};

const BUBBLE_LENGTH = 45;

function splitThought(text, count) {
  if (count <= 1) return [text];
  const words = text.split(/\s+/);
  if (words.length <= 1) return [text];

  const target = text.length / count;
  let best = 1;
  let bestScore = Infinity;
  let length = 0;
  for (let i = 1; i <= words.length - count + 1; i++) {
    length += words[i - 1].length + (i > 1 ? 1 : 0);
    const punctuation = /[.!?,;:]$/.test(words[i - 1]);
    const score = Math.abs(target - length) - (punctuation ? 8 : 0);
    if (score < bestScore) {
      best = i;
      bestScore = score;
    }
  }
  const first = words.slice(0, best).join(' ');
  const rest = words.slice(best).join(' ');
  return [first, ...splitThought(rest, count - 1)];
}

export function parsePuffThought(raw, fallbackMood, moods) {
  const labelled = raw.match(/^([a-z]+)\|([\s\S]*)$/);
  const hasMood = labelled && Object.hasOwn(moods, labelled[1]);
  const mood = hasMood ? labelled[1] : fallbackMood;
  const text = hasMood ? labelled[2] : raw;
  const beats = text.split('~').flatMap((beat) => {
    const override = beat.trim().match(/^@([a-z]+)\s+([\s\S]*)$/);
    const hasOverride = override && Object.hasOwn(moods, override[1]);
    const line = (hasOverride ? override[2] : beat).trim();
    return line ? [[hasOverride ? override[1] : mood, line]] : [];
  });
  if (beats.length > 3) {
    beats[2][1] = beats.slice(2).map(([, line]) => line).join(' ');
    return beats.slice(0, 3);
  }

  let spareBubbles = 3 - beats.length;
  return beats.flatMap(([beatMood, line]) => {
    const count = Math.min(1 + spareBubbles, line.split(/\s+/).length, Math.ceil(line.length / BUBBLE_LENGTH));
    spareBubbles -= count - 1;
    return splitThought(line, count).map((part) => [beatMood, part]);
  });
}
