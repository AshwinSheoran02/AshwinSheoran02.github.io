/*
 * Content source of truth for ashwin.top.
 * Everything a visitor reads lives here; presentation lives in components and the 3D scene.
 * To add a project, append an entry to `projects` (see the Project type).
 */

export type NavTarget = "home" | "about" | "experience" | "projects" | "contact";

export interface NavItem {
  readonly label: string;
  readonly target: NavTarget;
}

export interface TimelineEntry {
  readonly period: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly detail: string;
  readonly status: "SHIPPED" | "INSTALLING";
}

export type InterestId =
  | "cricket"
  | "markets"
  | "gaming"
  | "vibe-coding"
  | "photography";

export interface Interest {
  readonly id: InterestId;
  readonly number: string;
  readonly label: string;
  readonly object: string;
  readonly body: readonly string[];
  readonly callout?: readonly string[];
  readonly note?: string;
}

export type SideQuestId =
  | "atom"
  | "game-design"
  | "sports-council"
  | "ai-healthcare"
  | "hackathons"
  | "volunteering";

export interface SideQuest {
  readonly id: SideQuestId;
  readonly title: string;
  readonly subtitle?: string;
  readonly description: string;
  readonly artifact: string;
}

export interface Strength {
  readonly id: "ambiguity" | "learning" | "persistence" | "translation";
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly meterLabel: string;
  readonly value: number;
}

export interface KnownIssue {
  readonly id: "open-tabs" | "over-polishing" | "quiet-load";
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly currentPatch: string;
  readonly severity: string;
}

export interface Fact {
  readonly label: string;
  readonly value: string;
}

export type ProjectKind = "game" | "app";

/** Built-in 3D exhibits. Projects without one get the generic display case. */
export type ExhibitStyle = "wizarding-board" | "pool-table" | "screen" | "display-case";

export interface Project {
  readonly id: string;
  readonly kind: ProjectKind;
  /** Full title shown on the exhibit label. */
  readonly title: string;
  /** Short name used in the navigation menu. */
  readonly navLabel: string;
  readonly medium: string;
  readonly url: string;
  readonly summary: string;
  readonly details: readonly string[];
  readonly exhibit: ExhibitStyle;
  /** Optional image in /public used by the generic display case. */
  readonly cover?: string;
}

export const projectKindLabels: Record<ProjectKind, string> = {
  game: "Games",
  app: "Apps",
};

export const site = {
  brand: "ASHWIN.TOP",
  name: "Ashwin Sheoran",
  title: "Ashwin Sheoran · Live from ashwin.top",
  description:
    "Ashwin Sheoran: ex-software engineer at NAB, IIIT Delhi CSAM graduate, MBA student at XLRI Delhi-NCR, game builder and cricket obsessive. Live, under the floodlights.",
} as const;

export const navigation = [
  { label: "HOME", target: "home" },
  { label: "ABOUT", target: "about" },
  { label: "EXPERIENCE", target: "experience" },
  { label: "PROJECTS", target: "projects" },
  { label: "CONTACT", target: "contact" },
] as const satisfies readonly NavItem[];

export const hero = {
  kicker: "NOW BATTING",
  name: "Ashwin Sheoran",
  roles: [
    "Ex-software engineer.",
    "Current MBA student.",
    "Cricket obsessive.",
    "Occasional overthinker.",
  ],
  medium: "Professionally curious. Chronically overcommitted.",
  metadata: [
    { label: "B.Tech CSAM", value: "IIIT Delhi" },
    { label: "Former Associate", value: "NAB" },
    { label: "Business Management", value: "XLRI Delhi-NCR" },
    { label: "Currently exploring", value: "Product × Management" },
  ],
  cta: "Start the innings",
  ticker: [
    "SYSTEM ONLINE",
    "10 TABS ACTIVE",
    "4 DEADLINES APPROACHING",
    "1 COFFEE REQUIRED",
    "0 GRAND PERSONAL MANIFESTOS",
  ],
} as const;

