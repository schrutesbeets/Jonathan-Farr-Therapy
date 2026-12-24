import { assetUrl } from '../../../lib/assetUrl';

export interface V6MediaItem {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  objectPosition?: string;
}

export const PRACTICE_CONFIG = {
  name: 'Jonathan Farr Therapy',
  clinician: 'Jonathan Farr, LMHC',
  credentials: 'M.Ed., M.S., LMHC',
  licenseNumber: '10134',
  licenseState: 'Massachusetts',
  licenseStates: 'Massachusetts, Colorado & Florida',
  licenseStatesShort: 'MA, CO & FL',
  comingSoonState: 'New Hampshire (coming soon)',
  licenseSummary: 'Licensed in MA (#10134), CO & FL · NH Coming Soon',
  licenseVerifyUrl: 'https://checkahealthlicense.mass.gov/search',
  phone: '(617) 329-1075',
  phoneHref: 'tel:+16173291075',
  email: 'jonathan@jonathanfarrtherapy.com',
  bookingUrl:
    import.meta.env.VITE_PRACTICE_BOOKING_URL ||
    'https://jfarrlmhc.clientsecure.me',
  introCallUrl: 'https://therapyfinder.com/therapist/jonathan-farr-lmhc-acton-ma',
  contactWidgetUrl: 'https://jfarrlmhc.clientsecure.me/contact-widget',
  mentayaWidgetUrl:
    import.meta.env.VITE_MENTAYA_WIDGET_URL ||
    'https://app.mentaya.com/public/practices/NI6MdMhZDYEOybs8mKuk/eligibility/widget',
  sessionFee: 200,
  sessionMinutes: 55,
  consultationMinutes: 15,
  availability: 'Immediate openings · Monday – Thursday',
  format: '100% Telehealth Only · MA, CO & FL (NH Coming Soon)',
};

export const V6_MEDIA = {
  jonathanHero: {
    id: 'jonathan-v6-hero',
    title: 'Jonathan Farr, LMHC',
    src: assetUrl('media/jonathan-v5-hero.jpg'),
    alt: 'Jonathan Farr, LMHC, seated in a blue sweater and tie',
    width: 1128,
    height: 1188,
    caption: 'Jonathan Farr, M.Ed., M.S., LMHC · 100% Telehealth (MA, CO & FL)',
    objectPosition: '50% 25%',
  },
  jonathanGlasses: {
    id: 'jonathan-glasses',
    title: 'Jonathan Farr · April 2026',
    src: assetUrl('media/jonathan-glasses.jpg'),
    alt: 'Jonathan Farr portrait wearing clear-frame glasses and patterned shirt',
    width: 1064,
    height: 1600,
    caption: 'April 2026',
    objectPosition: '50% 18%',
  },
  jonathan1997: {
    id: 'jonathan-1997',
    title: '1997 Film Production Era',
    src: assetUrl('media/jonathan-1997.jpg'),
    alt: 'Jonathan Farr in 1997 filming with a camera in a college dorm room',
    width: 1600,
    height: 1199,
    caption: 'Me in 1997, trying to find my “vision”',
    objectPosition: '50% 25%',
  },
  jonathanSeated: {
    id: 'jonathan-seated',
    title: 'Jonathan Farr Seated',
    src: assetUrl('media/jonathan-seated.jpg'),
    alt: 'Jonathan Farr seated casually in a chair wearing a plaid shirt and boots',
    width: 1066,
    height: 1600,
    objectPosition: '50% 18%',
  },
  autocrossCar: {
    id: 'autocross-car',
    title: 'Car #99 Near the Limit',
    src: assetUrl('media/autocross-car.jpg'),
    alt: 'Jonathan Farr driving silver autocross convertible #99 near the grip limit on tarmac',
    width: 1600,
    height: 1067,
    caption: 'Me, finding the limit',
    credit: 'Photo: Paul Buckley, IG @thepaulbuckley',
    objectPosition: '50% 50%',
  },
  autocrossTrack: {
    id: 'autocross-track',
    title: 'Moore Army Air Field Course',
    src: assetUrl('media/autocross-track.jpg'),
    alt: 'Aerial view of Moore Army Air Field autocross course in Ayer, Massachusetts with green driving line',
    width: 1600,
    height: 1297,
    caption:
      'The decommissioned Moore Army Air Field in Ayer, Mass. The green line is the course a driver might take around traffic cones laid out for an autocross track.',
    objectPosition: '50% 50%',
  },
  discoveryFlight: {
    id: 'discovery-flight',
    title: 'Discovery Flight · Minuteman Airport (6B6)',
    src: assetUrl('media/discovery-flight.jpg'),
    alt: 'Jonathan Farr inside a small aircraft cockpit wearing a David Clark headset',
    width: 1600,
    height: 1200,
    caption: 'Me on a discovery flight from Minuteman Airport (6B6)',
    objectPosition: '50% 20%',
  },
  saab340: {
    id: 'saab-340',
    title: 'Saab 340 Turboprop',
    src: assetUrl('media/saab-340.jpg'),
    alt: 'Red and silver Saab 340 turboprop aircraft on tarmac with ramp marshaller',
    width: 1600,
    height: 1200,
    caption: 'Yes, that’s a Saab 340. I flew on it. It was loud.',
    objectPosition: '50% 50%',
  },
  runway28: {
    id: 'runway-28',
    title: 'Runway 28 Approach',
    src: assetUrl('media/runway-28.jpg'),
    alt: 'View looking down Runway 28 centerline under open sky',
    width: 1600,
    height: 1044,
    objectPosition: '50% 50%',
  },
  pianoSheetMusic: {
    id: 'piano-sheet-music',
    title: 'Open Piano Score',
    src: assetUrl('media/piano-sheet-music.jpg'),
    alt: 'Open classical piano sheet music resting on an upright piano',
    width: 1600,
    height: 1067,
    objectPosition: '50% 50%',
  },
  studioMic: {
    id: 'studio-mic',
    title: 'Studio Condenser Mic',
    src: assetUrl('media/studio-mic.jpg'),
    alt: 'Vintage condenser studio microphone under warm amber lighting',
    width: 1600,
    height: 1067,
    objectPosition: '50% 50%',
  },
  phdBooks: {
    id: 'phd-books',
    title: 'Academic Rigor & Overload',
    src: assetUrl('media/phd-books.jpg'),
    alt: 'Person holding a tall stack of encyclopedia volumes',
    width: 1174,
    height: 1600,
    objectPosition: '50% 28%',
  },
  careerBurnout: {
    id: 'career-burnout',
    title: 'Workload & Executive Pressure',
    src: assetUrl('media/phd-books.jpg'),
    alt: 'Professional carrying an overwhelming stack of heavy volumes obscuring their face',
    width: 1174,
    height: 1600,
    objectPosition: '50% 28%',
  },
  redSeatFenway: {
    id: 'red-seat-fenway',
    title: 'Fenway Park Red Seat',
    src: assetUrl('media/red-seat-fenway.jpg'),
    alt: 'Single red stadium seat standing out among rows of green seats',
    width: 1600,
    height: 1063,
    caption: 'Standing apart from an inherited script.',
    objectPosition: '50% 50%',
  },
  obanSunset: {
    id: 'oban-sunset',
    title: 'Oban Bay at Dusk',
    src: assetUrl('media/oban-sunset.jpg'),
    alt: 'Warm coastal sunset over Oban bay with calm water and silhouettes',
    width: 1600,
    height: 1199,
    caption: 'Above: Oban, Scotland at sunset in August of 2019',
    objectPosition: '50% 50%',
  },
} satisfies Record<string, V6MediaItem>;

