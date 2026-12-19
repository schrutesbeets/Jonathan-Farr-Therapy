import { assetUrl } from '../../../lib/assetUrl';

export interface V5MediaItem {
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
  licenseSummary: 'Licensed in MA, CO & FL · NH Coming Soon',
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

export const V5_MEDIA = {
  jonathanHero: {
    id: 'jonathan-v5-hero',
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
    title: 'Jonathan Farr · Clear-Frame Glasses',
    src: assetUrl('media/jonathan-glasses.jpg'),
    alt: 'Jonathan Farr portrait wearing clear-frame glasses and patterned shirt',
    width: 1064,
    height: 1600,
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
    caption: 'Me, listening for the tires to chirp before grip runs out',
    credit: 'Photo: Paul Buckley (@thepaulbuckley)',
    objectPosition: '50% 50%',
  },
  autocrossTrack: {
    id: 'autocross-track',
    title: 'Moore Army Air Field Course',
    src: assetUrl('media/autocross-track.jpg'),
    alt: 'Aerial view of Moore Army Air Field autocross course in Ayer, Massachusetts with green driving line',
    width: 1600,
    height: 1297,
    caption: 'Moore Army Air Field, Ayer, MA · Green line marks the driving line',
    objectPosition: '50% 50%',
  },
  discoveryFlight: {
    id: 'discovery-flight',
    title: 'Discovery Flight · Minuteman Airport (6B6)',
    src: assetUrl('media/discovery-flight.jpg'),
    alt: 'Jonathan Farr inside a small aircraft cockpit wearing a David Clark headset',
    width: 1600,
    height: 1200,
    caption: 'Discovery flight out of Minuteman Airport (6B6), Stow, Massachusetts',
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
    caption: 'Fenway Park’s lone red seat — standing apart from an inherited script',
    objectPosition: '50% 50%',
  },
  obanSunset: {
    id: 'oban-sunset',
    title: 'Oban Bay at Dusk',
    src: assetUrl('media/oban-sunset.jpg'),
    alt: 'Warm coastal sunset over Oban bay with calm water and silhouettes',
    width: 1600,
    height: 1199,
    objectPosition: '50% 50%',
  },
} satisfies Record<string, V5MediaItem>;

export interface TippingPointItem {
  id: string;
  category: string;
  quote: string;
  context: string;
  media: V5MediaItem;
  ctaTo?: string;
  ctaLabel?: string;
}

/** Ordered intentionally as 2x2 quadrants with Aviation in the top-left slot */
export const TIPPING_POINTS: TippingPointItem[] = [
  {
    id: 'aviation',
    category: 'AVIATION PROFESSIONALS',
    quote:
      'Your spouse finally says something has been “off” for months—and you know you can’t carry the weight alone, but you’re terrified of losing your medical.',
    context: 'Aviation-informed care aligned with May 2026 FAA mental health guidance.',
    media: V5_MEDIA.saab340,
    ctaTo: '/v5/aviation-professionals',
    ctaLabel: 'Explore Aviation Mental Health Briefing',
  },
  {
    id: 'career',
    category: 'CAREER & EXECUTIVE BURNOUT',
    quote:
      '“I can’t quit my job because I don’t have another one, but I can’t keep working in this job because I just can’t take it anymore.”',
    context: 'Where the “a-ha” moment collides head-on with the “oh, fuck” moment.',
    media: V5_MEDIA.careerBurnout,
  },
  {
    id: 'family',
    category: 'NARCISSISTIC FAMILY CYCLES',
    quote:
      'Doing your aging, narcissistic dad’s laundry for the 10,000th time—finally realizing he will never show gratitude, or realizing you married a version of him.',
    context: 'Breaking generational people-pleasing and reclaiming a life that belongs to you.',
    media: V5_MEDIA.redSeatFenway,
  },
  {
    id: 'performers',
    category: 'PERFORMERS, MUSICIANS & ACADEMICS',
    quote:
      'A fellow musician asks, “Why did you stop gigging with us?”—or a dissertation advisor’s email leaves you paralyzed for days.',
    context: 'Untangling perfectionism and performance anxiety when your craft is your identity.',
    media: V5_MEDIA.pianoSheetMusic,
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
    headline: 'Coasting well below the limit to avoid risking a mistake.',
    tireState: 'SILENT TIRES · LOW TRACTION USE',
    reflection:
      'Playing it overly safe—procrastinating, staying off stage, or shrinking away from visibility—protects your ego for an hour, but leaves you resentful and bored.',
  },
  {
    id: 'chirp-zone',
    min: 46,
    max: 75,
    detent: 68,
    color: '#34d399',
    badge: 'CHIRP ZONE // OPTIMAL GRIP',
    headline: 'Living near the limit with clear sensory feedback.',
    tireState: 'AUDIBLE CHIRP · MAXIMUM SUSTAINABLE SPEED',
    reflection:
      'The tires tell you right before grip gives out. Hearing that early chirp lets you set real boundaries from within—getting around the track faster without crashing.',
  },
  {
    id: 'redlining',
    min: 76,
    max: 90,
    detent: 84,
    color: '#facc15',
    badge: 'REDLINING // PERFECTIONIST OVERDRIVE',
    headline: 'Pushing past the limit on adrenaline and fear of exposure.',
    tireState: 'TIRES HOWLING · MICRO-SLIPS IN EVERY CORNER',
    reflection:
      'You are saying yes to everyone, double-checking every deliverable at midnight, and pretending nothing is wrong. One unexpected email could break traction.',
  },
  {
    id: 'spinout',
    min: 91,
    max: 100,
    detent: 97,
    color: '#ef4444',
    badge: 'SPINOUT // BURNOUT CRASH',
    headline: 'Complete loss of grip—and the wake-up call that brought you here.',
    tireState: 'TRACTION LOST · OFF THE RACING LINE',
    reflection:
      'Even a spinout gives us clean telemetry. We stop pretending you have infinite capacity, examine what pushed you off-track, and rebuild steady, sustainable speed.',
  },
];

export const PRACTICE_CLARITY_METRICS = [
  {
    id: 'experience',
    value: '12+ yrs',
    label: 'Professional Counseling Experience',
    detail:
      'Licensed in Massachusetts (#10134), Colorado & Florida, with New Hampshire coming soon.',
  },
  {
    id: 'private-pay',
    value: '$200 / 55m',
    label: 'Transparent Private-Pay Sessions',
    detail:
      'Immediate openings with zero insurance waitlists, plus monthly superbills & Mentaya OON checks.',
  },
  {
    id: 'telehealth',
    value: 'Mon–Thu',
    label: '100% Telehealth-Only Care',
    detail:
      'Convenient, confidential virtual sessions from anywhere in MA, CO, or FL—no commute or waiting room.',
  },
  {
    id: 'human-voice',
    value: '0% AI',
    label: 'Human Voice, Never Recorded',
    detail:
      'No AI note-takers, no automated recordings, and every word on this site written by a human.',
  },
];

export const IN_THE_ROOM_PILLARS = [
  {
    index: '01',
    label: 'VALUES-ALIGNED CLARITY',
    title: 'Clarity on what the hell you actually want out of life.',
    description:
      'Why do we really do what we do? To get the presentation done? Impress the boss? Climb the ladder? Connecting your behaviors to your actual values—community, relationships, self-confidence—is far more sustainable than chasing the next metric.',
  },
  {
    index: '02',
    label: 'COLORFUL, CANDID REFLECTION',
    title: 'Therapy that is rich, direct, and unexpectedly human.',
    description:
      'Not just passive nodding. I reflect your story back in my own words, metaphors, and colorful illustrations—sometimes whimsical, often entertaining, and always aimed at helping you understand who you are and what you truly believe.',
  },
];

export const THERAPY_MODALITIES = [
  {
    code: 'ACT',
    name: 'Acceptance & Commitment Therapy',
    summary:
      'Shifting from escaping discomfort to taking courageous, values-aligned action—even when imposter noise is loud.',
  },
  {
    code: 'CBT',
    name: 'Cognitive Behavioral Therapy',
    summary:
      'Spotting cognitive distortions (like emotional reasoning or all-or-nothing perfectionism) and testing them against reality.',
  },
  {
    code: 'IFS',
    name: 'Internal Family Systems',
    summary:
      'Understanding the protective parts of you—the inner critic, the overworker, the people-pleaser—without shaming them.',
  },
  {
    code: 'PC',
    name: 'Person-Centered Candor',
    summary:
      'Unconditional regard paired with direct, human reflection rather than sterile clinical scripts or silent nodding.',
  },
];

export const BOUNDARY_QUESTIONS = [
  {
    index: '01',
    question: 'What would I finally be able to accomplish?',
    reflection:
      'Not just more output—the projects, creative work, or bold career moves you’ve been postponing because all your bandwidth goes to managing other people’s expectations.',
  },
  {
    index: '02',
    question: 'What would it feel like if I wrote the story of my own life?',
    reflection:
      'Moving from defending yourself inside a parent’s, coach’s, or boss’s narrative to deciding what actually reflects your values right now.',
  },
  {
    index: '03',
    question: 'Who could I connect with more fully and deeply?',
    reflection:
      'When you stop performing perfection to earn approval, real intimacy with your partner, friends, and peers finally has room to breathe.',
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
  media: V5MediaItem;
}

export const CLIENT_POPULATIONS: ClientPopulationItem[] = [
  {
    id: 'aviation',
    tabLabel: '01 · Aviation',
    title: 'Aviation Professionals',
    subtitle: 'Pilots · Air Traffic Controllers · Flight Attendants',
    summary:
      'Aviation-informed telehealth counseling that respects your livelihood, understands time-zone fatigue and cockpit culture, and navigates FAA documentation transparently.',
    bullets: [
      'Zero surprise reporting to the FAA or your AME without signed consent',
      'Collaborative line-by-line review if records are ever requested',
      'Grounded in May 2026 FAA guidance and Senate Bill 3258 transparency updates',
    ],
    ctaLabel: 'Explore Dedicated Aviation Briefing',
    ctaTo: '/v5/aviation-professionals',
    media: V5_MEDIA.saab340,
  },
  {
    id: 'performers',
    tabLabel: '02 · Performers',
    title: 'Musicians, Actors & Presenters',
    subtitle: 'Stage · Studio · Broadcast · Creative Direction',
    summary:
      'For performers and creatives fighting crippling self-doubt, perfectionism, or the blank-mind freeze when the red light turns on.',
    bullets: [
      'Make mistakes part of playing rather than proof you are a fraud',
      'Untangle harsh internal critique from your actual craft and love of the work',
      'Reconnect performance with expression instead of survival',
    ],
    ctaLabel: 'See How Sessions Work',
    ctaTo: '/v5/services',
    media: V5_MEDIA.pianoSheetMusic,
  },
  {
    id: 'leaders',
    tabLabel: '03 · Leaders',
    title: 'Managers, Leaders & Athletes',
    subtitle: 'Executives · Product Leads · High-Stakes Competitors',
    summary:
      'When high output masks chronic imposter syndrome, launch pressure, or the lingering voice of an unforgiving boss or coach.',
    bullets: [
      'Separate genuine competence from relentless people-pleasing',
      'Replace adrenaline-fueled overdrive with values-aligned leadership',
      'Build boundaries that keep high performance sustainable',
    ],
    ctaLabel: 'Check Private-Pay Rates',
    ctaTo: '/v5/services',
    media: V5_MEDIA.studioMic,
  },
  {
    id: 'academics',
    tabLabel: '04 · Academics',
    title: 'University Students & PhD Candidates',
    subtitle: 'Graduate Researchers · Faculty · Postdocs',
    summary:
      'Ten years in university housing taught me firsthand how advisor dynamics, peer comparison, and dissertation perfectionism masquerade as academic rigor.',
    bullets: [
      'Break multi-week paralysis around drafts, defense prep, and advisor emails',
      'Untangle your worth as a human being from your CV or citation count',
      'Practical pacing for high-autonomy, unstructured research timelines',
    ],
    ctaLabel: 'Read Jonathan’s Background',
    ctaTo: '/v5/about',
    media: V5_MEDIA.phdBooks,
  },
  {
    id: 'adult-children',
    tabLabel: '05 · Family Cycles',
    title: 'Adult Children of Narcissistic Parents',
    subtitle: 'Boundaries · Autonomy · Identity Reconstruction',
    summary:
      'Stopping the lifelong loop of people-pleasing and hyper-vigilance so you can finally write the story of your own life.',
    bullets: [
      'Spot when you are still trying to earn gratitude that will never come',
      'Stop repeating familiar narcissistic dynamics in work or marriage',
      'Replace guilt-driven compliance with clear, calm internal boundaries',
    ],
    ctaLabel: 'Explore Mutual Fit',
    ctaTo: '/v5/about',
    media: V5_MEDIA.redSeatFenway,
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
    credential: 'Licensed in Massachusetts (LMHC #10134), Colorado & Florida',
    institution: '100% Telehealth Practice · New Hampshire Coming Soon',
    signalBeat:
      'Practicing exclusively via secure telehealth with 12+ years of clinical experience—combining ACT, IFS, CBT, and Person-Centered care in a candid private-pay practice.',
  },
  {
    id: 'northeastern',
    year: '2014',
    stageLabel: '03 // THE PIVOT TO COUNSELING',
    credential: 'M.S., Counseling Psychology',
    institution: 'Northeastern University',
    signalBeat:
      'After a student bypassed the counseling center and asked to talk with me in the cafeteria, I followed that signal into clinical psychology.',
  },
  {
    id: 'umass',
    year: '2003',
    stageLabel: '02 // COMMUNITY & MENTORSHIP',
    credential: 'M.Ed., Higher Education Administration',
    institution: 'University of Massachusetts Amherst',
    signalBeat:
      'Spent a decade in university residence life—supporting college students and graduate residents one-on-one through crisis, transition, and identity.',
  },
  {
    id: 'bu-film',
    year: '2001',
    stageLabel: '01 // THE IMPOSTER ORIGIN',
    credential: 'B.S., Film Production',
    institution: 'Boston University',
    signalBeat:
      'Standing at 28th and Broadway with a two-way radio and no health insurance, convinced real directors had “vision” and I was just faking it.',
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
    { id: 'humor', text: 'Have a quirky sense of humor (or appreciate people who do)' },
    {
      id: 'metaphors',
      text: 'Enjoy metaphors, parallels, and concrete illustrations to make sense of complex patterns',
    },
    { id: 'dad-jokes', text: 'Don’t mind the occasional dad joke' },
    {
      id: 'flexible-change',
      text: 'Are serious about lasting change, but flexible about how to get there',
    },
  ],
  notForYouIf: [
    {
      id: 'acute-symptoms',
      text: 'You are dealing with severe acute symptoms such as psychosis (hallucinations or delusions), mania, grandiosity, or a primary personality disorder',
    },
    {
      id: 'entitlement',
      text: 'You believe the world owes you something without examining your own agency',
    },
    {
      id: 'unwilling-candor',
      text: 'You aren’t willing to look candidly at your choices, beliefs, and patterns',
    },
    { id: 'swearing', text: 'You strongly dislike occasional swearing' },
  ],
};

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqEntry[] = [
  {
    id: 'licensure',
    question: 'Where are you licensed, and do you see clients in person?',
    answer:
      'I am currently licensed to provide therapy in Massachusetts (LMHC #10134), Colorado, and Florida—with New Hampshire licensure coming soon (and that will complete my state footprint). My practice is 100% telehealth only, meaning all sessions take place via secure video from wherever you are most comfortable.',
  },
  {
    id: 'value',
    question: 'Will I really get something concrete for my $200 per session?',
    answer:
      'Yes. We don’t do aimless venting for 55 minutes. Together we connect your daily behaviors back to your actual values, dismantle the beliefs driving your imposter syndrome, and build practical boundaries you can feel working in real life. That’s also why we start with a free 15-minute consultation—so you can gauge the fit firsthand before spending a dime.',
  },
  {
    id: 'oon',
    question: 'How does out-of-network insurance reimbursement work?',
    answer:
      'Sessions are $200 for 55 minutes. Because I don’t contract directly with insurance panels, no insurer can dictate your diagnosis, treatment length, or session focus. I provide monthly superbills you can submit directly to your insurer for out-of-network reimbursement, or you can use the Mentaya eligibility tool on the Rates & OON Benefits page to check your benefits in seconds and have them handle claim filing for a 5% fee.',
  },
  {
    id: 'faa-report',
    question: 'I’m a pilot or controller. Will entering therapy ground me or trigger an automatic FAA report?',
    answer:
      'Hell no—I never notify the FAA or your AME without your explicit signed release and our joint review. Under May 2026 FAA policy updates and the Aviation Medication Transparency Act, routine counseling is increasingly supported. Pilots are not required to report counseling until their next medical exam, and if documentation is ever requested, we review every word together.',
  },
  {
    id: 'duration',
    question: 'How long does therapy typically take?',
    answer:
      'It depends. Some clients need a focused stretch of sessions to work through a career crisis, medical deferral, or boundary shift. Others choose to stay longer because the clarity and momentum remain genuinely useful. You are always the judge of how much therapy you want—and if we agree you no longer need it, that’s a win worth celebrating.',
  },
  {
    id: 'no-ai',
    question: 'Do you use AI note-takers or record sessions?',
    answer:
      'No. I do not use artificial intelligence to record our sessions, transcribe audio, or write clinical notes. Every word in your chart and every word on this site comes directly from a human.',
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
      'We start with a candid 15-minute phone or video call to talk through what you are carrying, how your medical schedule works, and whether my aviation-informed telehealth approach fits.',
    details: [
      '100% virtual telehealth for clients in MA, CO & FL (NH coming soon)',
      'No diagnostic codes generated during your intro consultation',
      'Private-pay ($200/session) keeps insurance clearinghouses out of your chart unless you choose to submit a superbill',
    ],
    media: V5_MEDIA.runway28,
  },
  {
    id: 'ongoing-sessions',
    stepNumber: '02',
    shortLabel: '02 · ONGOING SESSIONS',
    title: 'Clear Boundaries Around Reporting & Diagnosis',
    statusBadge: 'ZERO SURPRISE REPORTS',
    summary:
      'I never notify the FAA or your AME behind your back. Pilots are not obliged to report routine counseling until their next medical exam, and we decide collaboratively whether a diagnosis is warranted.',
    details: [
      'No AI recording or automated third-party transcription in session',
      'Distinguish normal life/career stress from formal diagnostic criteria before anything is documented',
      'Work through time-zone fatigue, relationship strain, and cockpit pressure with someone who understands flight culture',
    ],
    media: V5_MEDIA.saab340,
  },
  {
    id: 'records-requested',
    stepNumber: '03',
    shortLabel: '03 · IF RECORDS REQUESTED',
    title: 'Line-by-Line Collaborative Review Before Release',
    statusBadge: 'SIGNED RELEASE REQUIRED',
    summary:
      'If the FAA ever requests treatment records for a medical review or Special Issuance pathway, I share nothing without your signed release—and we read every word together first.',
    details: [
      'You and I review exact documentation side by side before transmission',
      'I provide exactly what the FAA asks for—no less, and no extraneous commentary',
      'Aligned with May 2026 FAA counseling guidance and Federal Air Surgeon transparency benchmarks',
    ],
    media: V5_MEDIA.discoveryFlight,
  },
];

export const AVIATION_RESOURCES = [
  {
    label: 'FAA Therapy & Counseling FAQs for Pilots & ATCS',
    href: AVIATION_LINKS.faaTherapyFaq,
  },
  {
    label: 'FAA Information for Psychotherapists Treating Pilots & ATCS',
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
    question: 'Do I have to report counseling to the FAA immediately?',
    answer:
      'For pilots: no—FAA guidance states you are not obliged to report counseling until your next medical examination. For Air Traffic Control Specialists (ATCS): FAA Order 3930.3C requires notifying the Flight Surgeon between evaluations if counseling is for or related to substance conditions or mental conditions such as anxiety or depression. We walk through your specific role honestly on day one.',
  },
  {
    id: 'therapist-notify',
    question: 'Does my therapist have to notify the FAA or my AME?',
    answer:
      'Hell no. It is your responsibility as the aviation professional to report medical information on your application. I will never contact the FAA or your AME without your explicit signed release and a line-by-line review together of every single word shared.',
  },
  {
    id: 'diagnosis-needed',
    question: 'Do I need a diagnosis to come to therapy?',
    answer:
      'No. A diagnosis is only required if you choose to submit superbills to insurance for out-of-network reimbursement, or when symptom severity genuinely meets clinical criteria. Federal Air Surgeon Dr. Susan Northrup noted that only about 0.1% of medical certificate applicants who disclose health issues are final denied—and nobody should ever be grounded for a diagnosis they do not meet.',
  },
  {
    id: 'medication',
    question: 'What if I am considering or already taking medication?',
    answer:
      'While I do not prescribe medication, the FAA maintains updated guidance for AMEs on antidepressant medications compatible with Special Issuance pathways, looking for documented stability over time. Always coordinate closely with your prescribing clinician and AME before starting or changing medication.',
  },
];

export const SERVICES_SPECIALTIES = [
  {
    id: 'aviation',
    kicker: 'PILOTS · ATCS · CREW',
    title: 'Aviation Personnel',
    summary:
      'Confidential, FAA-informed telehealth care that respects your medical certificate and rotating flight schedule.',
    to: '/v5/aviation-professionals',
    linkLabel: 'Aviation Briefing',
    media: V5_MEDIA.saab340,
  },
  {
    id: 'performers',
    kicker: 'MUSICIANS · ACTORS · CREATIVES',
    title: 'Performers & Presenters',
    summary:
      'Moving past perfectionism and stage freeze when your craft feels inseparable from your worth.',
    to: '/v5',
    linkLabel: 'See Core Method',
    media: V5_MEDIA.pianoSheetMusic,
  },
  {
    id: 'academics',
    kicker: 'PHD CANDIDATES · FACULTY',
    title: 'Academics & Researchers',
    summary:
      'Breaking dissertation paralysis, advisor friction, and constant imposter comparison.',
    to: '/v5/about',
    linkLabel: 'Jonathan’s Higher-Ed Background',
    media: V5_MEDIA.phdBooks,
  },
  {
    id: 'family',
    kicker: 'BOUNDARIES · AUTONOMY',
    title: 'Narcissistic Family Cycles',
    summary:
      'Stepping out of lifelong people-pleasing so you can stop living inside someone else’s script.',
    to: '/v5/about',
    linkLabel: 'Explore Client Fit',
    media: V5_MEDIA.redSeatFenway,
  },
];
