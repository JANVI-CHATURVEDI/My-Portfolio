export const PROJECT_LINES = {
  oddspace: ['curious|Is that ticket a button?', 'love|Save a page for me?'],
  kissa: ['curious|See the charpai?~You can leave a story there.', 'love|Even the neem tree remembers.'],
  'civicconnect-ai': ['curious|A pothole with a paper trail!', 'happy|I like the bit after “fixed”.~You get to check.'],
  tweet: ['shy|My first post?~“Chance of me today.”', 'thinking|Would #cloud count as a selfie?'],
  swachdrishti: ['curious|Wait for the after photo.', 'happy|A clean street. With receipts.'],
  'coffee-shop': ['love|One cappuccino, extra cloud.', 'happy|I’m here for the foam.'],
  'travel-explorer': ['excited|Weather? Finally, my department!', 'curious|Where are we going?~I packed light.'],
  'dev-linktree': ['happy|You can rearrange everything.', 'curious|Which link gets top billing?'],
};

export const PROJECT_STORIES = {
  oddspace: {
    hello: 'happy|Four photos, one little trip.',
    again: 'curious|One more page?',
    workflow: 'excited|Tap the ticket in the sample book!',
    engineering: 'thinking|What if we both edit that note?',
  },
  kissa: {
    hello: 'love|This house keeps family stories.',
    again: 'happy|Back to the courtyard?',
    workflow: 'curious|Pick an object.~What would you leave there?',
    testing: 'happy|Janvi tested this with a friend.~They even added a thali!',
    engineering: 'happy|Janvi built the Memories panel.~That’s where the stories live.',
  },
  'civicconnect-ai': {
    hello: 'curious|Follow one report all the way.',
    again: 'curious|Checking on that pothole?',
    workflow: 'happy|Residents get the last word.~They can check the repair.',
    engineering: 'thinking|See the public map?~The pins hide exact locations.',
  },
  tweet: {
    hello: 'joy|Tiny posts. Lots of moving parts.',
    again: 'shy|I’m still drafting my first post.',
    workflow: 'curious|Follow the sketch!~I want to see the next print.',
    engineering: 'thinking|I saved that post…~Can I still see it if it goes private?',
  },
  swachdrishti: {
    hello: 'curious|Who gets sent to clean up?',
    again: 'happy|Back on cleanup duty!',
    workflow: 'happy|The crew sends an after photo.~Residents check the result.',
    engineering: 'thinking|What if the AI takes a nap?~The queue still works.',
  },
  'coffee-shop': {
    hello: 'curious|Need help picking a roast?',
    again: 'joy|Another coffee break?',
    workflow: 'happy|Pick a grind.~There’s even a brew timer.',
    engineering: 'curious|Did my payment go through?~I’ll wait for the webhook.',
  },
  'travel-explorer': {
    hello: 'curious|We can pick the month, too.',
    again: 'happy|Still deciding where to go?',
    workflow: 'curious|Check the best month to visit.~I’ll check the clouds.',
    engineering: 'thinking|Weather changes faster than cities.~Janvi caches them separately.',
  },
  'dev-linktree': {
    hello: 'happy|A little page for your links.',
    again: 'curious|Rearranging the furniture?',
    workflow: 'joy|Drag a photo in beside a link.',
    engineering: 'happy|Just JavaScript and a browser.~No server needed for edits.',
  },
};

export const SECTION_LINES = {
  home: ['happy|That’s Janvi. I’m on cloud duty.'],
  experience: ['happy|She’s worked on mobile apps too.'],
  certifications: ['curious|One of these actually swings.'],
  projects: ['shy|I supervised these.~@happy Mostly from up here.'],
  overview: ['curious|Here’s what got her started.'],
  workflow: ['curious|Follow one click with me.'],
  engineering: ['thinking|My favourite bit is under here.'],
  testing: ['curious|Want to see what Janvi found?'],
  about: ['love|That’s my human. ♡'],
  education: ['happy|A little Janvi history.'],
  skills: ['happy|Django again? She loves that one.'],
  offclock: ['curious|Want to see her off duty?'],
  gallery: ['shy|I’m just outside the frame.'],
  'quick-note': ['love|Draw her something tiny?'],
  components: ['happy|You can take these home.'],
  'preview-code': ['thinking|I peek at the code too.'],
  installation: ['happy|Ready to give it a home?'],
  foot: ['love|Thanks for visiting our little corner.'],
};

