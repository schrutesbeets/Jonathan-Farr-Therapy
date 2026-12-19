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
  FAQS,
  IN_THE_ROOM_PILLARS,
  PRACTICE_CLARITY_METRICS,
  PRACTICE_CONFIG,
  THERAPY_MODALITIES,
  TIPPING_POINTS,
  V5_MEDIA,
} from '../data/siteContent';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import { assetUrl } from '../../../lib/assetUrl';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { V5AutocrossConsole } from '../components/V5AutocrossConsole';
import { V5PopulationTabs } from '../components/V5PopulationTabs';
import { V5FaqAccordion } from '../components/V5FaqAccordion';
import type { V5OutletContext } from '../V5Layout';

export function HomePage() {
  const { ambientMotion } = useOutletContext<V5OutletContext>();
  const [vinylPaused, setVinylPaused] = useState(false);
  const isVinylPaused = vinylPaused || !ambientMotion;

  return (
    <div>
      {/* Hero Section: First impression leads with "Your inner voice sucks. It's time to change it." */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full"
            >
              <span>
                00 // TELEHEALTH-ONLY THERAPY · {PRACTICE_CONFIG.licenseStatesShort} (NH COMING SOON)
              </span>
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="heading-display font-bold tracking-tight text-[var(--ink-primary)]"
            >
              Your inner voice sucks.{' '}
              <span className="font-editorial italic font-normal text-[var(--accent-signal)]">
                It’s time to change it.
              </span>
            </h1>

            <p
              data-hero-enter=""
              style={{ '--stagger': 2 } as CSSProperties}
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
            >
              You’re actually good at what you do—you just struggle to believe
              it. I offer 100% telehealth-only therapy for high-achievers
              spinning on the broken record of imposter syndrome—especially
              those with narcissistic or abusive parents—so you can stop cycles
              of people-pleasing and emerge into a life that truly belongs to
              you.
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
                className="v5-btn-primary"
              >
                <span>Schedule a Free 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/v5/about" className="v5-btn-secondary">
                <span>Why “I Was an Imposter, Too”</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Attached Hero Portrait (cropped) + Telehealth Practice Spec Card */}
          <div className="lg:col-span-5 space-y-5">
            <div data-hero-enter="" style={{ '--stagger': 2 } as CSSProperties}>
              <V5MediaFigure
                media={V5_MEDIA.jonathanHero}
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
                <span className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                  PRACTICE SPEC // JFT-2026
                </span>
                <span className="font-technical text-xs text-[var(--accent-signal)] font-semibold">
                  ACTIVE · TELEHEALTH ONLY
                </span>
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
                    States Licensed
                  </dt>
                  <dd className="font-medium text-right">
                    {PRACTICE_CONFIG.licenseStatesShort} · NH Coming Soon
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Session Cadence
                  </dt>
                  <dd className="font-medium text-right">
                    {PRACTICE_CONFIG.sessionMinutes}-Minute Individual
                  </dd>
                </div>
                <div className="flex justify-between gap-3 py-1 border-b border-[var(--border-hairline)]">
                  <dt className="font-technical text-xs uppercase text-[var(--ink-muted)]">
                    Standard Rate
                  </dt>
                  <dd className="font-medium text-right">
                    ${PRACTICE_CONFIG.sessionFee} · Superbills &amp; Mentaya OON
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

      {/* Expanded Broken Record Band (Edge-to-Edge Split inspired by V3 + V4 Midnight Navy) */}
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
                <span>RPM 33⅓ // THE BROKEN RECORD</span>
              </div>
              <button
                type="button"
                aria-pressed={isVinylPaused}
                onClick={() => setVinylPaused((prev) => !prev)}
                className="v5-segment-btn inline-flex items-center gap-1.5"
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

            <h2 className="heading-section font-bold text-white">
              “You’re never enough.” Over and over again.
            </h2>

            <p className="text-base sm:text-lg text-[var(--surface-dark-muted)] leading-relaxed max-w-xl">
              Maybe it’s how much you make, how much you do, or how hard you
              work. Maybe it’s someone else telling you that—or your own inner
              voice. Either way, you’re suffering: doing everything you can to
              stay ahead, or frozen and struggling to do anything at all.
            </p>

            <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-xl">
              Together, we lift the needle off the groove, question the hidden
              rules driving that loop, and rewrite what comes next.
            </p>
          </div>
        </div>
      </section>

      {/* Section 01: The Tipping Point (2x2 Quadrants, No Filter Buttons, Aviation Top-Left) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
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

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {TIPPING_POINTS.map((item, idx) => (
              <article
                key={item.id}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between reveal-on-scroll"
              >
                <V5MediaFigure
                  media={item.media}
                  aspectClassName="aspect-[16/9]"
                  showCaption={false}
                  flush
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                      {item.category}
                    </p>
                    <p className="text-base sm:text-lg font-medium leading-snug text-[var(--ink-primary)]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] space-y-3">
                    <p className="text-xs font-technical text-[var(--ink-secondary)]">
                      → {item.context}
                    </p>
                    {item.ctaTo && item.ctaLabel && (
                      <Link
                        to={item.ctaTo}
                        className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--accent-signal)] hover:underline"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: The Autocross Line (Grip-O-Meter Gray -> Green -> Yellow -> Red) */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container">
          <V5AutocrossConsole />
        </div>
      </section>

      {/* Section 03: Why Step Outside Insurance Panels (Transferred from V4 Clarity Metrics) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                03 // WHY STEP OUTSIDE INSURANCE PANELS
              </p>
              <h2 className="heading-section font-bold">
                Real clinical clarity. Zero insurance clutter.
              </h2>
            </div>

            <Link to="/v5/services" className="v5-btn-secondary">
              <span>Explore Rates &amp; OON Benefits</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-stretch">
            <div className="lg:col-span-5 reveal-on-scroll">
              <V5MediaFigure
                media={V5_MEDIA.jonathanGlasses}
                aspectClassName="aspect-[4/5]"
                showCaption={false}
                className="h-full"
              />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-center">
              {PRACTICE_CLARITY_METRICS.map((metric, idx) => (
                <article
                  key={metric.value}
                  style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                  className="v5-stat-card space-y-2 reveal-on-scroll"
                >
                  <p className="text-3xl sm:text-4xl font-editorial font-bold text-[var(--accent-signal)]">
                    {metric.value}
                  </p>
                  <p className="font-semibold text-base text-[var(--ink-primary)]">
                    {metric.label}
                  </p>
                  <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {metric.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: In the Room — Values-Aligned Clarity, Colorful Candid Reflection & Podcast Clip */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              04 // IN THE ROOM: HOW I DO THERAPY
            </p>
            <h2 className="heading-section font-bold">
              Values-aligned clarity, colorful reflection, and how we actually work together.
            </h2>
          </div>

          {/* Moved Pillars 2 & 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {IN_THE_ROOM_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.index}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="v5-pillar-card ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 space-y-4 reveal-on-scroll"
              >
                <div className="flex items-center justify-between font-technical text-xs font-semibold text-[var(--accent-signal)] border-b border-[var(--border-hairline)] pb-3">
                  <span>{pillar.label}</span>
                  <span>{pillar.index}</span>
                </div>
                <h3 className="text-2xl font-bold">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          {/* Modalities Strip: ACT, CBT, IFS, Person-Centered */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal-on-scroll">
            {THERAPY_MODALITIES.map((mod) => (
              <div
                key={mod.code}
                className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-5 space-y-2"
              >
                <span className="inline-block font-technical text-xs font-bold uppercase tracking-widest text-[var(--accent-signal)]">
                  {mod.code}
                </span>
                <h3 className="text-lg font-bold">{mod.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {mod.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Podcast Short-Form Clip Card (Ready for Embed) */}
          <div className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] grid grid-cols-1 lg:grid-cols-12 items-stretch reveal-on-scroll">
            <div className="lg:col-span-5 relative min-h-[16rem]">
              <V5MediaFigure
                media={V5_MEDIA.studioMic}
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
                  <span>IN-THE-ROOM PREVIEW // PODCAST CONVERSATION</span>
                </span>
                <span className="inline-flex items-center gap-1 font-technical text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/25 text-white/85">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>Short-Form Clip Coming Soon</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Hear what I’m actually like in the room before you ever book.
              </h3>

              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed">
                Short-form clips from a recently recorded podcast conversation
                will live right here soon—giving you an unfiltered look at how I
                blend ACT, CBT, IFS, and candid humor in real sessions.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link to="/v5/about" className="v5-btn-light">
                  <span>Explore My Approach &amp; Client Fit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Specialized Populations */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                05 // SPECIALIZED POPULATIONS
              </p>
              <h2 className="heading-section font-bold">
                Built for people under high performance pressure.
              </h2>
            </div>
            <Link
              to="/v5/aviation-professionals"
              className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--accent-signal)] hover:underline"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Explore Dedicated Aviation Briefing →</span>
            </Link>
          </div>

          <V5PopulationTabs />
        </div>
      </section>

      {/* Section 06: Writing & Notes Preview */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="max-w-2xl space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                06 // WRITING &amp; NOTES
              </p>
              <h2 className="heading-section font-bold">
                Essays on perfectionism, values, and courage.
              </h2>
            </div>
            <Link to="/v5/blog" className="v5-btn-secondary">
              <span>View All Writing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {BLOG_POSTS.map((post, idx) => (
              <Link
                key={post.slug}
                to={`/v5/blog/${post.slug}`}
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

      {/* Section 07: FAQs */}
      <section className="ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto reveal-on-scroll">
          <V5FaqAccordion
            items={FAQS}
            headingId="v5-home-faq-heading"
            eyebrow="07 // CANDID ANSWERS TO REAL HESITATIONS"
            headingText="What you’re probably wondering before you book."
          />
        </div>
      </section>
    </div>
  );
}