export interface SpecialtyNavItem {
  id: 'aviation' | 'imposter-syndrome' | 'performers-creatives' | 'narcissistic-parents';
  to: string;
  label: string;
  shortLabel: string;
  subtitle: string;
}

/** 4-Specialty + Micro-Niche Architecture (docs/architecture.md §7.1) */
export const SPECIALTY_NAV_ITEMS: SpecialtyNavItem[] = [
  {
    id: 'aviation',
    to: '/v6/aviation-professionals',
    label: 'Aviation Professionals',
    shortLabel: 'Aviation',
    subtitle: 'Pilots, ATCS & flight attendants · FAA-informed care',
  },
  {
    id: 'imposter-syndrome',
    to: '/v6/imposter-syndrome-therapy',
    label: 'Imposter Syndrome & High-Achievers',
    shortLabel: 'Imposter Syndrome',
    subtitle: 'Managers, leaders, executives & PhD candidates',
  },
  {
    id: 'performers-creatives',
    to: '/v6/performers-and-creatives',
    label: 'Performers & Creatives',
    shortLabel: 'Performers & Creatives',
    subtitle: 'Musicians, actors, presenters & artists',
  },
  {
    id: 'narcissistic-parents',
    to: '/v6/adult-children-of-narcissistic-parents',
    label: 'Adult Children of Narcissistic Parents',
    shortLabel: 'Narcissistic Family Cycles',
    subtitle: 'Boundaries, autonomy & ending people-pleasing',
  },
];

export interface ClinicalBeliefItem {
  id: string;
  belief: string;
  whyItMatters: string;
}

/** Clinical Fingerprint vs. Niche (docs/tone-of-voice.md §3) */
export const CLINICAL_FINGERPRINT = {
  niche:
    'High-achieving adults in Massachusetts, Colorado, and Florida struggling with imposter syndrome—especially aviation professionals, performers, leaders, PhD candidates, and adult children of narcissistic parents.',
  fingerprint:
    'Active, plainspoken, values-driven therapy that trades blank nodding for vivid metaphor, warmth, and dry humor—backed by real aviation/FAA fluency.',
  noticeMostMiss:
    'High-achievers rarely suffer from a lack of effort. They’re exhausted because their daily behaviors—working late, perfecting every note, doing an aging narcissistic parent’s laundry for the 10,000th time—are chained to external metrics instead of chosen values.',
  contrarianBeliefs: [
    {
      id: 'noise',
      belief: 'The noise of imposter syndrome probably won’t hit zero.',
      whyItMatters:
        'I won’t promise to vanish self-doubt forever. The real work is turning up the signal of belief in your own abilities until the noise stops calling the shots.',
    },
    {
      id: 'limits',
      belief: 'Limits don’t slow you down—they actually make you faster.',
      whyItMatters:
        'Just like autocross tires chirping right before they lose grip, knowing where your edge is keeps you from spinning out or crashing.',
    },
    {
      id: 'mistakes',
      belief: 'Mistakes aren’t failures to scrub away. They’re material to integrate.',
      whyItMatters:
        'Even Phil Collins hit a wrong note at Live Aid, grimaced, smiled, and kept playing. Using mistakes beats pretending they never happen.',
    },
    {
      id: 'diagnosis',
      belief: 'A diagnosis can be harmful when the criteria aren’t met.',
      whyItMatters:
        'Especially for pilots and controllers. We decide together whether a label genuinely validates your experience and helps—never because a template demanded one.',
    },
    {
      id: 'ending',
      belief: 'Finishing therapy is a win worth celebrating.',
      whyItMatters:
        'You’re always the judge of how much therapy you need. If we agree you no longer need it, that’s usually a great thing.',
    },
  ] satisfies ClinicalBeliefItem[],
};

export interface TippingPointItem {
  id: string;
  category: string;
  quote: string;
  context: string;
  media: V6MediaItem;
  ctaTo: string;
  ctaLabel: string;
}

/** Ordered intentionally as 2x2 quadrants with Aviation top-left; every card links to its dedicated specialty route */
export const TIPPING_POINTS: TippingPointItem[] = [
  {
    id: 'aviation',
    category: 'AVIATION PROFESSIONALS',
    quote:
      'Your spouse finally says something has been “off” for months—and you know you can’t carry it alone, even if admitting it feels like risking your medical.',
    context: 'Updated May 2026 FAA guidance means counseling is far more compatible with flying than you were told.',
    media: V6_MEDIA.saab340,
    ctaTo: '/v6/aviation-professionals',
    ctaLabel: 'Aviation Mental Health Briefing',
  },
  {
    id: 'career',
    category: 'HIGH-ACHIEVERS, LEADERS & PHDS',
    quote:
      '“I can’t quit my job because I don’t have another one, but I can’t keep working in this job because I just can’t take it anymore.”',
    context: 'The exact moment the “a-ha” collides head-on with the “oh, fuck.”',
    media: V6_MEDIA.careerBurnout,
    ctaTo: '/v6/imposter-syndrome-therapy',
    ctaLabel: 'Imposter Syndrome Therapy',
  },
  {
    id: 'family',
    category: 'ADULT CHILDREN OF NARCISSISTIC PARENTS',
    quote:
      'Doing your aging, narcissistic dad’s laundry for the 10,000th time—finally realizing he’ll show zero gratitude, or that you married a version of him.',
    context: 'Stopping cycles of people-pleasing and rewriting the story from within.',
    media: V6_MEDIA.redSeatFenway,
    ctaTo: '/v6/adult-children-of-narcissistic-parents',
    ctaLabel: 'Boundaries & Family Cycles',
  },
  {
    id: 'performers',
    category: 'PERFORMERS, MUSICIANS & CREATIVES',
    quote:
      'A fellow musician asks, “Why did you stop gigging with us?”—and you can’t put into words why teaching felt safer than stepping back on stage.',
    context: 'Untangling perfectionism and blank-mind stage freeze from your actual craft.',
    media: V6_MEDIA.pianoSheetMusic,
    ctaTo: '/v6/performers-and-creatives',
    ctaLabel: 'Performers & Creatives',
  },
];