export const about = {
  label: "PLAYER PROFILE · THE MAIN PLOT",
  headline: [
    "I started with code.",
    "Then I got curious about everything around it.",
  ],
  body: [
    "I studied Computer Science and Applied Mathematics at IIIT Delhi, spent a summer analysing IPL-scale digital journeys at Jio, and then spent 22 months building banking and investment products at NAB.",
    "Eventually, I realised that I was as interested in why something should be built, who would use it and how it would create value as I was in writing the code itself.",
    "That curiosity brought me to XLRI Delhi.",
    "The plan now is not to abandon technology. It is to understand the product, business and people around it better.",
  ],
  prism: {
    input: "CODE",
    outputs: ["WHY BUILD IT", "WHO USES IT", "HOW IT CREATES VALUE"],
  },
  status: [
    "22 MONTHS IN PRODUCTION",
    "MANAGEMENT PATCH CURRENTLY INSTALLING",
    "LOCATION: XLRI DELHI-NCR",
    "STATUS: STILL SHIPPING",
  ],
} as const;

export const interests = {
  label: "FIELD PLACEMENT · OPEN TABS",
  headline: [
    "I do not have one passion.",
    "I have a resource-allocation problem.",
  ],
  items: [
    {
      id: "cricket",
      number: "01",
      label: "Cricket",
      object: "Leather ball and stumps",
      body: [
        "I enjoy cricket for the same reason I enjoy products and markets: the visible result is only the surface.",
        "Field placements, match-ups, momentum, risk, patience and decision-making are constantly interacting underneath the score.",
      ],
      note: "I will absolutely explain why a Test match draw can be interesting.",
    },
    {
      id: "markets",
      number: "02",
      label: "Markets",
      object: "Candlestick study in brass and glass",
      body: [
        "I enjoy understanding businesses, price behaviour and the gap between perception and value.",
        "The interesting part is not watching a number move. It is figuring out what everyone else thinks that number means.",
      ],
      note: "Equity markets. No F&O heroics.",
    },
    {
      id: "gaming",
      number: "03",
      label: "Gaming",
      object: "Dice, recently rolled",
      body: [
        "Games are systems made visible.",
        "Rules, incentives, feedback loops and difficulty curves combine to produce behaviour. That is why studying game design made me think differently about products.",
      ],
      callout: [
        "Ranked 1st in Game Design and Development",
        "Later selected as Teaching Assistant",
      ],
    },
    {
      id: "vibe-coding",
      number: "04",
      label: "Vibe coding",
      object: "Keycaps, mid-deploy",
      body: [
        "I like the point where an idea stops being a sentence and becomes something people can click.",
        "AI-assisted development has made prototyping faster, but the difficult part remains the same: deciding what deserves to be built.",
      ],
      note: "Build first. Overthink immediately after.",
    },
    {
      id: "photography",
      number: "05",
      label: "Photography",
      object: "Lens, still learning",
      body: [
        "I joined ATOM at XLRI without pretending to be an experienced photographer.",
        "That is exactly why it interested me.",
        "Technology taught me to build systems. Photography is teaching me to notice moments.",
      ],
    },
  ] satisfies readonly Interest[],
} as const;

export const statement = {
  label: "PITCH MAP · THE STATEMENT",
  beauty: {
    title: "The required beauty question",
    headline: ["No grand philosophy.", "Just good execution."],
    body: [
      "I do not spend much time trying to define beauty in abstract terms.",
      "To me, something is beautiful when it feels intentional and well put together: a clean interface, a perfectly timed cricket shot, a photograph that captures the right moment or a solution that removes unnecessary effort.",
      "I appreciate clarity, proportion and execution more than conventional perfection.",
    ],
    annotation: "Yes, this is the entire philosophy.",
  },
  product: {
    title: "Product DNA",
    headline: ["Science first.", "Function first.", "No unnecessary drama."],
    body: [
      "The product philosophy I relate to most is simple: science first, function first.",
      "I am drawn to products that feel practical, evidence-led and focused on solving a real problem consistently rather than creating unnecessary complexity around it.",
      "That approach is close to how I think about products and work: the system behind an experience can be sophisticated, but what reaches the user should feel clear, reliable and easy to understand.",
    ],
    principles: ["FUNCTION > FUSS", "CONSISTENCY > HYPE", "CLARITY > COMPLEXITY"],
  },
} as const;

