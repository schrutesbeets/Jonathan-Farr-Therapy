import { assetUrl } from '../../../lib/assetUrl';
import {
  AVIATION_FAQS,
  AVIATION_LINKS,
  CLIENT_ARCHETYPES,
  EDUCATION_CREDENTIALS,
  FIT_CRITERIA,
  HOME_FAQS,
  METHOD_PILLARS,
  PRACTICE_CONFIG,
  TIPPING_POINTS,
  type FaqItem,
  type RichSegment,
} from '../../v2/data/siteContent';

export {
  AVIATION_FAQS,
  AVIATION_LINKS,
  CLIENT_ARCHETYPES,
  EDUCATION_CREDENTIALS,
  FIT_CRITERIA,
  METHOD_PILLARS,
  PRACTICE_CONFIG,
  TIPPING_POINTS,
  type FaqItem,
  type RichSegment,
};

export const V4_HOME_FAQS: FaqItem[] = HOME_FAQS.map((item) => ({
  ...item,
  paragraphs: item.paragraphs.map((para) =>
    para.map((seg) =>
      seg.href && seg.href.startsWith('/v2')
        ? { ...seg, href: seg.href.replace(/^\/v2/, '/v4') }
        : seg,
    ),
  ),
  bullets: item.bullets?.map((bullet) =>
    bullet.map((seg) =>
      seg.href && seg.href.startsWith('/v2')
        ? { ...seg, href: seg.href.replace(/^\/v2/, '/v4') }
        : seg,
    ),
  ),
  followUpParagraphs: item.followUpParagraphs?.map((para) =>
    para.map((seg) =>
      seg.href && seg.href.startsWith('/v2')
        ? { ...seg, href: seg.href.replace(/^\/v2/, '/v4') }
        : seg,
    ),
  ),
}));

export const DEVORA_CHALLENGES = [
  {
    id: 'pressure-loop',
    title: 'The Pressure Loop',
    description:
      'Doing everything you can—or paralyzed trying to do anything at all—while feeling like a fraud behind external success.',
    image: assetUrl('media/autocross-car.jpg'),
    alt: 'Silver autocross car #99 cornering near the limit on tarmac',
  },
  {
    id: 'hidden-burden',
    title: 'The Hidden Burden',
    description:
      'Carrying high-stakes stress in aviation, leadership, or performance where you feel you can’t afford to look shaky.',
    image: assetUrl('media/discovery-flight.jpg'),
    alt: 'Jonathan Farr inside a small aircraft cockpit wearing a headset',
  },
  {
    id: 'inherited-cycles',
    title: 'Inherited Cycles',
    description:
      'Adult children of narcissistic or abusive parents still trapped in people-pleasing, self-doubt, and fear of abandonment.',
    image: assetUrl('media/red-seat-fenway.jpg'),
    alt: 'Single red stadium seat standing out among rows of green seats',
  },
] as const;

export const DEVORA_APPROACH_TABS = [
  {
    id: 'access',
    label: 'Access & Privacy',
    headline: 'Immediate weekday openings, with zero insurance interference.',
    description:
      'Openings with in-network providers can feel as rare as hen’s teeth. Private-pay care gives you immediate Monday–Thursday availability without six-month waitlists—and guarantees that the only people dictating your care are you and your therapist.',
    bullets: [
      '100% online teletherapy for adults across Massachusetts',
      'Monthly superbills + Mentaya out-of-network benefits checker',
      'Zero AI recording or AI-written clinical documentation',
    ],
    ctaLabel: 'Explore Services & Rates',
    ctaTo: '/v4/services',
    image: assetUrl('media/studio-mic.jpg'),
    alt: 'Vintage condenser studio microphone under warm lighting',
    caption: 'Private, unhurried 55-minute 1×1 telehealth sessions.',
  },
  {
    id: 'values',
    label: 'Values & ACT / IFS',
    headline: 'Clarity on what the hell you want out of life.',
    description:
      'Why do we really do what we do? To get the presentation done or impress the boss? Connecting your daily behaviors back to your actual values—community, relationships, self-empathy—is far more sustainable than chasing an endless scoreboard.',
    bullets: [
      'Integrates ACT, Internal Family Systems (IFS), CBT, and Person-Centered therapy',
      'Turns passive suffering into active, courageous struggling',
      'Reveals hidden beliefs and agendas running your inner voice',
    ],
    ctaLabel: 'Read Jonathan’s Story',
    ctaTo: '/v4/about',
    image: assetUrl('media/piano-sheet-music.jpg'),
    alt: 'Open classical piano score resting on an upright piano',
    caption: 'Moving toward what you genuinely value—instead of merely escaping discomfort.',
  },
  {
    id: 'candor',
    label: 'Candor & Metaphor',
    headline: 'Rich, colorful, and unexpectedly human conversations.',
    description:
      'Not just silent nodding from across the screen. I reflect your story back in my own words, vivid parallels, and the occasional dad joke that dial down anxiety and help you see who you actually are.',
    bullets: [
      'Direct, candid feedback mixed with warmth and humor',
      'Concrete metaphors that make complex patterns click fast',
      'Collaborative pacing—you choose how deep and how long',
    ],
    ctaLabel: 'Explore Client Fit',
    ctaTo: '/v4/about',
    image: assetUrl('media/jonathan-seated.jpg'),
    alt: 'Jonathan Farr seated in a studio chair wearing plaid shirt and boots',
    caption: 'A therapist who sounds like a real human being—because he is.',
  },
  {
    id: 'autocross',
    label: 'At the Limit (Autocross)',
    headline: 'Grip vs. spinout: learning where your tires start to chirp.',
    description:
      'Everything—and everyone—has limits. Just before your tires lose grip, they tell you: they start to chirp. Knowing that limit isn’t weakness; it’s the exact awareness that keeps a driver out of the wall and actually gets you around the track faster.',
    bullets: [
      'Awareness of limits lets you set boundaries from within',
      'Stop redlining until burnout forces a crash',
      'Build sustainable speed, steadiness, and self-trust',
    ],
    ctaLabel: 'Book Free 15-Min Consult',
    ctaTo: '/v4/contact',
    image: assetUrl('media/autocross-car.jpg'),
    alt: 'Silver convertible #99 driven hard around autocross cones',
    caption: 'Finding the limit · Photo: Paul Buckley, IG @thepaulbuckley',
  },
] as const;