export interface AutocrossZone {
  id: 'under-driven' | 'chirp-zone' | 'redlining' | 'spinout';
  min: number;
  max: number;
  detent: number;
  color: string;
  badge: string;
  headline: string;
  tireState: string;
  reflection: string;
}

/** Semicircle progression: Gray (0-45) -> Green (46-75) -> Yellow (76-90) -> Red (91-100) */
export const AUTOCROSS_ZONES: AutocrossZone[] = [
  {
    id: 'under-driven',
    min: 0,
    max: 45,
    detent: 30,
    color: '#94a3b8',
    badge: 'UNDER-DRIVEN // AVOIDANCE',
    headline: 'Coasting well below the limit so you never risk looking foolish.',
    tireState: 'SILENT TIRES · LOW TRACTION USE',
    reflection:
      'Staying off stage, postponing the draft, or saying no to visibility protects your ego for an hour—and leaves you stuck, bored, and quietly mad at yourself.',
  },
  {
    id: 'chirp-zone',
    min: 46,
    max: 75,
    detent: 68,
    color: '#34d399',
    badge: 'CHIRP ZONE // OPTIMAL GRIP',
    headline: 'Living near the limit—using the feedback instead of fighting it.',
    tireState: 'AUDIBLE CHIRP · MAXIMUM SUSTAINABLE SPEED',
    reflection:
      'Just before tires lose grip, they chirp to warn you. Listening to that signal lets you set boundaries from within—getting around the track faster without crashing.',
  },
  {
    id: 'redlining',
    min: 76,
    max: 90,
    detent: 84,
    color: '#facc15',
    badge: 'REDLINING // PERFECTIONIST OVERDRIVE',
    headline: 'Running on adrenaline, harsh self-talk, and fear of being found out.',
    tireState: 'TIRES HOWLING · MICRO-SLIPS IN EVERY CORNER',
    reflection:
      'You say yes to everyone, re-read every email four times at midnight, and tell yourself “pressure makes diamonds.” Spoiler: pressure cracks diamonds, too.',
  },
  {
    id: 'spinout',
    min: 91,
    max: 100,
    detent: 97,
    color: '#ef4444',
    badge: 'SPINOUT // BURNOUT CRASH',
    headline: 'Complete loss of grip—and maybe the wake-up call that brought you here.',
    tireState: 'TRACTION LOST · OFF THE RACING LINE',
    reflection:
      'Even a spinout gives us honest data. We drop the myth that you don’t have limits, look at what pushed you off-line, and build steady, sustainable speed back.',
  },
];

export const PRACTICE_CLARITY_METRICS = [
  {
    id: 'experience',
    value: '12+ yrs',
    label: 'Counseling Experience · LMHC #10134',
    detail:
      'Massachusetts LMHC (#10134), plus Colorado & Florida licensure (New Hampshire coming soon)—verifiable directly on Mass.gov.',
  },
  {
    id: 'private-pay',
    value: '$200 / 55m',
    label: 'Clear Private-Pay Rate + OON Help',
    detail:
      'No insurance company dictating your care. Monthly superbills (like an invoice) included, plus Mentaya checks your out-of-network benefits in 60 seconds.',
  },
  {
    id: 'telehealth',
    value: 'Mon–Thu',
    label: 'Immediate 100% Telehealth Openings',
    detail:
      'In-network openings can feel as rare as hen’s teeth. Secure video sessions across MA, CO, and FL—no six-month waitlist, no waiting room.',
  },
  {
    id: 'human-voice',
    value: '0% AI',
    label: 'Human Voice, Never Recorded',
    detail:
      'No AI note-takers, no automated session recordings, and every word in your chart—and on this site—written by a real human.',
  },
];

export const IN_THE_ROOM_PILLARS = [
  {
    index: '01',
    label: 'VALUES OVER METRICS',
    title: 'Clarity on what the hell you actually want out of life.',
    description:
      'Why do we really do what we do? To get the presentation done? Impress the boss? Climb the ladder? Connecting your behaviors to your chosen values—community, relationships, self-confidence—is far more sustainable than chasing an ideal salary, accounts landed, or points on the board.',
  },
  {
    index: '02',
    label: 'ACTIVE, COLORFUL REFLECTION',
    title: 'Not just passive nodding—real human reflection.',
    description:
      'I reflect your story back in my own words, metaphors, and illustrations—sometimes whimsical, often funny, maybe even silly. Life isn’t so scary or bleak when someone reads it back to you in a way you never thought about, always aimed at figuring out who you are and what you believe.',
  },
];

export const THERAPY_MODALITIES = [
  {
    code: 'ACT',
    name: 'Acceptance & Commitment Therapy',
    summary:
      'In plain English: getting clear on your chosen values and moving toward them—instead of burning all your energy just trying to avoid discomfort.',
  },
  {
    code: 'CBT',
    name: 'Cognitive Behavioral Therapy',
    summary:
      'Spotting patterns therapist types call cognitive distortions (like emotional reasoning—assuming it went horribly just because it felt awful) and testing them against reality.',
  },
  {
    code: 'IFS',
    name: 'Internal Family Systems',
    summary:
      'Getting curious about the protective parts of you—the harsh inner critic, the overworker, the people-pleaser—without shaming them.',
  },
  {
    code: 'PC',
    name: 'Person-Centered Candor',
    summary:
      'Warmth and unconditional regard paired with straight talk—no sterile clinical scripts, no nodding in silence for 55 minutes.',
  },
];

export const BOUNDARY_QUESTIONS = [
  {
    index: '01',
    question: 'What would I be able to accomplish?',
    reflection:
      'Not just more grind—the creative work, career pivot, or rest you’ve put off because all your bandwidth goes to managing everyone else’s expectations.',
  },
  {
    index: '02',
    question: 'What would it be like if I wrote the story of my own life?',
    reflection:
      'Changing the status quo—not from the outside, but from within—by questioning the rules, conclusions, and hidden agendas you didn’t even know you were carrying.',
  },
  {
    index: '03',
    question: 'Who could I connect with more fully, more deeply?',
    reflection:
      'When you stop performing perfection to stay safe, real closeness with a partner, friend, or peer finally has room to breathe.',
  },
];

export interface ClientPopulationItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  ctaTo: string;
  media: V6MediaItem;
}

