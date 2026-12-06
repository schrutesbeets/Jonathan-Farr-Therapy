import { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  DEVORA_CHALLENGES,
  DEVORA_POPULATION_ROWS,
  DEVORA_PRACTICE_METRICS,
  PRACTICE_CONFIG,
  TIPPING_POINTS,
  V4_HOME_FAQS,
} from '../data/siteContent';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { DevoraLabel } from '../components/DevoraLabel';
import { DevoraApproachTabs } from '../components/DevoraApproachTabs';
import { DevoraFaqAccordion } from '../components/DevoraFaqAccordion';
import { DevoraColorFillText } from '../components/DevoraColorFillText';
import { AmbientLoopVideo } from '../../../components/AmbientLoopVideo';
import type { V4OutletContext } from '../V4Layout';
import { assetUrl } from '../../../lib/assetUrl';

export function HomePage() {
  const { ambientMotion, animStyle } = useOutletContext<V4OutletContext>();
  const [userPaused, setUserPaused] = useState(false);
  const [activeTippingIdx, setActiveTippingIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setUserPaused(true);
    }
  }, []);

  const isMotionPaused = userPaused || !ambientMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    if (isMotionPaused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [isMotionPaused]);

  const currentTipping = TIPPING_POINTS[activeTippingIdx];
  const featuredPost = BLOG_POSTS[0];
  const secondaryPosts = BLOG_POSTS.slice(1);

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Devora Inset Rounded Hero + Two-Card Bottom Showcase */}
      <section className="px-2 sm:px-3 pt-2 pb-10">
        <div className="devora-hero-frame ds-container">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <video
              ref={videoRef}
              src={assetUrl('media/vinyl-spin.mp4')}
              poster={assetUrl('media/vinyl-turntable.jpg')}
              autoPlay
              loop
              muted
              playsInline
              onCanPlay={() => {
                const video = videoRef.current;
                if (!video || isMotionPaused) return;
                video.defaultMuted = true;
                video.muted = true;
                video.play().catch(() => {});
              }}
              className="w-full h-full object-cover opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0, 19, 31, 0.72) 0%, rgba(16, 42, 58, 0.58) 46%, rgba(0, 19, 31, 0.9) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8 sm:pb-10 space-y-12">
            {/* Top Meta & Video Pause Control */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div data-blur-reveal="">
                <DevoraLabel
                  text="Online Across Massachusetts · LMHC #10134"
                  tone="dark"
                />
              </div>
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[var(--devora-navy)]/75 px-3.5 py-1.5 devora-meta text-xs text-white hover:border-white transition-colors cursor-pointer backdrop-blur-md"
              >
                {isMotionPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play backdrop</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause backdrop</span>
                  </>
                )}
              </button>
            </div>

            {/* Devora Asymmetric Headline + Right-Anchored Subcopy */}
            <div className="space-y-8">
              <div className="max-w-4xl space-y-6">
                <h1 data-blur-reveal="" className="devora-h1 text-white">
                  You’re actually good at what you do.
                </h1>
                <div data-blur-reveal="" className="flex flex-wrap gap-3">
                  <a
                    href={PRACTICE_CONFIG.introCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="devora-btn-white"
                  >
                    <span>Schedule Free 15-Min Consult</span>
                    <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
                  </a>
                  <Link to="/v4/services" className="devora-btn-outline-light">
                    <span>Explore Services</span>
                  </Link>
                </div>
              </div>

              <div className="flex justify-end">
                <p
                  data-blur-reveal=""
                  className="max-w-sm text-base sm:text-lg text-white/85 leading-relaxed"
                >
                  Online therapy for high-achievers spinning on the broken record
                  of imposter syndrome—aviation professionals, performers,
                  leaders, academics, and adult children of narcissistic parents.
                </p>
              </div>
            </div>

            {/* Devora Signature Bottom 2-Card Hero Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Left Gradient Card (Midnight Navy -> Burnt Umber) */}
              <div
                data-blur-reveal=""
                className="lg:col-span-5 devora-gradient-card p-1.5 flex flex-col justify-between"
              >
                <div className="p-4 sm:p-5 space-y-1.5">
                  <p className="devora-meta text-xs uppercase text-white/75">
                    Private-Pay Telehealth · Mon–Thu
                  </p>
                  <p className="devora-h5 text-white">
                    Immediate openings without insurance interference.
                  </p>
                </div>
                <div className="overflow-hidden rounded-[calc(var(--ds-card-radius,20px)-6px)] bg-[var(--devora-navy-deep)]">
                  <img
                    src={assetUrl('media/jonathan-hero.jpg')}
                    alt="Jonathan Farr, LMHC, smiling in a blue sweater and striped tie"
                    width={1066}
                    height={1600}
                    {...({ fetchpriority: 'high' } as Record<string, string>)}
                    className="w-full h-80 sm:h-96 object-cover object-[50%_16%]"
                  />
                </div>
              </div>

              {/* Right Warm Linen Card (White Linen #f4eee7) */}
              <div
                data-blur-reveal=""
                className="lg:col-span-7 rounded-[var(--ds-card-radius,20px)] border border-white/25 bg-[var(--devora-linen)] text-[var(--devora-ink)] p-6 sm:p-8 flex flex-col justify-between gap-8"
              >
                <blockquote className="devora-h4 text-[var(--devora-ink)]">
                  “You’re never enough. Over and over again—either doing
                  everything you can, or struggling to do anything at all. Let’s
                  change that inner voice.”
                </blockquote>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--devora-border)]">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={assetUrl('media/jonathan-glasses.jpg')}
                      alt="Jonathan Farr portrait"
                      width={1064}
                      height={1600}
                      className="w-12 h-12 rounded-full object-cover object-top border border-[var(--devora-border-strong)]"
                    />
                    <div>
                      <p className="font-semibold text-sm text-[var(--devora-ink)]">
                        {PRACTICE_CONFIG.clinician}
                      </p>
                      <p className="text-xs text-[var(--devora-ink-muted)]">
                        ${PRACTICE_CONFIG.sessionFee} / {PRACTICE_CONFIG.sessionMinutes} min ·{' '}
                        {PRACTICE_CONFIG.credentials}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/v4/about"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--devora-umber)] underline underline-offset-4 hover:text-[var(--devora-ink)]"
                  >
                    <span>Why “I Was an Imposter, Too”</span>
                    <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — The Challenges (Crisp White + Scroll-Scrubbed Color Fill + 3 Photo Cards) */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-12">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div data-scroll-reveal="">
              <DevoraLabel text="The Broken Record" align="center" />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Pressure doesn’t just make diamonds. It cracks them, too."
              className="devora-h2"
              animStyle={animStyle}
            />
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] max-w-2xl mx-auto"
            >
              You struggle to believe the proof of your own competence—leaving
              you exhausted by high-stakes expectations, perfectionism, or old
              family rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEVORA_CHALLENGES.map((card) => (
              <article
                key={card.id}
                data-scroll-reveal=""
                className="devora-challenge-card overflow-hidden ds-media-frame min-h-[26rem] flex flex-col justify-end bg-[var(--devora-navy-deep)]"
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="devora-challenge-media absolute inset-0 w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,19,31,0.12) 0%, rgba(0,19,31,0.48) 52%, rgba(0,19,31,0.92) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="devora-challenge-copy relative z-10 p-7 sm:p-8 space-y-2.5 text-white">
                  <h3 className="devora-h5 text-white">{card.title}</h3>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Core Approach (Midnight Navy + Accessible Tabbed Showcase) */}
      <section className="devora-band-navy ds-section">
        <div className="ds-container space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-scroll-reveal="" className="max-w-2xl space-y-4">
              <DevoraLabel text="Core Method" tone="dark" />
              <h2 className="devora-h2 text-[var(--devora-on-navy)]">
                Therapy that turns awareness into traction.
              </h2>
            </div>

            <div data-scroll-reveal="" className="max-w-md space-y-4">
              <p className="text-base text-[var(--devora-on-navy-muted)]">
                Combining ACT, IFS, CBT, and Person-Centered care with direct
                candor and vivid metaphors so you can set boundaries from within.
              </p>
              <Link to="/v4/services" className="devora-btn-white">
                <span>View Services &amp; Fees</span>
                <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div data-scroll-reveal="">
            <DevoraApproachTabs />
          </div>
        </div>
      </section>

      {/* SECTION 4 — Practice Snapshot (White 0.7fr Portrait + 1fr 2x2 Metrics Grid) */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl space-y-4">
              <div data-scroll-reveal="">
                <DevoraLabel text="Why Private Pay" />
              </div>
              <DevoraColorFillText
                as="h2"
                text="Real clinical clarity. Zero insurance clutter."
                className="devora-h2"
                animStyle={animStyle}
              />
            </div>
            <div data-scroll-reveal="">
              <Link to="/v4/about" className="devora-btn-primary">
                <span>About Jonathan</span>
                <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-stretch">
            <div className="lg:col-span-5">
              <figure
                data-image-reveal=""
                className="h-full overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
              >
                <img
                  src={assetUrl('media/jonathan-glasses.jpg')}
                  alt="Jonathan Farr portrait wearing clear-frame glasses"
                  width={1064}
                  height={1600}
                  loading="lazy"
                  className="w-full h-full min-h-[22rem] max-h-[34rem] object-cover object-top"
                />
              </figure>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-center">
              {DEVORA_PRACTICE_METRICS.map((metric) => (
                <article
                  key={metric.value}
                  data-scroll-reveal=""
                  className="devora-stat-card"
                >
                  <p className="devora-h3 text-[var(--devora-umber)] font-medium">
                    {metric.value}
                  </p>
                  <p className="font-semibold text-base text-[var(--devora-ink)]">
                    {metric.label}
                  </p>
                  <p className="text-sm text-[var(--devora-ink-muted)] leading-relaxed">
                    {metric.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Full-Bleed Atmospheric Tipping Points Switcher */}
      <section className="relative overflow-hidden bg-[var(--devora-navy-deep)] text-white ds-section">
        <img
          src={assetUrl('media/oban-sunset.jpg')}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(126deg, rgba(0, 19, 31, 0.88) 0%, rgba(16, 42, 58, 0.72) 60%, rgba(132, 55, 45, 0.45) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 ds-container space-y-14">
          <div
            data-scroll-reveal=""
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <DevoraLabel text="The Tipping Point · Why People Reach Out" tone="dark" />
            <div className="flex flex-wrap gap-2">
              {TIPPING_POINTS.map((tp, idx) => (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => setActiveTippingIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 devora-meta text-xs border transition-colors cursor-pointer ${
                    idx === activeTippingIdx
                      ? 'bg-white text-[var(--devora-navy)] border-white font-medium'
                      : 'border-white/30 text-white/80 hover:border-white hover:text-white'
                  }`}
                >
                  {tp.tag}
                </button>
              ))}
            </div>
          </div>

          <div
            key={currentTipping.id}
            className="devora-panel-animate max-w-4xl min-h-[12rem] space-y-4"
          >
            <blockquote className="devora-h3 text-white">
              {currentTipping.quote}
            </blockquote>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
              {currentTipping.subline}
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous tipping point"
                  onClick={() =>
                    setActiveTippingIdx(
                      (prev) =>
                        (prev - 1 + TIPPING_POINTS.length) %
                        TIPPING_POINTS.length,
                    )
                  }
                  className="w-10 h-10 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white hover:text-[var(--devora-navy)] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next tipping point"
                  onClick={() =>
                    setActiveTippingIdx(
                      (prev) => (prev + 1) % TIPPING_POINTS.length,
                    )
                  }
                  className="w-10 h-10 rounded-full border border-white/35 flex items-center justify-center text-white hover:bg-white hover:text-[var(--devora-navy)] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <span className="devora-meta text-xs text-white/75">
                0{activeTippingIdx + 1} / 0{TIPPING_POINTS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/20 pt-6">
              <div data-scroll-reveal="" className="devora-stat-card is-dark">
                <p className="devora-h4 text-white">100%</p>
                <p className="text-sm text-white/80">
                  Confidential 1×1 virtual telehealth across Massachusetts
                </p>
              </div>
              <div data-scroll-reveal="" className="devora-stat-card is-dark">
                <p className="devora-h4 text-white">Free 15m</p>
                <p className="text-sm text-white/80">
                  Introductory call to verify fit before spending ${PRACTICE_CONFIG.sessionFee}
                </p>
              </div>
              <div data-scroll-reveal="" className="devora-stat-card is-dark">
                <p className="devora-h4 text-white">5% / Free</p>
                <p className="text-sm text-white/80">
                  Submit superbills via Mentaya or file yourself for free
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — Who I Work With (White Hairline-Divided Population Rows) */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div data-scroll-reveal="" className="max-w-2xl space-y-4">
              <DevoraLabel text="Who I Work With" />
              <h2 className="devora-h2 text-[var(--devora-ink)]">
                Support shaped around your world.
              </h2>
            </div>
            <p
              data-scroll-reveal=""
              className="max-w-md text-base text-[var(--devora-ink-muted)]"
            >
              Whether you’re in the cockpit, onstage, leading a launch, writing
              a dissertation, or breaking free from a narcissistic family cycle.
            </p>
          </div>

          <div className="divide-y divide-[var(--devora-border)] border-t border-b border-[var(--devora-border)]">
            {DEVORA_POPULATION_ROWS.map((row) => (
              <article
                key={row.id}
                data-scroll-reveal=""
                className="devora-population-row py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-4 space-y-1">
                  <p className="devora-meta text-xs text-[var(--devora-umber)] font-medium">
                    {row.tag}
                  </p>
                  <h3 className="devora-h4 text-[var(--devora-ink)]">
                    {row.title}
                  </h3>
                </div>

                <div
                  data-image-reveal=""
                  className="lg:col-span-3 overflow-hidden rounded-[min(var(--ds-card-radius,20px),14px)] border border-[var(--devora-border)]"
                >
                  <img
                    src={row.image}
                    alt={row.alt}
                    loading="lazy"
                    className="devora-population-thumb w-full h-36 object-cover"
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4">
                  <p className="text-sm sm:text-base text-[var(--devora-ink-muted)] leading-relaxed">
                    {row.description}
                  </p>
                  <Link
                    to={row.to}
                    className="shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--devora-umber)] underline underline-offset-4 hover:text-[var(--devora-ink)]"
                  >
                    <span>{row.linkLabel}</span>
                    <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — Writing & Notes (White Linen Featured Dark Navy Card + 2 White Cards) */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container space-y-12">
          <div
            data-scroll-reveal=""
            className="flex flex-wrap items-end justify-between gap-6"
          >
            <div className="space-y-4">
              <DevoraLabel text="Writing & Notes" />
              <h2 className="devora-h2 text-[var(--devora-ink)]">
                Essays on perfectionism, values, and courage.
              </h2>
            </div>
            <Link to="/v4/blog" className="devora-btn-primary">
              <span>View All Essays</span>
              <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
            </Link>
          </div>

          {/* Featured Dark Navy Insight Card (Devora 1.15x image zoom + badge pop) */}
          <Link
            to={`/v4/blog/${featuredPost.slug}`}
            data-scroll-reveal=""
            className="group grid grid-cols-1 lg:grid-cols-12 p-2 rounded-[calc(var(--ds-card-radius,20px)+8px)] bg-[var(--devora-navy)] text-[var(--devora-on-navy)] no-underline transition-transform hover:-translate-y-0.5"
          >
            <div className="lg:col-span-5 overflow-hidden rounded-[var(--ds-card-radius,20px)] bg-[var(--devora-navy-deep)]">
              <img
                src={featuredPost.coverImage}
                alt={featuredPost.coverAlt}
                width={featuredPost.coverWidth}
                height={featuredPost.coverHeight}
                loading="lazy"
                className="devora-insight-media w-full h-64 lg:h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-10">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[var(--devora-on-navy-muted)]">
                  <span>{featuredPost.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <span
                  className="devora-action-badge is-pop-hover shrink-0"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="devora-h3 text-white">{featuredPost.title}</h3>
                <p className="text-base text-[var(--devora-on-navy-muted)] leading-relaxed max-w-2xl">
                  {featuredPost.excerpt}
                </p>
              </div>
            </div>
          </Link>

          {/* Secondary White Essay Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/v4/blog/${post.slug}`}
                data-scroll-reveal=""
                className="group ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-3 flex flex-col justify-between gap-5 no-underline text-[var(--devora-ink)] transition-shadow hover:shadow-md"
              >
                <div className="relative overflow-hidden rounded-[calc(var(--ds-card-radius,20px)-6px)] bg-[var(--devora-navy-deep)] h-64">
                  {post.coverVideo ? (
                    <AmbientLoopVideo
                      src={post.coverVideo}
                      poster={post.coverImage}
                      ariaLabel={post.coverAlt}
                      className="devora-insight-media w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={post.coverImage}
                      alt={post.coverAlt}
                      width={post.coverWidth}
                      height={post.coverHeight}
                      loading="lazy"
                      className="devora-insight-media w-full h-full object-cover"
                    />
                  )}
                  <span
                    className="devora-action-badge is-pop-hover absolute top-4 right-4"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>

                <div className="px-3 pb-3 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--devora-umber)] font-medium">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--devora-ink-muted)]">
                      {post.dateLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--devora-ink-muted)]">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="devora-h4 text-[var(--devora-ink)]">
                    {post.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--devora-ink-muted)] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8 — FAQs (Devora 0.7fr / 1fr Two-Column Split with Bordered Accordion Cards) */}
      <section className="devora-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-scroll-reveal=""
            className="lg:col-span-5 space-y-6 lg:sticky lg:top-28"
          >
            <DevoraLabel text="FAQs" />
            <h2
              id="v4-home-faq-heading"
              className="devora-h2 text-[var(--devora-ink)]"
            >
              Clarity before you reach out.
            </h2>
            <p className="text-base text-[var(--devora-ink-muted)] max-w-md">
              Straight answers on private-pay rates, superbills, AI policy, and
              how we figure out if we’re a fit.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/v4/contact" className="devora-btn-primary">
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
              </Link>
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-outline-dark"
              >
                <span>Request Intro Call</span>
              </a>
            </div>
          </div>

          <div data-scroll-reveal="" className="lg:col-span-7">
            <DevoraFaqAccordion
              items={V4_HOME_FAQS}
              tone="light"
              labelledBy="v4-home-faq-heading"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
