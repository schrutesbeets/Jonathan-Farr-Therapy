import { useState, type CSSProperties } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Disc3,
  Mic,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  CLINICAL_FINGERPRINT,
  FAQS,
  IN_THE_ROOM_PILLARS,
  PRACTICE_CLARITY_METRICS,
  PRACTICE_CONFIG,
  THERAPY_MODALITIES,
  TIPPING_POINTS,
  V6_MEDIA,
} from '../data/siteContent';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { assetUrl } from '../../../lib/assetUrl';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { V6AutocrossConsole } from '../components/V6AutocrossConsole';
import { V6PopulationTabs } from '../components/V6PopulationTabs';
import { V6FaqAccordion } from '../components/V6FaqAccordion';
import { EditableText } from '../../../copy-editor/EditableText';
import {
  buildFaqSchema,
  buildPersonSchema,
  buildPracticeSchema,
  useV6RouteHead,
} from '../hooks/useV6RouteHead';
import type { V6OutletContext } from '../V6Layout';

export function HomePage() {
  const { ambientMotion } = useOutletContext<V6OutletContext>();
  const [vinylPaused, setVinylPaused] = useState(false);
  const isVinylPaused = vinylPaused || !ambientMotion;

  useV6RouteHead({
    title: 'Jonathan Farr Therapy — Online Imposter Syndrome Therapy (MA, CO & FL)',
    description:
      '100% telehealth therapy in Massachusetts (LMHC #10134), Colorado, and Florida for high-achievers spinning on the broken record of imposter syndrome—aviation pros, performers, leaders, and adult children of narcissistic parents.',
    canonicalPath: '/',
    schemas: [buildPracticeSchema(), buildPersonSchema(), buildFaqSchema(FAQS)],
  });

  return (
    <div>
      {/* Hero Section: 5-second differentiator + explicit Who / What / Where */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full"
            >
              <EditableText
                id="v6.home.hero.eyebrow"
                label="Home Hero · Eyebrow"
                route="/v6"
                singleLine
                defaultText={`ONLINE THERAPY FOR HIGH-ACHIEVERS · ${PRACTICE_CONFIG.licenseStatesShort} (LMHC #${PRACTICE_CONFIG.licenseNumber})`}
              />
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="heading-display font-bold tracking-tight text-[var(--ink-primary)]"
            >
              <EditableText
                id="v6.home.hero.lead"
                label="Home Hero · Headline Lead"
                route="/v6"
                singleLine
                defaultText="Your inner voice SUCKS."
              />{' '}
              <EditableText
                id="v6.home.hero.accent"
                label="Home Hero · Headline Accent"
                route="/v6"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="It’s time to change it."
              />
            </h1>

            <EditableText
              as="p"
              id="v6.home.hero.body"
              label="Home Hero · Body"
              route="/v6"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText="You’re actually good at what you do, but you struggle to believe it. I provide 100% online therapy in Massachusetts, Colorado, and Florida for high-achievers spinning on the broken record of imposter syndrome—aviation professionals, performers, leaders, PhD candidates, and adult children of narcissistic parents—so you can stop people-pleasing and live a life that actually belongs to you."
            />

            <div
              data-hero-enter=""
              style={{ '--stagger': 3 } as CSSProperties}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v6-btn-primary"
              >
                <EditableText
                  id="v6.home.hero.cta-primary"
                  label="Home Hero · Primary CTA"
                  route="/v6"
                  singleLine
                  interactive
                  defaultText="Schedule a Free, 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/v6/about" className="v6-btn-secondary">
                <EditableText
                  id="v6.home.hero.cta-secondary"
                  label="Home Hero · Secondary CTA"
                  route="/v6"
                  singleLine
                  interactive
                  defaultText="“I Was an Imposter, Too”"
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Portrait + Practice Spec Card */}
          <div className="lg:col-span-5 space-y-5">
            <div data-hero-enter="" style={{ '--stagger': 2 } as CSSProperties}>
              <V6MediaFigure
                media={V6_MEDIA.jonathanHero}
                priority="high"
                aspectClassName="aspect-[19/20]"
                showCaption={false}
              />
            </div>

            <aside
              aria-label="Practice Specifications"
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <EditableText
                  id="v6.home.spec.header"
                  label="Practice Spec · Header"
                  route="/v6"
                  singleLine
                  className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                  defaultText="PRACTICE SPEC // JFT-2026"
                />
                <EditableText
                  id="v6.home.spec.status"
                  label="Practice Spec · Status"
                  route="/v6"
                  singleLine
                  className="font-technical text-xs text-[var(--accent-signal)] font-semibold"
                  defaultText="OPEN · MON–THU"
                />
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Format
                  </dt>
                  <dd className="font-medium text-right">
                    100% Telehealth Only (Secure Video)
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Licensed In
                  </dt>
                  <dd className="font-medium text-right">
                    MA (#10134), CO &amp; FL · NH Soon
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Approach
                  </dt>
                  <dd className="font-medium text-right">
                    ACT, CBT, IFS &amp; Values-Based Care
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Rate
                  </dt>
                  <dd className="font-medium text-right">
                    ${PRACTICE_CONFIG.sessionFee} / {PRACTICE_CONFIG.sessionMinutes} min · Mentaya OON
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Openings
                  </dt>
                  <dd className="font-medium text-right">
                    Immediate · Mon–Thu
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Broken Record Band */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[20rem] sm:min-h-[26rem] overflow-hidden bg-[#071622]">
            <AmbientLoopVideo
              src={assetUrl('media/vinyl-spin.mp4')}
              poster={assetUrl('media/vinyl-turntable.jpg')}
              paused={isVinylPaused}
              ariaLabel="Vinyl record spinning on a turntable"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0f293d]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0f293d]/55"
            />
          </div>

          <div
            className="lg:col-span-6 flex flex-col justify-center space-y-6 py-14 sm:py-16 lg:py-20 reveal-on-scroll"
            style={{ paddingInline: 'clamp(1.5rem, 5vw, 4.5rem)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold">
                <Disc3 className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v6.home.vinyl.eyebrow"
                  label="Broken Record · Eyebrow"
                  route="/v6"
                  singleLine
                  defaultText="RPM 33⅓ // THE BROKEN RECORD"
                />
              </div>
              <button
                type="button"
                aria-pressed={isVinylPaused}
                onClick={() => setVinylPaused((prev) => !prev)}
                className="v6-segment-btn inline-flex items-center gap-1.5"
              >
                {isVinylPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Spin Vinyl</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Loop</span>
                  </>
                )}
              </button>
            </div>

            <EditableText
              as="h2"
              id="v6.home.vinyl.heading"
              label="Broken Record · Heading"
              route="/v6"
              className="heading-section font-bold text-white"
              defaultText="You’re never enough. Over and over again."
            />

            <EditableText
              as="p"
              id="v6.home.vinyl.p1"
              label="Broken Record · Paragraph 1"
              route="/v6"
              className="text-base sm:text-lg text-[var(--surface-dark-muted)] leading-relaxed max-w-xl"
              defaultText="Maybe it’s how much you make, how much you do, or how hard you work. Maybe it’s someone else telling you that. Maybe it’s your own inner voice. In any case, you’re suffering — either because you’re doing everything you can, or you’re struggling to do anything at all. And you feel like a failure."
            />

            <EditableText
              as="p"
              id="v6.home.vinyl.p2"
              label="Broken Record · Paragraph 2"
              route="/v6"
              className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-xl"
              defaultText="I help you turn your suffering into struggling—which leads to self-empathy, courage (even when you’re afraid), and healing."
            />
          </div>
        </div>
      </section>

      {/* Section 01: The Tipping Point (Each quadrant links to its dedicated specialty page) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <EditableText
              as="p"
              id="v6.home.tipping.eyebrow"
              label="Tipping Point · Eyebrow"
              route="/v6"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="01 // THE TIPPING POINT"
            />
            <EditableText
              as="h2"
              id="v6.home.tipping.heading"
              label="Tipping Point · Heading"
              route="/v6"
              className="heading-section font-bold"
              defaultText="When the “a-ha” moment collides with the “oh, fuck” moment."
            />
            <EditableText
              as="p"
              id="v6.home.tipping.intro"
              label="Tipping Point · Intro"
              route="/v6"
              className="text-[var(--ink-secondary)]"
              defaultText="Nobody books a consult because Tuesday was mildly annoying. People reach out when the quiet dread hits a wall—pick the room that sounds most like yours:"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {TIPPING_POINTS.map((item, idx) => (
              <article
                key={item.id}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between reveal-on-scroll"
              >
                <V6MediaFigure
                  media={item.media}
                  aspectClassName="aspect-[16/9]"
                  showCaption={false}
                  flush
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <EditableText
                      as="p"
                      id={`v6.home.tipping.${item.id}.category`}
                      label={`Tipping Point (${item.id}) · Category`}
                      route="/v6"
                      singleLine
                      className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                      defaultText={item.category}
                    />
                    <EditableText
                      as="p"
                      id={`v6.home.tipping.${item.id}.quote`}
                      label={`Tipping Point (${item.id}) · Quote`}
                      route="/v6"
                      className="text-base sm:text-lg font-medium leading-snug text-[var(--ink-primary)]"
                      defaultText={item.quote}
                    />
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
                    <p className="text-xs font-technical text-[var(--ink-secondary)]">
                      →{' '}
                      <EditableText
                        id={`v6.home.tipping.${item.id}.context`}
                        label={`Tipping Point (${item.id}) · Context`}
                        route="/v6"
                        defaultText={item.context}
                      />
                    </p>
                    <Link
                      to={item.ctaTo}
                      className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--accent-signal)] hover:underline"
                    >
                      <EditableText
                        id={`v6.home.tipping.${item.id}.cta`}
                        label={`Tipping Point (${item.id}) · CTA`}
                        route="/v6"
                        singleLine
                        interactive
                        defaultText={item.ctaLabel}
                      />
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: The Autocross Line */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container">
          <V6AutocrossConsole />
        </div>
      </section>

      {/* Section 03: Premium-Fee Trust Balance & Private-Pay Clarity */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <EditableText
                as="p"
                id="v6.home.clarity.eyebrow"
                label="Clarity Metrics · Eyebrow"
                route="/v6"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="03 // WHY PAY PRIVATE-PAY?"
              />
              <EditableText
                as="h2"
                id="v6.home.clarity.heading"
                label="Clarity Metrics · Heading"
                route="/v6"
                className="heading-section font-bold"
                defaultText="The only people in the room (virtual though it may be) should be you and me."
              />
            </div>

            <Link to="/v6/services" className="v6-btn-secondary">
              <EditableText
                id="v6.home.clarity.cta"
                label="Clarity Metrics · CTA"
                route="/v6"
                singleLine
                interactive
                defaultText="See Rates & Mentaya OON Checker"
              />
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-stretch">
            <div className="lg:col-span-5 reveal-on-scroll">
              <V6MediaFigure
                media={V6_MEDIA.jonathanGlasses}
                aspectClassName="aspect-[4/5]"
                showCaption={false}
                className="h-full"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-center">
              {PRACTICE_CLARITY_METRICS.map((metric, idx) => (
                <article
                  key={metric.id}
                  style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                  className="v6-stat-card space-y-2 reveal-on-scroll"
                >
                  <EditableText
                    as="p"
                    id={`v6.home.clarity.${metric.id}.value`}
                    label={`Clarity Metric (${metric.id}) · Value`}
                    route="/v6"
                    singleLine
                    className="text-3xl sm:text-4xl font-editorial font-bold text-[var(--accent-signal)]"
                    defaultText={metric.value}
                  />
                  <EditableText
                    as="p"
                    id={`v6.home.clarity.${metric.id}.label`}
                    label={`Clarity Metric (${metric.id}) · Label`}
                    route="/v6"
                    singleLine
                    className="font-semibold text-base text-[var(--ink-primary)]"
                    defaultText={metric.label}
                  />
                  <EditableText
                    as="p"
                    id={`v6.home.clarity.${metric.id}.detail`}
                    label={`Clarity Metric (${metric.id}) · Detail`}
                    route="/v6"
                    className="text-sm text-[var(--ink-secondary)] leading-relaxed"
                    defaultText={metric.detail}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Clinical Fingerprint + How I Do Therapy */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <EditableText
              as="p"
              id="v6.home.room.eyebrow"
              label="In the Room · Eyebrow"
              route="/v6"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="04 // CLINICAL FINGERPRINT: WHY ME, NOT JUST WHO I SERVE"
            />
            <EditableText
              as="h2"
              id="v6.home.room.heading"
              label="In the Room · Heading"
              route="/v6"
              className="heading-section font-bold"
              defaultText="Plenty of therapists treat imposter syndrome. Here’s what’s different in this room."
            />
          </div>

          {/* Explicit Niche vs. Clinical Fingerprint Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap reveal-on-scroll">
            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-7 space-y-2.5">
              <p className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)] font-semibold">
                WHO I HELP // THE NICHE
              </p>
              <EditableText
                as="p"
                id="v6.home.fingerprint.niche"
                label="Clinical Fingerprint · Niche"
                route="/v6"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText={CLINICAL_FINGERPRINT.niche}
              />
            </div>

            <div className="ds-card border-[var(--surface-dark)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 sm:p-7 space-y-2.5">
              <p className="font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold">
                WHY JONATHAN // CLINICAL FINGERPRINT
              </p>
              <EditableText
                as="p"
                id="v6.home.fingerprint.core"
                label="Clinical Fingerprint · Core Differentiator"
                route="/v6"
                className="text-sm sm:text-base text-white leading-relaxed font-medium"
                defaultText={CLINICAL_FINGERPRINT.fingerprint}
              />
            </div>
          </div>

          {/* 5 Contrarian Clinical Beliefs */}
          <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 space-y-6 reveal-on-scroll">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
              <h3 className="text-xl sm:text-2xl font-bold">
                Five things I believe about therapy that most websites won’t say aloud.
              </h3>
              <span className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)] font-semibold">
                NO BLANK NODDING
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CLINICAL_FINGERPRINT.contrarianBeliefs.map((item, idx) => (
                <div key={item.id} className="space-y-2">
                  <p className="font-technical text-xs text-[var(--accent-signal)] font-bold">
                    0{idx + 1}
                  </p>
                  <EditableText
                    as="h4"
                    id={`v6.home.belief.${item.id}.title`}
                    label={`Clinical Belief (${item.id}) · Statement`}
                    route="/v6"
                    className="text-base font-bold text-[var(--ink-primary)] leading-snug"
                    defaultText={item.belief}
                  />
                  <EditableText
                    as="p"
                    id={`v6.home.belief.${item.id}.detail`}
                    label={`Clinical Belief (${item.id}) · Explanation`}
                    route="/v6"
                    className="text-sm text-[var(--ink-secondary)] leading-relaxed"
                    defaultText={item.whyItMatters}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Values & Colorful Reflection Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {IN_THE_ROOM_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="v6-pillar-card ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 space-y-4 reveal-on-scroll"
              >
                <div className="flex items-center justify-between font-technical text-xs font-semibold text-[var(--accent-signal)] border-b border-[var(--border-hairline)] pb-3">
                  <EditableText
                    id={`v6.home.room.pillar.${pillar.index}.label`}
                    label={`Pillar ${pillar.index} · Label`}
                    route="/v6"
                    singleLine
                    defaultText={pillar.label}
                  />
                  <span>{pillar.index}</span>
                </div>
                <EditableText
                  as="h3"
                  id={`v6.home.room.pillar.${pillar.index}.title`}
                  label={`Pillar ${pillar.index} · Title`}
                  route="/v6"
                  className="text-2xl font-bold"
                  defaultText={pillar.title}
                />
                <EditableText
                  as="p"
                  id={`v6.home.room.pillar.${pillar.index}.description`}
                  label={`Pillar ${pillar.index} · Description`}
                  route="/v6"
                  className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                  defaultText={pillar.description}
                />
              </article>
            ))}
          </div>

          {/* Plain-English Named Methods (ACT, CBT, IFS, PC) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal-on-scroll">
            {THERAPY_MODALITIES.map((mod) => (
              <div
                key={mod.code}
                className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-5 space-y-2"
              >
                <EditableText
                  id={`v6.home.modality.${mod.code}.code`}
                  label={`Modality (${mod.code}) · Code`}
                  route="/v6"
                  singleLine
                  className="inline-block font-technical text-xs font-bold uppercase tracking-widest text-[var(--accent-signal)]"
                  defaultText={mod.code}
                />
                <EditableText
                  as="h3"
                  id={`v6.home.modality.${mod.code}.name`}
                  label={`Modality (${mod.code}) · Name`}
                  route="/v6"
                  singleLine
                  className="text-lg font-bold"
                  defaultText={mod.name}
                />
                <EditableText
                  as="p"
                  id={`v6.home.modality.${mod.code}.summary`}
                  label={`Modality (${mod.code}) · Summary`}
                  route="/v6"
                  className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed"
                  defaultText={mod.summary}
                />
              </div>
            ))}
          </div>

          {/* Podcast Clip Preview Card */}
          <div className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] grid grid-cols-1 lg:grid-cols-12 items-stretch reveal-on-scroll">
            <div className="lg:col-span-5 relative min-h-[16rem]">
              <V6MediaFigure
                media={V6_MEDIA.studioMic}
                aspectClassName="aspect-[16/10] lg:h-full"
                showCaption={false}
                flush
                className="h-full"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold">
                  <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>IN-THE-ROOM PREVIEW // PODCAST CLIP</span>
                </span>
                <span className="inline-flex items-center gap-1 font-technical text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/25 text-white/85">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Coming Soon</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Hear how I actually sound in session before you ever book.
              </h3>

              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed">
                Short-form clips from a recent podcast conversation will live here soon—so you can tell in 30 seconds whether my metaphor-heavy, plainspoken style clicks for you.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link to="/v6/about" className="v6-btn-light">
                  <span>See Who I Work Best With</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Specialized Populations (linked to 4 dedicated routes) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <EditableText
                as="p"
                id="v6.home.populations.eyebrow"
                label="Populations · Eyebrow"
                route="/v6"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="05 // SPECIALTY & MICRO-NICHE PAGES"
              />
              <EditableText
                as="h2"
                id="v6.home.populations.heading"
                label="Populations · Heading"
                route="/v6"
                className="heading-section font-bold"
                defaultText="Built for people under constant pressure to perform."
              />
            </div>
            <Link
              to="/v6/aviation-professionals"
              className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--accent-signal)] hover:underline"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Explore Aviation Briefing →</span>
            </Link>
          </div>

          <V6PopulationTabs />
        </div>
      </section>

      {/* Section 06: Writing & Notes Preview */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <EditableText
                as="p"
                id="v6.home.writing.eyebrow"
                label="Home Writing · Eyebrow"
                route="/v6"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="06 // WRITING & NOTES"
              />
              <EditableText
                as="h2"
                id="v6.home.writing.heading"
                label="Home Writing · Heading"
                route="/v6"
                className="heading-section font-bold"
                defaultText="Real stories about mistakes, arguments, and getting unstuck."
              />
            </div>
            <Link to="/v6/blog" className="v6-btn-secondary">
              <span>View All Writing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {BLOG_POSTS.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/v6/blog/${post.slug}`}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="group ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-bg)] flex flex-col justify-between no-underline text-[var(--ink-primary)] hover:border-[var(--accent-signal)] transition-colors reveal-on-scroll"
              >
                <div className="overflow-hidden h-48 bg-[var(--surface-dark)]">
                  {post.coverVideo ? (
                    <AmbientLoopVideo
                      src={post.coverVideo}
                      poster={post.coverImage}
                      paused={!ambientMotion}
                      ariaLabel={post.coverAlt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={post.coverWidth}
                      height={post.coverHeight}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-technical text-[11px] uppercase tracking-wider font-semibold text-[var(--accent-signal)]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="text-xl font-bold leading-snug group-hover:text-[var(--accent-signal)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-technical uppercase tracking-wider font-semibold text-[var(--ink-primary)]">
                    <span>Read Essay</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07: Question-Driven FAQs (synced 1:1 with FAQPage JSON-LD schema) */}
      <section className="ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto reveal-on-scroll">
          <V6FaqAccordion
            items={FAQS}
            scope="home"
            route="/v6"
            headingId="v6-home-faq-heading"
            eyebrow="07 // STRAIGHT ANSWERS"
            headingText="Questions you’re probably asking before you book."
          />
        </div>
      </section>
    </div>
  );
}