export const CLIENT_POPULATIONS: ClientPopulationItem[] = [
  {
    id: 'aviation',
    tabLabel: '01 · Aviation',
    title: 'Aviation Professionals',
    subtitle: 'Pilots · Air Traffic Controllers · Flight Attendants',
    summary:
      'Flying is part of who you are—and it’s your livelihood. You need an aviation-informed therapist who understands crossing time zones, time away from family, and FAA paperwork without you spending half the session explaining it.',
    bullets: [
      'Hell no to surprise reporting—never contact the FAA or your AME without signed permission',
      'Collaborative line-by-line review of every word if records are ever requested',
      'Grounded in May 2026 FAA guidance and Senate Bill S.3258 transparency updates',
    ],
    ctaLabel: 'Explore Aviation Briefing',
    ctaTo: '/v6/aviation-professionals',
    media: V6_MEDIA.saab340,
  },
  {
    id: 'leaders',
    tabLabel: '02 · Leaders & PhDs',
    title: 'High-Achievers, Leaders & PhDs',
    subtitle: 'Managers · Executives · Graduate Students & Researchers',
    summary:
      'You’re actually good at what you do—product launches, dissertations, big rooms—yet feel like a failure waiting to be exposed. Ten years in university housing taught me firsthand how advisor dynamics and perfectionism grind smart people down.',
    bullets: [
      'Connect daily grind back to chosen values so burnout stops calling the shots',
      'Break multi-week paralysis around drafts, advisor emails, or high-stakes decisions',
      'Practical ACT and cognitive reframing—zero hustle-culture slogans',
    ],
    ctaLabel: 'Imposter Syndrome Therapy',
    ctaTo: '/v6/imposter-syndrome-therapy',
    media: V6_MEDIA.phdBooks,
  },
  {
    id: 'performers',
    tabLabel: '03 · Performers',
    title: 'Musicians, Actors & Creatives',
    subtitle: 'Stage · Studio · Broadcast · Design & Writing',
    summary:
      'When your craft is your identity, a wrong note or blank-mind freeze can feel like a verdict on your entire worth. We untangle performance anxiety and perfectionism so you can enjoy the work again.',
    bullets: [
      'Integrate mistakes into your playing instead of treating them as the enemy',
      'Shift from the automatic first thought (“I blew it”) to a grounded second thought',
      'Reconnect with why you started making things in the first place',
    ],
    ctaLabel: 'Performers & Creatives Page',
    ctaTo: '/v6/performers-and-creatives',
    media: V6_MEDIA.pianoSheetMusic,
  },
  {
    id: 'adult-children',
    tabLabel: '04 · Family Cycles',
    title: 'Adult Children of Narcissistic Parents',
    subtitle: 'Boundaries · Autonomy · Ending People-Pleasing',
    summary:
      'If you were taught you had no limits—or that love meant earning someone’s approval—saying no can feel terrifying. Together, we change the status quo from within so your life actually belongs to you.',
    bullets: [
      'Spot when you’re chasing gratitude from someone who will never give it',
      'Stop repeating familiar narcissistic dynamics in marriage or at work',
      'Use the Gold / Silver / Bronze lens for hard conversations without losing your mind',
    ],
    ctaLabel: 'Boundaries & Family Cycles Page',
    ctaTo: '/v6/adult-children-of-narcissistic-parents',
    media: V6_MEDIA.redSeatFenway,
  },
];

export interface EducationCredentialItem {
  id: string;
  year: string;
  stageLabel: string;
  credential: string;
  institution: string;
  signalBeat: string;
}

export const EDUCATION_CREDENTIALS: EducationCredentialItem[] = [
  {
    id: 'licensure',
    year: '2017–2026',
    stageLabel: '04 // MULTI-STATE CLINICAL LICENSURE',
    credential: 'Mass. LMHC (#10134), Colorado & Florida',
    institution: '100% Telehealth Only · New Hampshire Coming Soon',
    signalBeat:
      'Over 12 years of professional counseling experience—drawing from Acceptance and Commitment Therapy (ACT), CBT, IFS, and Person-Centered candor in a boutique private-pay practice.',
  },
  {
    id: 'northeastern',
    year: '2014',
    stageLabel: '03 // THE PIVOT TO COUNSELING',
    credential: 'M.S., Counseling Psychology',
    institution: 'Northeastern University',
    signalBeat:
      'A couple years after a student bypassed the counseling center just to talk with me in the cafeteria, I enrolled in counseling psychology—following that signal of belief.',
  },
  {
    id: 'umass',
    year: '2003',
    stageLabel: '02 // COMMUNITY & MENTORSHIP',
    credential: 'M.Ed., Higher Education Administration',
    institution: 'University of Massachusetts Amherst',
    signalBeat:
      'Ten years in university housing taught me how to build community, sit with college and PhD students one-on-one, and hear what’s actually under the pressure.',
  },
  {
    id: 'bu-film',
    year: '2001',
    stageLabel: '01 // THE IMPOSTER ORIGIN',
    credential: 'B.S., Film Production',
    institution: 'Boston University',
    signalBeat:
      'Directors had “vision.” The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with a two-way radio… and no health insurance.',
  },
];

export interface FitCriterionItem {
  id: string;
  text: string;
}

export const FIT_CRITERIA: {
  bestWith: FitCriterionItem[];
  notForYouIf: FitCriterionItem[];
} = {
  bestWith: [
    { id: 'humor', text: 'Have a quirky sense of humor (or like people that do)' },
    {
      id: 'metaphors',
      text: 'Enjoy metaphors and parallels to illustrate ideas and concepts',
    },
    { id: 'dad-jokes', text: 'Don’t mind the odd dad joke' },
    {
      id: 'flexible-change',
      text: 'Are serious about change, but flexible about how to get there',
    },
  ],
  notForYouIf: [
    {
      id: 'acute-symptoms',
      text: 'You’re dealing with severe symptoms, including but not limited to: psychosis (hallucinations or delusions), mania, grandiosity, or you have a personality disorder',
    },
    {
      id: 'entitlement',
      text: 'You think the world owes you something',
    },
    {
      id: 'unwilling-candor',
      text: 'You’re not willing to look seriously at your choices, beliefs, and patterns, and decide what you want to change',
    },
    { id: 'swearing', text: 'You don’t like swearing' },
  ],
};

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