export const ROUTE_LINES = {
  '/about': SECTION_LINES.about,
  '/projects': ['curious|Try searching for Django.'],
  '/components': SECTION_LINES.components,
  '/components/forest-tree': ['joy|I water this one.'],
  '/components/quick-note': ['happy|Tiny stationery shop, this way.'],
};

export const CONTROL_LINES = {
  portrait: ['love|That’s my human. ♡', 'shy|She drew me with eyebrows.'],
  django: ['happy|She keeps coming back to Django.'],
  react: ['joy|Hey, I’m made of that!'],
  postgres: ['thinking|Somebody has to remember things.'],
  tree: ['happy|Just a little drizzle.'],
  paper: ['shy|I’d pick pink.', 'love|Room for a tiny cloud?'],
  'note-link': ['happy|I can deliver a little hello.'],
  email: ['love|Tell her I sent you.'],
  resume: ['thinking|I’m missing from the references.', 'shy|Do zippers count as a skill?'],
  'project-preview': ['curious|Just a little peek?'],
  'project-live': ['excited|Ooh, field trip!'],
  'project-source': ['thinking|Let’s look under the hood.'],
  github: ['happy|She keeps her blueprints here.'],
  linkedin: ['happy|Tell her Puff says hi.'],
  'social-x': ['curious|What’s she talking about today?'],
  leetcode: ['thinking|I got stuck on Two Sum.~One plus one makes a bigger cloud.'],
  theme: ['curious|Mind if I blink?'],
  'projects-nav': ['excited|I packed the projects in here.'],
  experience: ['curious|Want the longer version?'],
  credential: ['happy|She kept the original too.'],
  gallery: ['shy|I tried to photobomb this one.'],
  'project-list': ['happy|Taking the shortcut?'],
  'project-cards': ['joy|Back to the little windows!'],
  'activity-day': ['thinking|I count the squares sometimes.'],
  'code-preview': ['curious|Can I try it next?'],
  'code-tab': ['happy|Here’s how the trick works.'],
  'copy-code': ['joy|Take a little piece with you.'],
  'tree-variant': ['curious|What’s growing next?'],
  'component-search': ['happy|Try “tree” or “note”.'],
  'medal-open': ['excited|SHE WON THAT!~@love Kho-kho bronze. So proud.'],
  'medal-mouse': ['curious|Psst. The bronze one moves.~Hover over it.'],
  'medal-touch': ['curious|Psst. Tap the bronze one.'],
  'medal-keyboard': ['curious|Psst. On the bronze card,~press Enter.'],
};

export const AMBIENT_LINES = {
  home: ['thinking|Do clouds need résumés?', 'shy|I was promised snacks.', 'happy|I have a very short commute.'],
  projects: ['thinking|Janvi said “one small change”.~@shy That was two hours ago.', 'happy|My job is quality control.~@shy I poke things.'],
  about: ['happy|I’m in charge of the weather.'],
  certifications: ['joy|I tried running once.~Mostly drifted.'],
  components: ['curious|Does that tree like rain?'],
  'quick-note': ['love|My signature is a little puff.'],
};