export const facts = {
  label: "PLAYER INFO · ON THE BOARDS",
  headline: "Unsolicited information.",
  items: [
    { label: "From", value: "Delhi" },
    { label: "Diet", value: "Vegetarian" },
    { label: "Sport", value: "Cricket" },
    { label: "Market style", value: "Swing investing" },
    { label: "Derivatives", value: "No thanks" },
    { label: "Favourite work mode", value: "Building something real" },
    { label: "Social battery", value: "Takes a few minutes to boot" },
    { label: "Current organisation", value: "XLRI Delhi-NCR" },
    { label: "Current club", value: "ATOM" },
    { label: "Most dangerous sentence", value: "“This should only take an hour”" },
    { label: "Ideal role direction", value: "Product management" },
    { label: "Number of interests", value: "Unnecessary" },
    { label: "Number of open browser tabs", value: "Classified" },
  ] satisfies readonly Fact[],
  doNotClick: {
    label: "DO NOT CLICK",
    response: ["You clicked it.", "Curiosity confirmed."],
  },
} as const;

export const journey = {
  label: "INNINGS PROGRESSION · THE JOURNEY",
  headline: ["Four releases shipped.", "The fifth is installing."],
  entries: [
    {
      period: "2020",
      title: "Finished school",
      subtitle: "94.6% in Class XII",
      detail: "Still had no idea what a sprint retrospective was.",
      status: "SHIPPED",
    },
    {
      period: "2020–2024",
      title: "IIIT Delhi",
      subtitle: "B.Tech in Computer Science and Applied Mathematics",
      detail:
        "Learned algorithms, mathematics, game design and the art of surviving group projects.",
      status: "SHIPPED",
    },
    {
      period: "2023",
      title: "Jio",
      subtitle: "Internship",
      detail:
        "Analysed large-scale IPL performance and payment data. Discovered that even a simple recharge journey has more ways to fail than expected.",
      status: "SHIPPED",
    },
    {
      period: "2024–2026",
      title: "NAB",
      subtitle: "Associate · 22 months",
      detail:
        "Built customer-facing banking, investment and onboarding journeys. Worked across India, Australia and Vietnam.",
      status: "SHIPPED",
    },
    {
      period: "2026–NOW",
      title: "XLRI Delhi-NCR",
      subtitle: "Business Management",
      detail:
        "Learning why “technically possible” is not the same as “commercially sensible.”",
      status: "INSTALLING",
    },
  ] satisfies readonly TimelineEntry[],
} as const;

export const sideQuests = {
  label: "IN THE DUGOUT · SIDE QUESTS",
  headline: "The side quests usually explain the main character better.",
  entries: [
    {
      id: "atom",
      title: "ATOM, XLRI Delhi",
      subtitle: "Junior Executive Member",
      description: "Media, photography, social platforms and event coverage.",
      artifact: "Camera",
    },
    {
      id: "game-design",
      title: "Game Design, IIIT Delhi",
      subtitle: "Ranked 1st, then Teaching Assistant",
      description:
        "Ranked first in the course. Later conducted labs and mentored student teams as Teaching Assistant.",
      artifact: "Medal",
    },
    {
      id: "sports-council",
      title: "Sports Council, IIIT Delhi",
      description:
        "Supported cricket operations, fixtures, participating teams and fantasy-cricket competitions.",
      artifact: "Scoreboard",
    },
    {
      id: "ai-healthcare",
      title: "AI in Healthcare",
      subtitle: "Research project",
      description:
        "Worked on shock-risk prediction using ICU vital-sign data across thousands of ICU stays.",
      artifact: "Vital-sign trace",
    },
    {
      id: "hackathons",
      title: "Hackathons",
      description:
        "Built rapid prototypes across AI, web, Android, games and product challenges.",
      artifact: "Laptop",
    },
    {
      id: "volunteering",
      title: "Volunteering",
      description:
        "Completed 80 hours across education, welfare, animal support and plantation work.",
      artifact: "Seedling",
    },
  ] satisfies readonly SideQuest[],
} as const;