/** Question-driven headings with direct 1–2 sentence answers first (docs/tone-of-voice.md §7) */
export const FAQS: FaqEntry[] = [
  {
    id: 'licensure',
    question: 'Where do you offer therapy, and do you see clients in person?',
    answer:
      'I offer 100% online telehealth therapy to adults (age 18 through retirement) in Massachusetts (LMHC #10134), Colorado, and Florida—with New Hampshire coming soon. I shifted to fully virtual care during the pandemic and don’t hold in-person office hours.',
  },
  {
    id: 'how-much',
    question: 'How much does therapy cost, and do you take insurance?',
    answer:
      'Individual 55-minute telehealth sessions are $200, and I choose not to contract directly with insurance companies—because the only people in the room (virtual though it may be) should be you and your therapist. I provide a monthly superbill (it’s like an invoice) you can submit to your carrier for free, or check your out-of-network benefits in 60 seconds with Mentaya and have them file claims for 5%.',
  },
  {
    id: 'value',
    question: 'Will I really get something concrete for my $200 per session?',
    answer:
      'Yes—we don’t spend 55 minutes with me nodding silently while you vent in circles. We connect your daily behaviors back to your chosen values, challenge the beliefs keeping imposter syndrome running, and build boundaries you can actually feel working. That’s also why we start with a free 15-minute intro call before you pay a dime.',
  },
  {
    id: 'methods',
    question: 'What kind of therapy do you actually use?',
    answer:
      'I draw most heavily from Acceptance and Commitment Therapy (ACT), alongside Cognitive Behavioral Therapy (CBT), Internal Family Systems (IFS), and a direct Person-Centered approach. In plain English: we spot the thinking traps running your inner voice, figure out what you actually value, and build workable habits around it—using plenty of metaphors and humor along the way.',
  },
  {
    id: 'faa-report',
    question: 'Will going to therapy ground me as a pilot or trigger an FAA report?',
    answer:
      'Hell no—I never notify the FAA or your AME about our sessions without your explicit signed release and our collaborative review. Pilots are not obliged to report counseling until their next medical exam, and updated May 2026 FAA guidance explicitly frames mental health counseling as compatible with unrestricted medical certification.',
  },
  {
    id: 'duration',
    question: 'How long does therapy take, and are you taking new clients?',
    answer:
      'Yes—I have immediate weekday openings Monday through Thursday, and length depends on what you want. Some clients only need a handful of sessions for a specific crunch; others stay for years because they want to. Ultimately, you’re the judge, and when we agree you no longer need therapy, that’s usually a cause for celebration.',
  },
  {
    id: 'no-ai',
    question: 'Do you use AI in your sessions—or to write this website?',
    answer:
      'No—I do not use AI to record sessions or write clinical documentation, and every word you’re reading sounds like me because it’s grounded in my own voice. I use tech tools to help with layout, SEO, and readability behind the scenes, never to replace the human in the room.',
  },
];

export const AVIATION_LINKS = {
  faaTherapyFaq:
    'https://www.faa.gov/ame_guide/media/Therapy_Psychotherapy_And_Counseling_FAQs_For_Pilots_And_ATCS.pdf',
  faaOrder3930:
    'https://www.faa.gov/documentLibrary/media/Order/Order_3930.3C_withCHG1.pdf',
  federalAirSurgeonVideo: 'https://youtu.be/2DC0gyAOHSQ',
  pmhcGuide:
    'https://assets.nationbuilder.com/pmhc/pages/162/attachments/original/1764446151/Considerations_for_Mental_Health_Providers_working_with_Pilots__Air_Traffic_Controllers__and_Aviation_Trainees_%28October__2025%29.pdf?1764446151',
  faaAntidepressants:
    'https://www.faa.gov/ame_guide/media/Antidepressant_Medications.pdf',
  faaMentalFitness: 'https://www.faa.gov/pilot-mental-fitness',
  faaPsychotherapists:
    'https://www.faa.gov/ame_guide/media/Info_for_Psychotherapists_Treating_Pilots_ATCS.pdf',
  faaCommonConditions:
    'https://www.faa.gov/ame_guide/most-common-medical-conditions',
  senateBill3258:
    'https://www.congress.gov/bill/119th-congress/senate-bill/3258?hl=Aviation+Medication+Transparency&s=3&r=1',
};

export const AVIATION_PROTOCOL_STEPS = [
  {
    id: 'first-contact',
    stepNumber: '01',
    shortLabel: '01 · FIRST CONTACT',
    title: 'Free 15-Minute Briefing Before Anything Goes on Record',
    statusBadge: 'CONFIDENTIAL INTAKE',
    summary:
      'We start with a candid 15-minute phone or video call to talk through what you’re carrying, your medical schedule, and whether my aviation-informed telehealth approach clicks for you.',
    details: [
      '100% telehealth only across MA (#10134), CO & FL (NH coming soon)',
      'No diagnostic codes generated during your free consultation',
      'Private-pay ($200/session) keeps insurance clearinghouses out of your chart unless you choose to file a superbill',
    ],
    media: V6_MEDIA.runway28,
  },
  {
    id: 'ongoing-sessions',
    stepNumber: '02',
    shortLabel: '02 · ONGOING SESSIONS',
    title: 'Clear Rules Around Reporting & Diagnosis',
    statusBadge: 'ZERO SURPRISE REPORTS',
    summary:
      'I never notify the FAA or your AME behind your back. Pilots aren’t obliged to report routine counseling until their next medical exam, and we decide together whether a diagnosis even applies.',
    details: [
      'No AI recording or third-party transcription in session',
      'Separate normal career/family stress from diagnosable criteria before putting anything in writing',
      'Work with someone who gets time zones, layovers, and flight-deck culture—so you don’t waste sessions translating',
    ],
    media: V6_MEDIA.saab340,
  },
  {
    id: 'records-requested',
    stepNumber: '03',
    shortLabel: '03 · IF RECORDS REQUESTED',
    title: 'Line-by-Line Collaborative Review Before Release',
    statusBadge: 'SIGNED RELEASE REQUIRED',
    summary:
      'If the FAA ever asks for counseling records, I share nothing without your signed release—and you and I read every word together first.',
    details: [
      'Transparent side-by-side review before anything leaves my desk',
      'I send exactly what the FAA asks for—no less, no more',
      'Aligned with May 2026 FAA counseling guidance and Federal Air Surgeon transparency benchmarks',
    ],
    media: V6_MEDIA.discoveryFlight,
  },
];

export const AVIATION_RESOURCES = [
  {
    label: 'FAA Therapy & Counseling FAQs for Pilots & ATCS',
    href: AVIATION_LINKS.faaTherapyFaq,
  },
  {
    label: 'FAA Information for Psychotherapists Treating Pilots & ATCS (yes, I’ve already read it!)',
    href: AVIATION_LINKS.faaPsychotherapists,
  },
  {
    label: 'FAA Pilot Mental Fitness Hub',
    href: AVIATION_LINKS.faaMentalFitness,
  },
  {
    label: 'Most Common Reported Medical Conditions (FAA)',
    href: AVIATION_LINKS.faaCommonConditions,
  },
  {
    label: 'Pilot Mental Health Campaign (PMHC) Provider Guide',
    href: AVIATION_LINKS.pmhcGuide,
  },
  {
    label: 'Federal Air Surgeon Dr. Susan Northrup on Pilot Mental Health',
    href: AVIATION_LINKS.federalAirSurgeonVideo,
  },
  {
    label: 'Senate Bill S.3258 — Aviation Medication Transparency Act',
    href: AVIATION_LINKS.senateBill3258,
  },
];