export const MOMENT_LINES = {
  emergencyContact: 'surprised|Who gave you my number?',
  introduction: 'relieved|Phew! Made it.~@happy Hi, I\'m Puff!~@shy That zip always sticks.',
  hello: {
    morning: ['happy|Morning! I’m Puff.'],
    afternoon: ['happy|Hi, I’m Puff!'],
    evening: ['happy|Evening! I’m Puff.'],
    night: ['shy|Hi, I’m Puff.~I’ll use my inside voice.'],
  },
  return: {
    morning: ['happy|Morning! Slept well?'],
    afternoon: ['joy|Ohhh, it’s you again!'],
    evening: ['love|There you are. Welcome back!'],
    night: ['shy|Another night owl. Hi again.'],
  },
  theme: {
    dark: ['sleepy|Last train home.~@shy Save me a window seat?', 'happy|I glow in the dark!'],
    light: ['joy|See those clouds?~@happy Family reunion.', 'happy|Hello, sunshine!'],
  },
  resumed: {
    short: ['happy|There you are!'],
    long: ['sleepy|I wasn’t napping.~@shy Okay, a little.'],
  },
  lateAside: ['sleepy|One more page, then bed?'],
  goodbye: ['love|Night, friend. Get some rest.'],
  longReturn: ['love|It’s been a few sunsets!'],
  afterDrag: ['shy|Gentle landings today, okay?'],
  medalFound: ['happy|You know my favourite secret.'],
  samePlace: ['happy|Right where we left off.'],
};

export const SHAPE_LINES = {
  cat: ['Meow. How was that?'],
  dragon: ['Tiny dragon. Big responsibilities.'],
  bunny: ['The ears are new.'],
  whale: ['Look, I’m a rain whale!'],
  heart: ['This one’s for you.'],
};

export const PUFF_LINES = {
  pickUp: ['surprised|Oh! We’re going places.', 'joy|Air delivery!'],
  drop: ['happy|Nailed the landing.', 'shy|Nobody saw that, right?'],
  dropEdge: ['happy|A window seat!'],
  dropText: ['shy|Oops. I’ll scoot.'],
  dragFast: ['surprised|My fluff!'],
  dizzy: ['surprised|Whoa, whoa…~@shy Which way is up?'],
  boop: ['love|Boop received. ♡', 'joy|That tickles!', 'shy|You found my nose.'],
  back: ['happy|Back to my usual fluff.'],
  trick: ['curious|Double-tap me. I have a trick!'],
  guide: ['happy|Hold me for a little tour.'],
};

export function puffDayPart(hour) {
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 18) return 'afternoon';
  if (hour >= 18 && hour < 22) return 'evening';
  return 'night';
}

export function getPuffGreeting({ first, returning, dayPart, daysAway, dragged, project, revisiting, lines }) {
  if (first) return [MOMENT_LINES.introduction];
  if (project) return [revisiting ? project.again : project.hello];
  if (lines) return returning && revisiting ? MOMENT_LINES.samePlace : lines;
  if (!returning) return null;
  if (daysAway >= 3) return MOMENT_LINES.longReturn;
  if (dragged) return MOMENT_LINES.afterDrag;
  return MOMENT_LINES.return[dayPart];
}

const VISIT_KEY = 'puff:last-visit:v1';
const INTRO_KEY = 'puff:introduced:v2';
const MONTH = 30 * 86400000;

export function puffMemory(storage, now) {
  let previous = null;
  let introduced = false;
  try {
    introduced = storage?.getItem(INTRO_KEY) === 'true';
    const visit = JSON.parse(storage?.getItem(VISIT_KEY) || 'null');
    if (visit?.at > 0 && visit.at <= now && now - visit.at < MONTH && typeof visit.path === 'string') {
      previous = visit;
    }
  } catch {}

  const projects = new Set(Array.isArray(previous?.projects)
    ? previous.projects.filter(key => Object.hasOwn(PROJECT_STORIES, key)) : []);
  const memory = {
    previous,
    introduced,
    projects,
    medal: previous?.medal === true,
    dragged: previous?.dragged === true,
    finishIntroduction() {
      memory.introduced = true;
      try { storage?.setItem(INTRO_KEY, 'true'); } catch {}
    },
    save(path, at) {
      if (path.startsWith('/admin')) return;
      try {
        storage?.setItem(VISIT_KEY, JSON.stringify({
          path, at, projects: [...projects], medal: memory.medal, dragged: memory.dragged,
        }));
      } catch {}
    },
  };
  return memory;
}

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
