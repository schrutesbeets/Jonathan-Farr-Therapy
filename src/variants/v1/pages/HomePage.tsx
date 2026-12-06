import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Disc3, Pause, Play } from 'lucide-react';
import {
  CORE_VALUE_PILLARS,
  FAQS,
  PRACTICE_CONFIG,
  TIPPING_POINTS,
  V1_MEDIA,
  type TippingPointFilter,
} from '../data/siteContent';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { assetUrl } from '../../../lib/assetUrl';
import { V1MediaFigure } from '../components/V1MediaLightbox';
import { V1AutocrossConsole } from '../components/V1AutocrossConsole';
import { V1PopulationTabs } from '../components/V1PopulationTabs';
import { V1FaqAccordion } from '../components/V1FaqAccordion';

const TIPPING_FILTERS: Array<{ key: TippingPointFilter; label: string }> = [
  { key: 'all', label: 'ALL [04]' },
  { key: 'career', label: 'CAREER' },
  { key: 'family', label: 'FAMILY' },
  { key: 'aviation', label: 'AVIATION' },
  { key: 'performers', label: 'PERFORMERS' },
];

export function HomePage() {
  const [vinylPaused, setVinylPaused] = useState(false);
  const [tippingFilter, setTippingFilter] = useState<TippingPointFilter>('all');

  const visibleTippingPoints =
    tippingFilter === 'all'
      ? TIPPING_POINTS
      : TIPPING_POINTS.filter((item) => item.filterKey === tippingFilter);

  const tippingGallery = TIPPING_POINTS.map((item) => item.media);

  return (
    <div>
      {/* Hero Section — Target 5-second impression: "This guy's different." */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 rounded-sm"
            >
              <span>00 // ONLINE THERAPY IN MASSACHUSETTS</span>
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="heading-display font-bold tracking-tight text-[var(--ink-primary)]"
            >
              You’re actually good at what you do.{' '}
              <span className="font-editorial italic font-normal text-[var(--ink-secondary)]">
                You just struggle to believe it.
              </span>
            </h1>

            <p
              data-hero-enter=""
              style={{ '--stagger': 2 } as CSSProperties}
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
            >
              I help high-achievers spinning on the broken record of imposter
              syndrome—especially those with narcissistic or abusive parents—stop
              cycles of people-pleasing and emerge into a life that truly belongs
              to them.
            </p>

            <div
              data-hero-enter=""
              style={{ '--stagger': 3 } as CSSProperties}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v1-btn-primary"
              >
                <span>Schedule a Free 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/v1/about" className="v1-btn-secondary">
                <span>Why “I Was an Imposter, Too”</span>
              </Link>
            </div>

            {/* Braun Audio-Deck Telemetry Strip: Broken Record Loop */}
            <div
              data-hero-enter=""
              style={{ '--stagger': 4 } as CSSProperties}
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="w-24 sm:w-28 aspect-square shrink-0 overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-dark)]">
                <AmbientLoopVideo
                  src={assetUrl('media/vinyl-spin.mp4')}
                  poster={assetUrl('media/vinyl-turntable.jpg')}
                  paused={vinylPaused}
                  ariaLabel="Vinyl record spinning on a turntable"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2 font-technical text-[11px] uppercase tracking-widest text-[var(--accent-signal)]">
                  <Disc3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>RPM 33⅓ // BROKEN RECORD LOOP</span>
                </div>
                <p className="text-sm font-semibold text-[var(--ink-primary)]">
                  “You’re never enough.” Over and over again.
                </p>
                <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                  Whether you’re overworking to stay ahead or frozen at zero, we
                  lift the needle and rewrite the groove.
                </p>
              </div>

              <button
                type="button"
                aria-pressed={vinylPaused}
                onClick={() => setVinylPaused((prev) => !prev)}
                className="v1-filter-pill inline-flex items-center gap-1.5 shrink-0"
              >
                {vinylPaused ? (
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
          </div>

          {/* Right Column: Jonathan Hero Portrait + Practice Spec Card */}
          <div className="lg:col-span-5 space-y-5">
            <div data-hero-enter="" style={{ '--stagger': 2 } as CSSProperties}>
              <V1MediaFigure
                media={V1_MEDIA.jonathanHero}
                gallery={[V1_MEDIA.jonathanHero, V1_MEDIA.jonathanSeated]}
                priority="high"
                aspectClassName="aspect-[4/5]"
              />
            </div>

            <aside
              aria-label="Practice Specifications"
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <span className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  PRACTICE SPEC // JFT-2026
                </span>
                <span className="font-technical text-xs text-[var(--accent-signal)] font-medium">
                  ACTIVE
                </span>
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Format
                  </dt>
                  <dd className="font-medium text-right">
                    100% Virtual (MA Telehealth)
                  </dd>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Session Cadence
                  </dt>
                  <dd className="font-medium text-right">
                    55-Minute Individual
                  </dd>
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Standard Rate
                  </dt>
                  <dd className="font-medium text-right">
                    ${PRACTICE_CONFIG.sessionFee} · Superbills &amp; Mentaya OON
                  </dd>
                </div>
                <div className="flex justify-between py-1">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Openings
                  </dt>
                  <dd className="font-medium text-right">
                    Immediate · Mon–Thu
                  </dd>
                </div>
              </dl>

              <blockquote className="pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] italic">
                “Pressure doesn’t just make diamonds. It cracks them, too.”
              </blockquote>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 01: The Tipping Point (Filterable Scenarios + Photos) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal-on-scroll">
            <div className="max-w-3xl space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                01 // THE TIPPING POINT
              </p>
              <h2 className="heading-section font-bold">
                When the “a-ha” moment collides with the “oh, fuck” moment.
              </h2>
              <p className="text-[var(--ink-secondary)]">
                Most people don’t book a therapy consultation when things are
                mildly annoying. They reach out when a familiar pattern finally
                hits the wall:
              </p>
            </div>

            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter tipping point scenarios"
            >
              {TIPPING_FILTERS.map((filter) => {
                const isActive = tippingFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setTippingFilter(filter.key)}
                    className={`v1-filter-pill ${isActive ? 'is-active' : ''}`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 ${
              visibleTippingPoints.length > 1 ? 'md:grid-cols-2' : ''
            } ds-grid-gap`}
          >
            {visibleTippingPoints.map((item, idx) => (
              <article
                key={item.id}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 flex flex-col justify-between gap-5 reveal-on-scroll"
              >
                <V1MediaFigure
                  media={item.media}
                  gallery={tippingGallery}
                  aspectClassName="aspect-[16/9]"
                  showCaption={false}
                />

                <div className="space-y-3">
                  <p className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                    {item.category}
                  </p>
                  <p className="text-base sm:text-lg font-medium leading-snug">
                    {item.quote}
                  </p>
                </div>

                <p className="text-xs font-technical text-[var(--ink-secondary)] pt-3 border-t border-[var(--border-hairline)]">
                  → {item.context}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: The Autocross Metaphor (Interactive Grip vs. Spinout Telemetry Console) */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container">
          <V1AutocrossConsole />
        </div>
      </section>

      {/* Section 03: Why Private-Pay / Value Proposition + Ethos Visual Strip */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
              03 // WHY STEP OUTSIDE INSURANCE PANELS
            </p>
            <h2 className="heading-section font-bold">
              What you get here that an in-network checklist won’t give you.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {CORE_VALUE_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="v1-pillar-card ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 space-y-4 reveal-on-scroll"
              >
                <div className="flex items-center justify-between font-technical text-xs text-[var(--ink-muted)] border-b border-[var(--border-hairline)] pb-3">
                  <span>PILLAR {pillar.index}</span>
                  <span>{pillar.label}</span>
                </div>
                <h3 className="text-xl font-bold">{pillar.title}</h3>
                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          {/* 2-Photo Editorial Strip: Zero Waiting-Room Clichés */}
          <div className="grid grid-cols-1 md:grid-cols-12 ds-grid-gap items-stretch pt-2">
            <div
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="md:col-span-5 reveal-on-scroll v1-scroll-media"
            >
              <V1MediaFigure
                media={V1_MEDIA.jonathanSeated}
                gallery={[V1_MEDIA.jonathanSeated, V1_MEDIA.obanSunset]}
                aspectClassName="aspect-[4/3]"
              />
            </div>
            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="md:col-span-7 reveal-on-scroll v1-scroll-media"
            >
              <V1MediaFigure
                media={V1_MEDIA.obanSunset}
                gallery={[V1_MEDIA.jonathanSeated, V1_MEDIA.obanSunset]}
                aspectClassName="aspect-[16/9]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Populations Served (Accessible Tabs with Scroll Fade & Photography) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                04 // SPECIALIZED POPULATIONS
              </p>
              <h2 className="heading-section font-bold">
                Built for people under high performance pressure.
              </h2>
            </div>
            <Link
              to="/v1/aviation-professionals"
              className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider text-[var(--accent-signal)] hover:underline"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Explore Dedicated Aviation Briefing →</span>
            </Link>
          </div>

          <V1PopulationTabs />
        </div>
      </section>

      {/* Section 05: Addressing Primary Hesitations (Smooth Non-Exclusive Accordion + Expand All) */}
      <section className="ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto reveal-on-scroll">
          <V1FaqAccordion
            items={FAQS}
            headingId="v1-home-faq-heading"
            eyebrow="05 // CANDID ANSWERS TO REAL HESITATIONS"
            headingText="What you’re probably wondering before you book."
          />
        </div>
      </section>
    </div>
  );
}