export const AVIATION_FAQS: FaqEntry[] = [
  {
    id: 'report-immediately',
    question: 'Do I have to report to the FAA immediately if I enter counseling?',
    answer:
      'Pilots: Nope. The FAA clearly states you’re not obliged to report counseling until your next medical exam. ATCS: It’s a little murkier here—FAA Order 3930.3C, Chapter 1, section 9.e.1-5 requires notifying the Flight Surgeon between evaluations for counseling related to substance conditions or mental conditions such as anxiety or depression. We walk through your specific role honestly on day one.',
  },
  {
    id: 'therapist-notify',
    question: 'If I start counseling, does the therapist have to report it to the FAA?',
    answer:
      'Hell no! It is your responsibility, as the aviation professional, to report things like counseling on your 8500 medical application. I will never notify the FAA or your AME without a signed release from you and a collaborative line-by-line review of every word to be shared—no less, no more.',
  },
  {
    id: 'diagnosis-needed',
    question: 'Do I need a diagnosis to get counseling?',
    answer:
      'No. Whether you need a diagnosis depends on symptom severity and whether you want to claim out-of-network insurance reimbursement. A diagnosis helps when criteria are met—and harms when they aren’t. As Federal Air Surgeon Dr. Susan Northrup said, “only about 0.1% of all medical certificate applicants who disclose health issues are final denied.”',
  },
  {
    id: 'medication',
    question: 'What about medication and Special Issuance pathways?',
    answer:
      'I don’t prescribe medication, but I can point you toward updated FAA guidance for AMEs on antidepressants now compatible with a Special Issuance (focused on documented stability over time). Before starting or changing any medication, work closely with your prescriber and AME.',
  },
];

export const SERVICES_SPECIALTIES = [
  {
    id: 'aviation',
    kicker: 'PILOTS · ATCS · FLIGHT ATTENDANTS',
    title: 'Aviation Professionals',
    summary:
      'Confidential, FAA-informed telehealth care that respects your medical certificate and rotating flight schedule.',
    to: '/v6/aviation-professionals',
    linkLabel: 'Aviation Briefing',
    media: V6_MEDIA.saab340,
  },
  {
    id: 'imposter-syndrome',
    kicker: 'MANAGERS · LEADERS · PHDS',
    title: 'Imposter Syndrome & High-Achievers',
    summary:
      'For smart, capable people carrying big launches, advisor pressure, and the broken record saying you’re still not enough.',
    to: '/v6/imposter-syndrome-therapy',
    linkLabel: 'Explore Specialty Page',
    media: V6_MEDIA.phdBooks,
  },
  {
    id: 'performers',
    kicker: 'MUSICIANS · ACTORS · ARTISTS',
    title: 'Performers & Creatives',
    summary:
      'Untangling stage freeze, perfectionism, and harsh self-critique so mistakes become part of playing—not a verdict on your worth.',
    to: '/v6/performers-and-creatives',
    linkLabel: 'Explore Specialty Page',
    media: V6_MEDIA.pianoSheetMusic,
  },
  {
    id: 'family',
    kicker: 'BOUNDARIES · AUTONOMY',
    title: 'Adult Children of Narcissistic Parents',
    summary:
      'Ending lifelong cycles of people-pleasing so you can change the status quo from within and write your own story.',
    to: '/v6/adult-children-of-narcissistic-parents',
    linkLabel: 'Explore Specialty Page',
    media: V6_MEDIA.redSeatFenway,
  },
];

export type SpecialtyPageId =
  | 'imposter-syndrome'
  | 'performers-creatives'
  | 'narcissistic-parents';

export interface V6SpecialtyPageConfig {
  id: SpecialtyPageId;
  route: string;
  canonicalPath: string;
  seoTitle: string;
  seoDescription: string;
  audienceType: string;
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  heroBody: string;
  ctaLabel: string;
  heroMedia: V6MediaItem;
  tippingHeading: string;
  tippingIntro: string;
  tippingPoints: { id: string; label: string; quote: string; detail: string }[];
  pushbackQuestion: string;
  pushbackAnswerLead: string;
  pushbackAnswerBody: string;
  methodHeading: string;
  methodBody: string;
  shiftsTitle: string;
  shifts: string[];
  relatedPostSlug: string;
  relatedPostLabel: string;
  faqs: FaqEntry[];
}