export const strengths = {
  label: "PLAYER RATINGS · CHARACTER BUILD",
  headline: [
    "Some skills were installed.",
    "Others were learned the hard way.",
  ],
  items: [
    {
      id: "ambiguity",
      number: "01",
      title: "Turning ambiguity into action",
      description:
        "I am comfortable taking a vaguely defined problem, identifying its moving parts and converting it into something executable.",
      meterLabel: "Ambiguity to action",
      value: 91,
    },
    {
      id: "learning",
      number: "02",
      title: "Learning through building",
      description:
        "I understand unfamiliar tools fastest when I have a real output to create.",
      meterLabel: "Learning velocity",
      value: 88,
    },
    {
      id: "persistence",
      number: "03",
      title: "Staying with difficult problems",
      description: "I do not lose interest simply because the first version fails.",
      meterLabel: "Persistence",
      value: 93,
    },
    {
      id: "translation",
      number: "04",
      title: "Connecting technical and non-technical context",
      description:
        "Working with engineers, product owners, architects, analysts, designers and business stakeholders taught me that good work often depends on translation.",
      meterLabel: "Cross-functional translation",
      value: 84,
    },
  ] satisfies readonly Strength[],
  note: ["Numbers are entirely self-reported.", "Audit pending."],
} as const;

export const knownIssues = {
  label: "THIRD UMPIRE REVIEW · KNOWN ISSUES",
  headline: ["The current version is stable.", "Not bug-free."],
  items: [
    {
      id: "open-tabs",
      number: "01",
      title: "Too many open tabs",
      description:
        "I am easily interested in new projects and can take on more work than the calendar supports.",
      currentPatch:
        "Choosing based on impact and ownership instead of treating every interesting opportunity as mandatory.",
      severity: "High during MBA",
    },
    {
      id: "over-polishing",
      number: "02",
      title: "Over-polishing",
      description:
        "I can spend disproportionate time improving the final 10% of an output.",
      currentPatch:
        "Defining the decision deadline and the required quality level before starting.",
      severity: "Recurring",
    },
    {
      id: "quiet-load",
      number: "03",
      title: "Quiet initial load",
      description:
        "In unfamiliar groups, I often observe before speaking and can enter the conversation later than I should.",
      currentPatch:
        "Contributing one useful question or observation early instead of waiting for a perfectly formed point.",
      severity: "Low after first 10 minutes",
    },
  ] satisfies readonly KnownIssue[],
  controls: [
    { label: "Acknowledge", response: "Bug acknowledged. Still reproducible." },
    { label: "Patch in progress", response: "Patch queued. ETA: optimistic." },
    { label: "Do not ask for ETA", response: "ETA removed from roadmap." },
  ],
  idle: "Awaiting user input_",
} as const;