export const DEVORA_PRACTICE_METRICS = [
  {
    value: '12+ yrs',
    label: 'Professional Counseling Experience',
    detail: 'Massachusetts LMHC #10134 (licensed 2017) with over a decade in clinical practice.',
  },
  {
    value: '$225 / 55m',
    label: 'Transparent Private-Pay Sessions',
    detail: 'Monthly superbills provided plus instant Mentaya out-of-network eligibility checks.',
  },
  {
    value: 'Mon–Thu',
    label: 'Immediate Weekday Availability',
    detail: '100% online telehealth across Massachusetts without six-month waitlists.',
  },
  {
    value: '0% AI',
    label: 'Human Voice, Never Recorded',
    detail: 'No AI note-takers, no automated recordings, and every word on this site written by a human.',
  },
] as const;

export const DEVORA_POPULATION_ROWS = [
  {
    id: 'aviation',
    tag: 'Pilots · ATCS · Flight Attendants',
    title: 'Aviation Professionals',
    description:
      'Juggling stretches away from family and high-stakes stress while worried seeking care could affect your medical. Collaborative, transparent documentation informed by May 2026 FAA guidance.',
    image: assetUrl('media/saab-340.jpg'),
    alt: 'Red and silver Saab 340 turboprop aircraft on tarmac',
    to: '/v4/aviation-professionals',
    linkLabel: 'Aviation Briefing',
  },
  {
    id: 'performers',
    tag: 'Musicians · Actors · Broadcasters · Creatives',
    title: 'Performers & Creatives',
    description:
      'Fighting crippling stage fright, perfectionism, or the blank-mind panic of high-pressure performances—and ready to make mistakes part of playing rather than proof of failure.',
    image: assetUrl('media/piano-sheet-music.jpg'),
    alt: 'Open piano sheet music on an upright piano',
    to: '/v4/blog/promoted',
    linkLabel: 'Read “Promoted *”',
  },
  {
    id: 'leaders',
    tag: 'Managers · Executives · Athletes',
    title: 'Leaders & High-Stakes Performers',
    description:
      'Carrying a major launch on your shoulders while waiting to be “found out,” or still haunted by an unforgiving coach’s voice long after leaving the field.',
    image: assetUrl('media/studio-mic.jpg'),
    alt: 'Studio microphone in warm amber light',
    to: '/v4/services',
    linkLabel: 'How Sessions Work',
  },
  {
    id: 'academics',
    tag: 'University Students · PhD Candidates',
    title: 'Academics & Researchers',
    description:
      'Ten years in university housing taught me the toll of advisor friction, dissertation paralysis, and perfectionism disguised as rigor.',
    image: assetUrl('media/phd-books.jpg'),
    alt: 'Person holding a tall stack of encyclopedia volumes',
    to: '/v4/services',
    linkLabel: 'Explore Support',
  },
  {
    id: 'family-cycles',
    tag: 'Boundaries · Self-Authorship',
    title: 'Adult Children of Narcissistic Parents',
    description:
      'Untangling lifelong people-pleasing, guilt, and fear of abandonment so you can stop living inside someone else’s script and write your own.',
    image: assetUrl('media/red-seat-fenway.jpg'),
    alt: 'Single red seat standing out in a stadium section',
    to: '/v4/about',
    linkLabel: 'About Jonathan',
  },
] as const;