export const SPECIALTY_PAGES: Record<SpecialtyPageId, V6SpecialtyPageConfig> = {
  'imposter-syndrome': {
    id: 'imposter-syndrome',
    route: '/v6/imposter-syndrome-therapy',
    canonicalPath: '/imposter-syndrome-therapy',
    seoTitle:
      'Imposter Syndrome Therapy for High-Achievers & PhDs (MA, CO, FL) | Jonathan Farr, LMHC',
    seoDescription:
      '100% online therapy in Massachusetts (LMHC #10134), Colorado, and Florida for managers, leaders, academics, and PhD candidates stuck in imposter syndrome and burnout.',
    audienceType: 'High-achieving adults, managers, leaders, graduate students, and PhD candidates',
    eyebrow: 'SPECIALTY // TELEHEALTH THERAPY · MA (#10134), CO & FL',
    headlineLead: 'You’re actually good at what you do.',
    headlineAccent: 'You just can’t believe it.',
    heroBody:
      'Online Acceptance and Commitment Therapy (ACT) and values-driven counseling across Massachusetts, Colorado, and Florida for managers, leaders, athletes, and PhD candidates exhausted by moving goalposts, perfectionism, and the quiet dread of being found out.',
    ctaLabel: 'Schedule a Free 15-Minute Consultation',
    heroMedia: V6_MEDIA.phdBooks,
    tippingHeading: 'When “just keep pushing” stops working.',
    tippingIntro:
      'High-achievers usually don’t call a therapist when they’re mildly stressed. They call when one of these lands hard:',
    tippingPoints: [
      {
        id: 'trapped',
        label: 'LEADERSHIP & CAREER',
        quote:
          '“I can’t quit my job because I don’t have another one, but I can’t keep working in this job because I just can’t take it anymore.”',
        detail: 'Where the “a-ha” moment slams right into the “oh, fuck” moment.',
      },
      {
        id: 'mistake',
        label: 'HIGH-STAKES PRESSURE',
        quote:
          'One real or perceived mistake at work sends your brain straight to: “This is it. They’re going to figure out I’m a fraud and fire me.”',
        detail: 'Your emotions hit the panic button—and your brain calls it fact.',
      },
      {
        id: 'dissertation',
        label: 'GRAD STUDENTS & PHDS',
        quote:
          'Paralyzed by procrastination, clashing with your advisor, or terrified of what your dissertation committee is going to think.',
        detail: 'Ten years in university housing taught me this exact brand of pressure up close.',
      },
    ],
    pushbackQuestion:
      'Wait — if everyone keeps telling me I’m doing great, why do I still feel like a fraud?',
    pushbackAnswerLead: 'Because external proof never fixes an internal rule.',
    pushbackAnswerBody:
      'A promotion, another degree, or glowing feedback only turns the noise down for an afternoon. If your daily behaviors aren’t tied to your own chosen values—just to surviving someone else’s scoreboard—the inner critic always moves the finish line by Tuesday.',
    methodHeading: 'Plain-English ACT, cognitive reframing, and zero hustle-speak.',
    methodBody:
      'In session, I draw heavily from Acceptance and Commitment Therapy (ACT)—which, in plain English, means getting clear on what the hell you actually want out of life and moving toward it instead of running on fear. We combine that with cognitive reframing (catching distortions like emotional reasoning) and vivid metaphors so your limits become useful feedback instead of a verdict on your worth.',
    shiftsTitle: 'What we actually untangle together',
    shifts: [
      'Spot the cognitive distortions turning normal stress into “I’m about to get fired”',
      'Trade relentless external metrics (salary, accounts, citations) for chosen personal values',
      'Build practical boundaries so high performance doesn’t require burning yourself out',
      'Amplify the signal of self-belief—even if the noise of imposter syndrome never hits zero',
    ],
    relatedPostSlug: 'so-youre-at-home-and-having-a-really-hard-time-getting-motivated',
    relatedPostLabel: 'Why getting started feels impossible—and how Type 1 vs. Type 2 rewards flip it',
    faqs: [
      {
        id: 'who-helps',
        question: 'Who is imposter syndrome therapy best for?',
        answer:
          'Adults (age 18 through retirement) in Massachusetts, Colorado, or Florida who are objectively capable—managers, product leads, executives, athletes, graduate students, and PhD candidates—yet constantly feel behind, exposed, or trapped in perfectionism.',
      },
      {
        id: 'act-explain',
        question: 'How does Acceptance and Commitment Therapy (ACT) help with imposter syndrome?',
        answer:
          'ACT stops the exhausting tug-of-war of trying to erase self-doubt before you act. Instead, we help you notice the loud inner voice for what it is, reconnect your choices to what you genuinely value, and take steady action anyway.',
      },
      {
        id: 'phd-experience',
        question: 'Do you have experience working with graduate students and PhD candidates?',
        answer:
          'Yes—I spent ten years in university residence life before becoming a full-time clinician. I know the distinct grind of advisor friction, dissertation paralysis, peer comparison, and tying your entire human worth to academic output.',
      },
      {
        id: 'cost-oon',
        question: 'How much does it cost, and can I use out-of-network insurance benefits?',
        answer:
          'Individual 55-minute telehealth sessions are $200, with immediate openings Monday–Thursday. I provide monthly superbills you can submit directly to your carrier for free, or check your reimbursement estimate in 60 seconds using Mentaya.',
      },
    ],
  },
  'performers-creatives': {
    id: 'performers-creatives',
    route: '/v6/performers-and-creatives',
    canonicalPath: '/performers-and-creatives',
    seoTitle:
      'Therapy for Musicians, Actors & Creatives (MA, CO, FL) | Jonathan Farr, LMHC',
    seoDescription:
      'Online therapy in Massachusetts (LMHC #10134), Colorado, and Florida for musicians, actors, TV presenters, journalists, and creatives navigating performance anxiety and perfectionism.',
    audienceType: 'Musicians, actors, TV presenters, journalists, artists, and creative professionals',
    eyebrow: 'MICRO-NICHE // TELEHEALTH THERAPY · MA (#10134), CO & FL',
    headlineLead: 'Mistakes aren’t proof you’re a fraud.',
    headlineAccent: 'They’re part of playing.',
    heroBody:
      '100% online therapy in Massachusetts, Colorado, and Florida for musicians, actors, TV presenters, journalists, and creatives fighting performance anxiety, blank-mind freeze, and the kind of perfectionism that sucks all the joy out of your craft.',
    ctaLabel: 'Schedule a Free 15-Minute Consultation',
    heroMedia: V6_MEDIA.pianoSheetMusic,
    tippingHeading: 'When your craft stops feeling like yours.',
    tippingIntro:
      'I still remember sitting at a church Steinway at age eight when everything went completely blank mid-Bach minuet. Performance pressure hits different when your art is your identity:',
    tippingPoints: [
      {
        id: 'gigging',
        label: 'MUSICIANS & PERFORMERS',
        quote:
          'A fellow musician finally asks, “Why did you stop gigging with us?”—and you realize teaching felt safer than risking another imperfect night.',
        detail: 'Avoiding the stage keeps shame quiet, but it slowly starves the reason you started.',
      },
      {
        id: 'blank',
        label: 'STAGE, STUDIO & BROADCAST',
        quote:
          'You’ve rehearsed the piece, script, or segment a hundred times—and the second the room goes quiet or the red light turns on, your mind goes totally blank.',
        detail: 'The “rickety Conestoga wagon about to tumble off a Rocky Mountain pass” feeling.',
      },
      {
        id: 'perfection',
        label: 'DESIGNERS, WRITERS & ARTISTS',
        quote:
          'Every project feels like a baseball statistic with an asterisk—so you tinker endlessly instead of shipping, sharing, or letting it be done.',
        detail: 'Technique without meaning turns creative work into a chore.',
      },
    ],
    pushbackQuestion:
      'Wait — if I stop tearing myself apart over mistakes, won’t I lose my edge?',
    pushbackAnswerLead: 'Not even close.',
    pushbackAnswerBody:
      'Embracing mistakes doesn’t mean lowering your standards or excusing sloppy work. It means integrating mistakes into your playing—making friends with them so you can actually get better and have fun again. Even Phil Collins hit an obvious wrong note on “Against All Odds” at Live Aid in front of Wembley Stadium, grimaced, smiled, and kept going.',
    methodHeading: 'Second-thought permission—grounded in ACT and CBT.',
    methodBody:
      'Our automatic first thought is almost always harsh: “Mistakes are unacceptable and mean I failed—as an artist, maybe even as a person.” Using Acceptance and Commitment Therapy (ACT), cognitive reframing, and honest storytelling, we build your second thought: giving yourself permission to sound imperfect, take real creative risks, and remember why you fell in love with this stuff at all.',
    shiftsTitle: 'What shifts when you stop performing for perfection',
    shifts: [
      'Separate your actual craft and joy from the harsh voice of an old teacher, director, or coach',
      'Catch emotional reasoning after a rough gig, audition, or critique before it hijacks your week',
      'Move from avoiding fear to pursuing creative work rooted in your chosen values',
      'Recover faster after a wrong note, forgotten line, or bad take—without spiraling for days',
    ],
    relatedPostSlug: 'promoted-',
    relatedPostLabel: 'Promoted * — My own piano exam freeze, asterisks, and Phil Collins at Live Aid',
    faqs: [
      {
        id: 'who-creatives',
        question: 'Do you only work with musicians, or other creatives too?',
        answer:
          'All kinds of performers and creatives—musicians, actors, TV presenters, journalists, writers, designers, artists, and advertising folks. If your job puts your work or face in front of people and perfectionism is eating you alive, we’ll have plenty to talk about.',
      },
      {
        id: 'stage-freeze',
        question: 'Can therapy actually help when my mind goes blank under pressure?',
        answer:
          'Yes—we look at both the external pressure and the internal rules combining to knock you off-balance in critical moments. When a wrong note stops feeling like a personal catastrophe, your nervous system has far more room to stay present.',
      },
      {
        id: 'background',
        question: 'Why do you personally get creative and film-industry pressure?',
        answer:
          'My first degree was a B.S. in Film Production from Boston University—so I lived the comparison trap up close, standing at 28th and Broadway with a two-way radio wondering where everyone else’s “vision” came from. I also picked up trumpet in my late forties and know firsthand what it’s like to make cringey noises on purpose.',
      },
      {
        id: 'schedule',
        question: 'Do you have flexible telehealth times for irregular schedules?',
        answer:
          'Sessions are 100% online (55 minutes, $200) across Massachusetts, Colorado, and Florida, with immediate openings Monday through Thursday—no commute, no waiting room, and monthly superbills plus Mentaya out-of-network benefit checks available.',
      },
    ],
  },
  'narcissistic-parents': {
    id: 'narcissistic-parents',
    route: '/v6/adult-children-of-narcissistic-parents',
    canonicalPath: '/adult-children-of-narcissistic-parents',
    seoTitle:
      'Therapy for Adult Children of Narcissistic Parents (MA, CO, FL) | Jonathan Farr, LMHC',
    seoDescription:
      '100% telehealth therapy in Massachusetts (LMHC #10134), Colorado, and Florida for adult children of narcissistic or abusive parents breaking people-pleasing cycles and setting boundaries.',
    audienceType: 'Adult children of narcissistic or abusive parents',
    eyebrow: 'SPECIALTY // TELEHEALTH THERAPY · MA (#10134), CO & FL',
    headlineLead: 'Setting boundaries means changing the status quo—',
    headlineAccent: 'not from the outside, but from within.',
    heroBody:
      'Online therapy across Massachusetts, Colorado, and Florida for adult children of narcissistic or abusive parents who are done cycling through people-pleasing, guilt, and fear of abandonment—and ready to live a life that actually belongs to them.',
    ctaLabel: 'Schedule a Free 15-Minute Consultation',
    heroMedia: V6_MEDIA.redSeatFenway,
    tippingHeading: 'When the old family script finally cracks.',
    tippingIntro:
      'Growing up around narcissism or abuse teaches you that your limits don’t count. Usually, one quiet moment breaks the spell:',
    tippingPoints: [
      {
        id: 'laundry',
        label: 'FAMILY CAREGIVING & GUILT',
        quote:
          'Doing your aging, narcissistic dad’s laundry for the 10,000th time—and finally realizing he will never show gratitude, without knowing what to do next.',
        detail: 'Seeing the pattern clearly is step one; deciding how you respond is where freedom starts.',
      },
      {
        id: 'partner',
        label: 'RELATIONSHIP PATTERNS',
        quote:
          'The gut-punch realization that you married a version of that narcissistic parent—and have no idea how to untangle it.',
        detail: 'Familiar doesn’t mean healthy. We sort through options without rushing or shaming you.',
      },
      {
        id: 'people-pleasing',
        label: 'WORK & EVERYDAY BOUNDARIES',
        quote:
          'Saying yes to every boss, friend, and sibling request—then feeling resentful, invisible, and weirdly guilty if you ever consider saying no.',
        detail: 'You were taught love meant earning it. That rule is allowed to expire.',
      },
    ],
    pushbackQuestion:
      'Wait — are you going to tell me I have to cut my family off?',
    pushbackAnswerLead: 'Absolutely not.',
    pushbackAnswerBody:
      'You write the story of your own life—not me, and not an internet checklist. Some clients choose firm low-contact boundaries; others stay closely involved with totally different internal expectations. My job is helping you separate your worth from their reaction so every choice comes from clarity, not fear.',
    methodHeading: 'Values-first boundaries—and winning arguments without winning them.',
    methodBody:
      'Using Acceptance and Commitment Therapy (ACT), Internal Family Systems (IFS), and plainspoken cognitive reframing, we examine the hidden rules your childhood wrote for you. We also look at hard conversations differently: if you speak up calmly and honor your values, you get on the podium—Bronze, Silver, or Gold—regardless of whether the other person apologizes.',
    shiftsTitle: 'What starts changing once your limits count',
    shifts: [
      'Notice the reflex to rescue, appease, or over-explain before you say yes automatically',
      'Untangle inherited guilt from your own chosen values and real responsibilities',
      'Stop tying your self-worth to whether a defensive parent, boss, or partner validates you',
      'Practice speaking your truth with self-empathy and courage—even when your voice shakes',
    ],
    relatedPostSlug: 'your-chance-to-be-an-olympian',
    relatedPostLabel: 'Your Chance to be an Olympian — Earning Gold, Silver, or Bronze in hard conversations',
    faqs: [
      {
        id: 'no-contact',
        question: 'Do I have to go “no contact” with my parent to work with you?',
        answer:
          'No—never. We figure out what boundaries actually fit your values, safety, and circumstances, whether that means staying connected with healthier limits, stepping back, or simply stopping the chase for approval that isn’t coming.',
      },
      {
        id: 'imposter-link',
        question: 'How are narcissistic parents connected to imposter syndrome?',
        answer:
          'When you’re raised to believe you’re never enough—or that your limits don’t exist—that loop follows you right into work, marriage, and creative life. You over-achieve to stay safe, then feel like a fraud the moment anyone praises you.',
      },
      {
        id: 'who-not-fit',
        question: 'Is this a good fit if I’m still furious and exhausted?',
        answer:
          'Yes—anger and exhaustion make complete sense when you’ve been carrying an unfair load for decades. As long as you’re willing to look candidly at your own choices, beliefs, and patterns (and don’t mind the occasional swear word), I got you.',
      },
      {
        id: 'rate-telehealth',
        question: 'What are your rates, hours, and telehealth locations?',
        answer:
          'Individual 55-minute virtual sessions are $200, available Monday through Thursday across Massachusetts (LMHC #10134), Colorado, and Florida (New Hampshire coming soon). Monthly superbills and Mentaya out-of-network benefit checks are available.',
      },
    ],
  },
};

/** Non-PHI inquiry attribution options (docs/architecture.md §7.5) */
export const ATTRIBUTION_SOURCES = [
  'Google search',
  'ChatGPT, Claude, or Perplexity',
  'Therapist or colleague referral',
  'Pilot Mental Health Campaign (PMHC)',
  'Writing / Podcast',
  'Other',
] as const;