export const projects = [
  {
    id: "harry-potter",
    kind: "game",
    title: "The Battle for the Wizarding World",
    navLabel: "Harry Potter Board Game",
    medium: "Browser board game · 2 players or vs computer",
    url: "https://ashwin.top/harry-potter/",
    summary:
      "A digital tabletop edition of the two-player Harry Potter board game I designed with my team, Group 3 (the Pandas), in the Game Design and Development course at IIIT Delhi.",
    details: [
      "Harry races to reach the wand while Voldemort hunts him. Once Harry holds the wand, he has 15 moves to catch Voldemort.",
      "The original printed board: 91 spaces and 116 paths.",
      "Movement dice, Galleons, 17 spell cards and the five-move freeze rule.",
      "Play a computer Voldemort, or two players on one device.",
    ],
    exhibit: "wizarding-board",
  },
  {
    id: "pool-game",
    kind: "game",
    title: "3D Pool Game",
    navLabel: "3D Pool Game",
    medium: "Browser game · built with three.js",
    url: "https://ashwin.top/pool-game/",
    summary:
      "A 3D 8-ball pool game that runs in the browser, with a 9 ft table, six pockets and a computer opponent that does not feel sorry for you.",
    details: [
      "Full 8-ball rules: break, open table, solids or stripes, fouls with ball in hand.",
      "Ball physics with sliding and rolling friction, cushion rebounds, follow, draw and side spin.",
      "Play the computer on Easy, Medium or Hard, or two players on one screen.",
      "Mouse, keyboard and touch controls, three camera views and five cloth colours.",
    ],
    exhibit: "pool-table",
  },
  {
    id: "ridgeline",
    kind: "game",
    title: "Ridgeline",
    navLabel: "Ridgeline FPS",
    medium: "Browser first-person shooter · built with three.js",
    url: "https://ashwin.top/ridgeline-game/",
    summary:
      "A first-person shooter set in Tirthkot, a Himalayan hill town stacked above the river ghats. Team deathmatch against bots, or online with friends.",
    details: [
      "Online play, peer to peer: share a room code, up to 8 players, bots fill the empty slots.",
      "VK-30 rifle, M12 Breacher shotgun and cookable frag grenades.",
      "Bots that use cover, flank, throw grenades and call out on the radio.",
      "Keyboard and mouse, touch controls or a gamepad.",
    ],
    exhibit: "screen",
  },
  {
    id: "total-football",
    kind: "game",
    title: "Total Football",
    navLabel: "Total Football",
    medium: "Browser football game · built with three.js",
    url: "https://ashwin.top/total-football/",
    summary:
      "Eleven-a-side football in the browser, played under a golden-hour sun. The demo match is Barcelona against Real Madrid with the 2026-27 squads.",
    details: [
      "Ball physics with drag, swerve, bounces, posts and a net that holds the ball.",
      "Team AI that finds space, makes runs, presses and covers, on three difficulty levels.",
      "Fouls, offsides, corners, free kicks, penalties, halves and goal replays.",
      "EA FC style controls on keyboard or an Xbox controller, plus a phone layout.",
    ],
    exhibit: "screen",
  },
  {
    id: "casino-game",
    kind: "game",
    title: "Card Night Trainer",
    navLabel: "Poker & Blackjack Trainer",
    medium: "Browser card game · poker and blackjack with a live coach",
    url: "https://ashwin.top/casino-game/",
    summary:
      "Practice Texas Hold'em and Blackjack with a coach at your shoulder that explains every decision.",
    details: [
      "No-limit Hold'em against five bots. The coach suggests fold, check, call or raise from pot odds and shows your win chance.",
      "Blackjack with 6 decks, dealer stands on 17 and blackjack pays 3 to 2. The coach plays basic strategy and shows your bust chance.",
      "A rules section with hand rankings, betting, pot odds and a blackjack strategy chart.",
      "Works on phone and desktop.",
    ],
    exhibit: "screen",
  },
  {
    id: "silent-orbit",
    kind: "game",
    title: "Silent Orbit",
    navLabel: "Silent Orbit Drone Game",
    medium: "Browser drone gunship game · built with three.js",
    url: "https://ashwin.top/predator-uav-drone-game/",
    summary:
      "You fly the thermal camera of a drone circling an enemy compound and take it apart one target at a time. Every sortie is a new map.",
    details: [
      "Each map is generated from a code: forest valley, desert or highlands, at a different time of day.",
      "Buildings are made of blocks with physics. Knock out a wall and the roof caves in.",
      "Cannon, missiles that follow the crosshair and guided bombs, against a convoy, tanks, AA guns and a helicopter that fire back.",
      "White-hot thermal or colour camera, three zoom levels, and keyboard, trackpad, mouse or touch controls.",
    ],
    exhibit: "screen",
  },
  {
    id: "volley-tanks",
    kind: "game",
    title: "Volley Tanks",
    navLabel: "Volley Tanks",
    medium: "Browser artillery game · PC and phone",
    url: "https://ashwin.top/tank-2d-game/",
    summary:
      "A Pocket Tanks style artillery duel where every shot digs into the ground. Blow the hill out from under the other tank and watch it fall.",
    details: [
      "Destructible ground: craters, collapsing dirt, and tanks that fall into holes or slide down steep slopes.",
      "15 weapons, from bouncers and napalm to air strikes and a nuke, plus supply drops and explosive barrels.",
      "A 12-level campaign with perks you keep, quick matches against four CPU levels, or 2 players on one device.",
      "Point and click to fire on PC, drag and let go on a phone.",
    ],
    exhibit: "screen",
  },
  {
    id: "deuce-court",
    kind: "game",
    title: "Deuce Court",
    navLabel: "Deuce Court",
    medium: "Browser tennis game · phone and PC",
    url: "https://ashwin.top/tennis-game/",
    summary:
      "A one-thumb tennis game under stadium lights. Time every shot to a closing lime ring and play a full set against the CPU.",
    details: [
      "Tap for a topspin rally ball, hold for a drive, swipe for lobs and drop shots, and aim by where you let go.",
      "Players are animated skeletons with real forehands, two-handed backhands, serves and footwork.",
      "Three CPU opponents, fast or full sets, with deuce, advantage and tiebreaks.",
      "Ball spin and trails, a crowd that reacts, line calls, net cords and slow motion on winners.",
    ],
    exhibit: "screen",
  },
  {
    id: "matchnight",
    kind: "game",
    title: "Matchnight",
    navLabel: "Matchnight",
    medium: "Browser football game · phone and PC",
    url: "https://ashwin.top/football-game/",
    summary:
      "Eleven-a-side football under the lights: FC Barcelona against Real Madrid with this season's squads, EA FC style controls and a CPU on four difficulty levels.",
    details: [
      "Touch-based dribbling that never loses the ball on a turn or a stop; only a tackle, a shoulder or a heavy touch can take it.",
      "Power-bar passes, through balls, crosses, finesse shots, chips and timed finishing.",
      "Team AI that holds its shape, makes runs into the box, presses and covers.",
      "Keyboard, Xbox controller or a phone layout, plus corners, free kicks with a wall, penalties, offside and goal replays.",
    ],
    exhibit: "screen",
  },
] as const satisfies readonly Project[];

