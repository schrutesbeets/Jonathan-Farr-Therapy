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
import { EditableText } from '../../../copy-editor/EditableText';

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
              <EditableText
                id="v1.home.hero.eyebrow"
                label="Home Hero · Eyebrow"
                route="/v1"
                singleLine
                defaultText="00 // ONLINE THERAPY IN MASSACHUSETTS"
              />
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="heading-display font-bold tracking-tight text-[var(--ink-primary)]"
            >
              <EditableText
                id="v1.home.hero.lead"
                label="Home Hero · Headline Lead"
                route="/v1"
                singleLine
                defaultText="You’re actually good at what you do."
              />{' '}
              <EditableText
                id="v1.home.hero.accent"
                label="Home Hero · Headline Accent"
                route="/v1"
                singleLine
                className="font-editorial italic font-normal text-[var(--ink-secondary)]"
                defaultText="You just struggle to believe it."
              />
            </h1>

            <EditableText
              as="p"
              id="v1.home.hero.body"
              label="Home Hero · Body"
              route="/v1"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText="I help high-achievers spinning on the broken record of imposter syndrome—especially those with narcissistic or abusive parents—stop cycles of people-pleasing and emerge into a life that truly belongs to them."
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
                className="v1-btn-primary"
              >
                <EditableText
                  id="v1.home.hero.cta-primary"
                  label="Home Hero · Primary CTA"
                  route="/v1"
                  singleLine
                  interactive
                  defaultText="Schedule a Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/v1/about" className="v1-btn-secondary">
                <EditableText
                  id="v1.home.hero.cta-secondary"
                  label="Home Hero · Secondary CTA"
                  route="/v1"
                  singleLine
                  interactive
                  defaultText="Why “I Was an Imposter, Too”"
                />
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
                  <EditableText
                    id="v1.home.vinyl.eyebrow"
                    label="Broken Record Strip · Eyebrow"
                    route="/v1"
                    singleLine
                    defaultText="RPM 33⅓ // BROKEN RECORD LOOP"
                  />
                </div>
                <EditableText
                  as="p"
                  id="v1.home.vinyl.headline"
                  label="Broken Record Strip · Headline"
                  route="/v1"
                  singleLine
                  className="text-sm font-semibold text-[var(--ink-primary)]"
                  defaultText="“You’re never enough.” Over and over again."
                />
                <EditableText
                  as="p"
                  id="v1.home.vinyl.body"
                  label="Broken Record Strip · Body"
                  route="/v1"
                  className="text-xs text-[var(--ink-secondary)] leading-relaxed"
                  defaultText="Whether you’re overworking to stay ahead or frozen at zero, we lift the needle and rewrite the groove."
                />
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
                    <EditableText
                      id="v1.home.vinyl.play"
                      label="Broken Record · Play Button"
                      route="/v1"
                      singleLine
                      interactive
                      defaultText="Spin Vinyl"
                    />
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <EditableText
                      id="v1.home.vinyl.pause"
                      label="Broken Record · Pause Button"
                      route="/v1"
                      singleLine
                      interactive
                      defaultText="Pause Loop"
                    />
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
                route="/v1"
              />
            </div>

            <aside
              aria-label="Practice Specifications"
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 sm:p-6 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <EditableText
                  id="v1.home.spec.title"
                  label="Practice Spec Card · Title"
                  route="/v1"
                  singleLine
                  className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                  defaultText="PRACTICE SPEC // JFT-2026"
                />
                <EditableText
                  id="v1.home.spec.status"
                  label="Practice Spec Card · Status"
                  route="/v1"
                  singleLine
                  className="font-technical text-xs text-[var(--accent-signal)] font-medium"
                  defaultText="ACTIVE"
                />
              </div>

              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <EditableText
                    as="dt"
                    id="v1.home.spec.format.label"
                    label="Practice Spec · Format Label"
                    route="/v1"
                    singleLine
                    className="font-technical text-xs uppercase text-[var(--ink-muted)]"
                    defaultText="Format"
                  />
                  <EditableText
                    as="dd"
                    id="v1.home.spec.format.value"
                    label="Practice Spec · Format Value"
                    route="/v1"
                    singleLine
                    className="font-medium text-right"
                    defaultText="100% Virtual (MA Telehealth)"
                  />
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <EditableText
                    as="dt"
                    id="v1.home.spec.cadence.label"
                    label="Practice Spec · Cadence Label"
                    route="/v1"
                    singleLine
                    className="font-technical text-xs uppercase text-[var(--ink-muted)]"
                    defaultText="Session Cadence"
                  />
                  <EditableText
                    as="dd"
                    id="v1.home.spec.cadence.value"
                    label="Practice Spec · Cadence Value"
                    route="/v1"
                    singleLine
                    className="font-medium text-right"
                    defaultText="55-Minute Individual"
                  />
                </div>
                <div className="flex justify-between py-1 border-b border-[var(--border-hairline)]">
                  <EditableText
                    as="dt"
                    id="v1.home.spec.rate.label"
                    label="Practice Spec · Rate Label"
                    route="/v1"
                    singleLine
                    className="font-technical text-xs uppercase text-[var(--ink-muted)]"
                    defaultText="Standard Rate"
                  />
                  <EditableText
                    as="dd"
                    id="v1.home.spec.rate.value"
                    label="Practice Spec · Rate Value"
                    route="/v1"
                    singleLine
                    className="font-medium text-right"
                    defaultText={`$${PRACTICE_CONFIG.sessionFee} · Superbills & Mentaya OON`}
                  />
                </div>
                <div className="flex justify-between py-1">
                  <EditableText
                    as="dt"
                    id="v1.home.spec.openings.label"
                    label="Practice Spec · Openings Label"
                    route="/v1"
                    singleLine
                    className="font-technical text-xs uppercase text-[var(--ink-muted)]"
                    defaultText="Openings"
                  />
                  <EditableText
                    as="dd"
                    id="v1.home.spec.openings.value"
                    label="Practice Spec · Openings Value"
                    route="/v1"
                    singleLine
                    className="font-medium text-right"
                    defaultText="Immediate · Mon–Thu"
                  />
                </div>
              </dl>

              <EditableText
                as="blockquote"
                id="v1.home.spec.quote"
                label="Practice Spec · Quote"
                route="/v1"
                className="pt-2 border-t border-[var(--border-hairline)] text-xs text-[var(--ink-secondary)] italic"
                defaultText="“Pressure doesn’t just make diamonds. It cracks them, too.”"
              />
            </aside>
          </div>
        </div>
      </section>

      {/* Section 01: The Tipping Point (Filterable Scenarios + Photos) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal-on-scroll">
            <div className="max-w-3xl space-y-3">
              <EditableText
                as="p"
                id="v1.home.tipping.eyebrow"
                label="Tipping Point · Eyebrow"
                route="/v1"
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
                defaultText="01 // THE TIPPING POINT"
              />
              <EditableText
                as="h2"
                id="v1.home.tipping.heading"
                label="Tipping Point · Heading"
                route="/v1"
                className="heading-section font-bold"
                defaultText="When the “a-ha” moment collides with the “oh, fuck” moment."
              />
              <EditableText
                as="p"
                id="v1.home.tipping.body"
                label="Tipping Point · Body"
                route="/v1"
                className="text-[var(--ink-secondary)]"
                defaultText="Most people don’t book a therapy consultation when things are mildly annoying. They reach out when a familiar pattern finally hits the wall:"
              />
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
                    <EditableText
                      id={`v1.home.tipping.filter.${filter.key}`}
                      label={`Tipping Point · Filter (${filter.label})`}
                      route="/v1"
                      singleLine
                      interactive
                      defaultText={filter.label}
                    />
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
                  route="/v1"
                />

                <div className="space-y-3">
                  <EditableText
                    as="p"
                    id={`v1.home.tipping.${item.id}.category`}
                    label={`Tipping Point (${item.id}) · Category`}
                    route="/v1"
                    singleLine
                    className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                    defaultText={item.category}
                  />
                  <EditableText
                    as="p"
                    id={`v1.home.tipping.${item.id}.quote`}
                    label={`Tipping Point (${item.id}) · Quote`}
                    route="/v1"
                    className="text-base sm:text-lg font-medium leading-snug"
                    defaultText={item.quote}
                  />
                </div>

                <EditableText
                  as="p"
                  id={`v1.home.tipping.${item.id}.context`}
                  label={`Tipping Point (${item.id}) · Context`}
                  route="/v1"
                  className="text-xs font-technical text-[var(--ink-secondary)] pt-3 border-t border-[var(--border-hairline)]"
                  defaultText={`→ ${item.context}`}
                />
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
            <EditableText
              as="p"
              id="v1.home.pillars.eyebrow"
              label="Why Private Pay · Eyebrow"
              route="/v1"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
              defaultText="03 // WHY STEP OUTSIDE INSURANCE PANELS"
            />
            <EditableText
              as="h2"
              id="v1.home.pillars.heading"
              label="Why Private Pay · Heading"
              route="/v1"
              className="heading-section font-bold"
              defaultText="What you get here that an in-network checklist won’t give you."
            />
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
                  <EditableText
                    id={`v1.home.pillar.${idx}.label`}
                    label={`Pillar ${pillar.index} · Tag`}
                    route="/v1"
                    singleLine
                    defaultText={pillar.label}
                  />
                </div>
                <EditableText
                  as="h3"
                  id={`v1.home.pillar.${idx}.title`}
                  label={`Pillar ${pillar.index} · Title`}
                  route="/v1"
                  className="text-xl font-bold"
                  defaultText={pillar.title}
                />
                <EditableText
                  as="p"
                  id={`v1.home.pillar.${idx}.description`}
                  label={`Pillar ${pillar.index} · Description`}
                  route="/v1"
                  className="text-sm text-[var(--ink-secondary)] leading-relaxed"
                  defaultText={pillar.description}
                />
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
                route="/v1"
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
                route="/v1"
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
              <EditableText
                as="p"
                id="v1.home.populations.eyebrow"
                label="Populations · Eyebrow"
                route="/v1"
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
                defaultText="04 // SPECIALIZED POPULATIONS"
              />
              <EditableText
                as="h2"
                id="v1.home.populations.heading"
                label="Populations · Heading"
                route="/v1"
                className="heading-section font-bold"
                defaultText="Built for people under high performance pressure."
              />
            </div>
            <Link
              to="/v1/aviation-professionals"
              className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider text-[var(--accent-signal)] hover:underline"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v1.home.populations.aviation-link"
                label="Populations · Aviation Link"
                route="/v1"
                singleLine
                interactive
                defaultText="Explore Dedicated Aviation Briefing →"
              />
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
            scope="home"
            route="/v1"
            eyebrow="05 // CANDID ANSWERS TO REAL HESITATIONS"
            headingText="What you’re probably wondering before you book."
          />
        </div>
      </section>
    </div>
  );
}