export const projectsSection = {
  label: "NOW SHOWING · THINGS I BUILT",
  headline: ["Things I built", "that you can actually play."],
  intro:
    "Each one is a working game, set up on the outfield. Press play and it opens on its own page.",
  playLabel: "PLAY GAME",
  openLabel: "OPEN APP",
} as const;

export const contact = {
  linkedInHref: "https://www.linkedin.com/in/ashwin-sheoran/",
  cvHref: "/Ashwin-Sheoran-CV.pdf",
} as const;

export const closing = {
  label: "POST-MATCH PRESENTATION",
  statement: ["No grand conclusion.", "The next tab is already loading."],
  identity: ["Ashwin Sheoran", "XLRI Delhi-NCR", "Business Management 2026–28"],
  actions: {
    cv: "View traditional CV",
    linkedIn: "LinkedIn",
  },
  systemLine: ["End of page.", "Not end of file."],
} as const;

export const interactions = {
  keyboardEasterEgg: {
    sequence: "CRICKET",
    accessibleLabel: "Cricket scorecard easter egg",
  },
} as const;

export const profile = {
  site,
  navigation,
  hero,
  about,
  interests,
  statement,
  facts,
  journey,
  sideQuests,
  strengths,
  knownIssues,
  projects,
  projectsSection,
  contact,
  closing,
  interactions,
} as const;

export type Profile = typeof profile;
