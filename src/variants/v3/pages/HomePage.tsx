import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  FLETCHER_SPECIALTIES_LEFT,
  FLETCHER_SPECIALTIES_RIGHT,
  METHOD_PILLARS,
  PRACTICE_CONFIG,
  TIPPING_POINTS,
  V3_HOME_FAQS,
} from '../data/siteContent';
import { BLOG_POSTS } from '../../v2/data/blogPosts';
import { FletcherFaqAccordion } from '../components/FletcherFaqAccordion';
import type { V3OutletContext } from '../V3Layout';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function HomePage() {
  const { ambientMotion } = useOutletContext<V3OutletContext>();
  const [userPaused, setUserPaused] = useState(false);
  const [autocrossView, setAutocrossView] = useState<'car' | 'track'>('car');
  const [featureTab, setFeatureTab] = useState<'autocross' | 'aviation'>('autocross');
  const [activeTippingIdx, setActiveTippingIdx] = useState(0);
  const [tippingDir, setTippingDir] = useState<'next' | 'prev'>('next');
  const videoRef = useRef<HTMLVideoElement>(null);

  const selectTippingIdx = (idx: number) => {
    setTippingDir(idx >= activeTippingIdx ? 'next' : 'prev');
    setActiveTippingIdx(idx);
  };

  const prevTipping = () => {
    setTippingDir('prev');
    setActiveTippingIdx(
      (prev) => (prev - 1 + TIPPING_POINTS.length) % TIPPING_POINTS.length,
    );
  };

  const nextTipping = () => {
    setTippingDir('next');
    setActiveTippingIdx((prev) => (prev + 1) % TIPPING_POINTS.length);
  };

  const activeMediaKey =
    featureTab === 'aviation' ? 'aviation' : autocrossView;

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

  return (
    <div className="overflow-x-clip">
      {/* BAND 1 — Full-Bleed Atmospheric Video Hero + Fletcher 3-Column Bottom Ledger */}
      <section className="fletcher-band-black relative min-h-[92svh] flex flex-col justify-end pt-28 sm:pt-36">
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
                'linear-gradient(to bottom, color-mix(in oklab, var(--fletcher-pine) 72%, transparent) 0%, color-mix(in oklab, var(--fletcher-pine) 35%, transparent) 42%, var(--fletcher-pine) 98%)',
            }}
          />
        </div>

        <div
          className="relative z-10 w-full pb-12 sm:pb-16 pt-24 sm:pt-36"
          style={{ paddingInline: 'clamp(1.25rem, 4vw, var(--ds-site-margin, 3rem))' }}
        >
          <div className="ds-container space-y-8">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="flex justify-end"
            >
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--fletcher-border-dark)] bg-[var(--fletcher-pine)]/75 px-3.5 py-1.5 fletcher-meta text-xs text-[var(--fletcher-on-pine)] hover:border-[var(--fletcher-on-pine)] transition-colors cursor-pointer"
              >
                {isMotionPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <EditableText id="v3.home.hero.play" label="Hero · Play Backdrop" route="/v3" singleLine interactive defaultText="Play backdrop" />
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <EditableText id="v3.home.hero.pause" label="Hero · Pause Backdrop" route="/v3" singleLine interactive defaultText="Pause backdrop" />
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 ds-grid-gap items-end border-t border-[var(--fletcher-border-dark)] pt-8">
              <div
                data-hero-enter=""
                style={{ '--stagger': 1 } as CSSProperties}
                className="md:col-span-3 space-y-1 text-sm sm:text-base text-[var(--fletcher-on-pine-muted)]"
              >
                <EditableText
                  as="p"
                  id="v3.home.hero.location"
                  label="Hero Ledger · Location"
                  route="/v3"
                  singleLine
                  className="text-[var(--fletcher-on-pine)] font-medium"
                  defaultText="Online Across Massachusetts"
                />
                <EditableText
                  as="p"
                  id="v3.home.hero.license"
                  label="Hero Ledger · License & Hours"
                  route="/v3"
                  singleLine
                  defaultText={`LMHC #${PRACTICE_CONFIG.licenseNumber} · Mon–Thu Openings`}
                />
              </div>

              <div
                data-hero-enter=""
                style={{ '--stagger': 2 } as CSSProperties}
                className="md:col-span-5 space-y-1 text-sm sm:text-base text-[var(--fletcher-on-pine-muted)]"
              >
                <p>
                  <a
                    href={`mailto:${PRACTICE_CONFIG.email}`}
                    className="text-[var(--fletcher-on-pine)] hover:opacity-80 underline underline-offset-4 break-words"
                  >
                    <EditableText
                      id="v3.home.hero.email"
                      label="Hero Ledger · Email"
                      route="/v3"
                      singleLine
                      interactive
                      defaultText={PRACTICE_CONFIG.email}
                      richFallback={<>jonathan@<wbr />jonathanfarrtherapy.com</>}
                    />
                  </a>
                </p>
                <p>
                  <a
                    href={PRACTICE_CONFIG.phoneHref}
                    className="hover:text-[var(--fletcher-on-pine)] transition-colors"
                  >
                    <EditableText
                      id="v3.home.hero.phone"
                      label="Hero Ledger · Phone"
                      route="/v3"
                      singleLine
                      interactive
                      defaultText={PRACTICE_CONFIG.phone}
                    />
                  </a>
                </p>
              </div>

              <div
                data-hero-enter=""
                style={{ '--stagger': 3 } as CSSProperties}
                className="md:col-span-4"
              >
                <EditableText
                  as="p"
                  id="v3.home.hero.lead"
                  label="Hero Ledger · Positioning Line"
                  route="/v3"
                  className="fletcher-lead text-[var(--fletcher-on-pine)]"
                  defaultText="Online therapy for high-achievers spinning on the broken record of imposter syndrome."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 — Seamless Dark Asymmetric Manifesto & 2-Column Specialties Ledger */}
      <section className="fletcher-band-black ds-section border-t border-[var(--fletcher-border-dark)]">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap">
          <div
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="lg:col-span-9 reveal-on-scroll"
          >
            <EditableText
              as="h1"
              id="v3.home.manifesto.h1"
              label="Home Manifesto · Headline"
              route="/v3"
              className="fletcher-h1 text-[var(--fletcher-on-pine)]"
              defaultText="You’re actually good at what you do."
            />
          </div>

          <div
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="lg:col-start-5 lg:col-span-8 pt-6 sm:pt-12 space-y-8 reveal-on-scroll"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 ds-grid-gap text-base sm:text-lg leading-relaxed">
              <div className="space-y-4">
                <EditableText
                  as="p"
                  id="v3.home.specialties.heading"
                  label="Specialties List · Heading"
                  route="/v3"
                  singleLine
                  className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
                  defaultText="Who I Work With"
                />
                <ul className="space-y-2 list-none p-0 m-0 text-[var(--fletcher-on-pine)]">
                  {FLETCHER_SPECIALTIES_LEFT.map((item, idx) => (
                    <EditableText
                      key={idx}
                      as="li"
                      id={`v3.home.specialties.left.${idx}`}
                      label={`Specialties Left #${idx + 1}`}
                      route="/v3"
                      className="v3-specialty-item"
                      defaultText={item}
                    />
                  ))}
                </ul>
              </div>

              <div className="space-y-4 sm:pt-7">
                <ul className="space-y-2 list-none p-0 m-0 text-[var(--fletcher-on-pine)]">
                  {FLETCHER_SPECIALTIES_RIGHT.map((item, idx) => (
                    <EditableText
                      key={idx}
                      as="li"
                      id={`v3.home.specialties.right.${idx}`}
                      label={`Specialties Right #${idx + 1}`}
                      route="/v3"
                      className="v3-specialty-item"
                      defaultText={item}
                    />
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                to="/v3/services"
                className="v3-link-interactive inline-flex items-center gap-2 text-sm text-[var(--fletcher-on-pine)] underline underline-offset-8 hover:opacity-80 transition-opacity"
              >
                <EditableText
                  id="v3.home.specialties.cta-services"
                  label="Specialties · Services Link"
                  route="/v3"
                  singleLine
                  interactive
                  defaultText={`Explore Services & Rates ($${PRACTICE_CONFIG.sessionFee})`}
                />
                <ArrowRight className="w-4 h-4 v3-icon-r" aria-hidden="true" />
              </Link>
              <Link
                to="/v3/aviation-professionals"
                className="v3-link-interactive inline-flex items-center gap-2 text-sm text-[var(--fletcher-on-pine-muted)] underline underline-offset-8 hover:text-[var(--fletcher-on-pine)] transition-colors"
              >
                <EditableText
                  id="v3.home.specialties.cta-aviation"
                  label="Specialties · Aviation Link"
                  route="/v3"
                  singleLine
                  interactive
                  defaultText="Aviation & FAA Briefing"
                />
                <ArrowRight className="w-4 h-4 v3-icon-r" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3 — Full-Bleed 50/50 Editorial Split (Fletcher Section 2 Cadence) */}
      <section className="fletcher-band-white fletcher-split-50">
        <div className="v3-split-media relative overflow-clip bg-[var(--fletcher-pine)] min-h-[24rem] lg:min-h-full">
          <img
            src={assetUrl('media/jonathan-hero.jpg')}
            alt="Jonathan Farr, LMHC, smiling in a blue sweater and striped tie"
            width={1066}
            height={1600}
            {...({ fetchpriority: 'high' } as Record<string, string>)}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex items-center justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="max-w-lg space-y-6 reveal-on-scroll v3-reveal-from-right">
            <EditableText
              as="h2"
              id="v3.home.split1.heading"
              label="Home Split 1 · Heading"
              route="/v3"
              className="fletcher-h2 text-[var(--fletcher-pine)]"
              defaultText="A grounded space for high-achievers"
            />
            <EditableText
              as="p"
              id="v3.home.split1.body"
              label="Home Split 1 · Body"
              route="/v3"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="You struggle to believe the proof of your own competence. Together, we work outside insurance-panel interference—helping you step out of perfectionism, people-pleasing, and inherited family cycles into a life that truly belongs to you."
            />
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fletcher-btn-primary"
              >
                <EditableText
                  id="v3.home.split1.cta-primary"
                  label="Home Split 1 · Primary CTA"
                  route="/v3"
                  singleLine
                  interactive
                  defaultText="Make an Appointment"
                />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
              <Link
                to="/v3/about"
                className="v3-link-interactive text-sm font-medium text-[var(--fletcher-pine)] underline underline-offset-8 hover:text-[var(--fletcher-rust)] transition-colors"
              >
                <EditableText
                  id="v3.home.split1.cta-secondary"
                  label="Home Split 1 · Secondary CTA"
                  route="/v3"
                  singleLine
                  interactive
                  defaultText="Why “I Was an Imposter, Too” →"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4 — 50/50 Editorial Quote Left & Seated Studio Portrait Right */}
      <section className="fletcher-band-white fletcher-split-50 border-t border-[var(--fletcher-border)]">
        <div className="order-2 md:order-1 flex items-center justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="max-w-lg text-center space-y-5 reveal-on-scroll v3-reveal-from-left">
            <EditableText
              as="blockquote"
              id="v3.home.quote.text"
              label="Home Quote · Text"
              route="/v3"
              className="fletcher-display fletcher-h3 text-[var(--fletcher-pine)]"
              defaultText="“Pressure doesn’t just make diamonds. It cracks them, too.”"
            />
            <EditableText
              as="p"
              id="v3.home.quote.author"
              label="Home Quote · Author"
              route="/v3"
              singleLine
              className="fletcher-meta text-sm uppercase tracking-widest text-[var(--fletcher-cypress)]"
              defaultText="Jonathan Farr, LMHC"
            />
          </div>
        </div>

        <div className="v3-split-media order-1 md:order-2 relative overflow-clip bg-[var(--fletcher-mist-alt)] min-h-[24rem] md:min-h-full">
          <img
            src={assetUrl('media/jonathan-seated.jpg')}
            alt="Jonathan Farr seated casually in a studio chair wearing plaid shirt and boots"
            width={1066}
            height={1600}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </section>

      {/* BAND 5 — Slate Cypress Method Pillars & Limit / Aviation Interactive Showcase */}
      <section className="fletcher-band-dark ds-section">
        <div className="ds-container space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap border-b border-[var(--fletcher-border-dark)] pb-12">
            {METHOD_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.id}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="v3-pillar-item space-y-3 reveal-on-scroll"
              >
                <EditableText
                  as="p"
                  id={`v3.home.pillar.${pillar.id}.kicker`}
                  label={`Pillar 0${idx + 1} · Kicker`}
                  route="/v3"
                  singleLine
                  className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-cypress-muted)]"
                  defaultText={`0${idx + 1} · ${pillar.kicker}`}
                />
                <EditableText
                  as="h2"
                  id={`v3.home.pillar.${pillar.id}.title`}
                  label={`Pillar 0${idx + 1} · Title`}
                  route="/v3"
                  singleLine
                  className="fletcher-h4 text-[var(--fletcher-on-cypress)]"
                  defaultText={pillar.title}
                />
                <EditableText
                  as="p"
                  id={`v3.home.pillar.${pillar.id}.description`}
                  label={`Pillar 0${idx + 1} · Description`}
                  route="/v3"
                  className="text-sm sm:text-base text-[var(--fletcher-on-cypress-muted)] leading-relaxed"
                  defaultText={pillar.description}
                />
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <div className="lg:col-span-5 space-y-6 reveal-on-scroll">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={featureTab === 'autocross'}
                  onClick={() => setFeatureTab('autocross')}
                  className={`rounded-full px-4 py-1.5 fletcher-meta text-xs border transition-all duration-200 cursor-pointer ${
                    featureTab === 'autocross'
                      ? 'bg-[var(--fletcher-on-cypress)] text-[var(--fletcher-pine)] border-[var(--fletcher-on-cypress)]'
                      : 'border-[var(--fletcher-border-dark)] text-[var(--fletcher-on-cypress)] hover:border-[var(--fletcher-on-cypress)] hover:bg-white/10'
                  }`}
                >
                  <EditableText id="v3.home.feature.tab-autocross" label="Feature · Autocross Tab" route="/v3" singleLine interactive defaultText="At the Limit · Autocross" />
                </button>
                <button
                  type="button"
                  aria-pressed={featureTab === 'aviation'}
                  onClick={() => setFeatureTab('aviation')}
                  className={`rounded-full px-4 py-1.5 fletcher-meta text-xs border transition-all duration-200 cursor-pointer ${
                    featureTab === 'aviation'
                      ? 'bg-[var(--fletcher-on-cypress)] text-[var(--fletcher-pine)] border-[var(--fletcher-on-cypress)]'
                      : 'border-[var(--fletcher-border-dark)] text-[var(--fletcher-on-cypress)] hover:border-[var(--fletcher-on-cypress)] hover:bg-white/10'
                  }`}
                >
                  <EditableText id="v3.home.feature.tab-aviation" label="Feature · Aviation Tab" route="/v3" singleLine interactive defaultText="Pilots, ATCS & Cabin Crew" />
                </button>
              </div>

              <div key={featureTab} className="space-y-6 v3-panel-enter">
                {featureTab === 'autocross' ? (
                  <>
                    <EditableText
                      as="h2"
                      id="v3.home.feature.autocross.heading"
                      label="Feature Autocross · Heading"
                      route="/v3"
                      className="fletcher-h2 text-[var(--fletcher-on-cypress)]"
                      defaultText="Grip vs. spinout."
                    />
                    <EditableText
                      as="p"
                      id="v3.home.feature.autocross.body"
                      label="Feature Autocross · Body"
                      route="/v3"
                      className="text-base text-[var(--fletcher-on-cypress-muted)] leading-relaxed"
                      defaultText="The tires on your car only have so much grip. Just before they lose it, they tell you—you’ll hear them start to chirp. Knowing that limit doesn’t hold you back; it’s what lets you set boundaries from within instead of burning out."
                      richFallback={
                        <>
                          The tires on your car only have so much grip. Just before
                          they lose it, they tell you—you’ll hear them start to{' '}
                          <strong className="text-[var(--fletcher-on-cypress)]">
                            chirp
                          </strong>
                          . Knowing that limit doesn’t hold you back; it’s what lets
                          you set boundaries from within instead of burning out.
                        </>
                      }
                    />
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setAutocrossView((prev) => (prev === 'car' ? 'track' : 'car'))
                        }
                        className="fletcher-btn-outline-light"
                      >
                        {autocrossView === 'car' ? (
                          <EditableText id="v3.home.feature.toggle-track" label="Feature · View Track Button" route="/v3" singleLine interactive defaultText="View Moore AAF Track Line" />
                        ) : (
                          <EditableText id="v3.home.feature.toggle-car" label="Feature · View Car Button" route="/v3" singleLine interactive defaultText="View Autocross Car #99" />
                        )}
                      </button>
                      <Link to="/v3/about" className="fletcher-btn-primary">
                        <EditableText id="v3.home.feature.autocross.cta" label="Feature Autocross · About Button" route="/v3" singleLine interactive defaultText="About Jonathan" />
                      </Link>
                    </div>
                  </>
                ) : (
                  <>
                    <EditableText
                      as="h2"
                      id="v3.home.feature.aviation.heading"
                      label="Feature Aviation · Heading"
                      route="/v3"
                      className="fletcher-h2 text-[var(--fletcher-on-cypress)]"
                      defaultText="Pilots are people, too."
                    />
                    <EditableText
                      as="p"
                      id="v3.home.feature.aviation.body"
                      label="Feature Aviation · Body"
                      route="/v3"
                      className="text-base text-[var(--fletcher-on-cypress-muted)] leading-relaxed"
                      defaultText="You don’t have to choose between your career and your health. With May 2026 FAA guidance and collaborative, transparent documentation, we protect your dignity and your certificate."
                    />
                    <div className="pt-1">
                      <Link
                        to="/v3/aviation-professionals"
                        className="fletcher-btn-primary"
                      >
                        <EditableText id="v3.home.feature.aviation.cta" label="Feature Aviation · CTA" route="/v3" singleLine interactive defaultText="Read Aviation Briefing & FAA FAQs" />
                        <ArrowRight className="w-4 h-4 v3-icon-r" aria-hidden="true" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="lg:col-span-7 reveal-on-scroll"
            >
              <figure className="overflow-hidden ds-media-frame border-[var(--fletcher-border-dark)] bg-[var(--fletcher-pine)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={assetUrl('media/discovery-flight.jpg')}
                    alt="Jonathan Farr inside small aircraft cockpit wearing David Clark headset"
                    width={1600}
                    height={1200}
                    loading="lazy"
                    aria-hidden={activeMediaKey !== 'aviation'}
                    className={`v3-media-layer object-top ${
                      activeMediaKey === 'aviation' ? 'is-active' : ''
                    }`}
                  />
                  <img
                    src={assetUrl('media/autocross-car.jpg')}
                    alt="Silver convertible #99 driven hard around autocross cones"
                    width={1600}
                    height={1067}
                    loading="lazy"
                    aria-hidden={activeMediaKey !== 'car'}
                    className={`v3-media-layer ${
                      activeMediaKey === 'car' ? 'is-active' : ''
                    }`}
                  />
                  <img
                    src={assetUrl('media/autocross-track.jpg')}
                    alt="Aerial view of Moore Army Air Field autocross course in Ayer, Massachusetts"
                    width={1600}
                    height={1297}
                    loading="lazy"
                    aria-hidden={activeMediaKey !== 'track'}
                    className={`v3-media-layer ${
                      activeMediaKey === 'track' ? 'is-active' : ''
                    }`}
                  />
                </div>
                <EditableText
                  key={activeMediaKey}
                  as="figcaption"
                  id={`v3.home.feature.caption.${activeMediaKey}`}
                  label={`Feature Media · Caption (${activeMediaKey})`}
                  route="/v3"
                  className="v3-panel-enter px-5 py-3 fletcher-meta text-xs text-[var(--fletcher-on-pine-muted)]"
                  defaultText={
                    activeMediaKey === 'aviation'
                      ? 'Discovery flight from Minuteman Airport (6B6) · Stow, Mass.'
                      : activeMediaKey === 'car'
                        ? 'Finding the limit · Photo: Paul Buckley, IG @thepaulbuckley'
                        : 'Moore Army Air Field, Ayer, Mass. · Green line marks the driving line'
                  }
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6 — Deep Pine-Slate Tipping Points & Editorial Writing Preview */}
      <section className="fletcher-band-black ds-section">
        <div className="ds-container space-y-20">
          {/* Interactive Tipping Point Switcher */}
          <div className="space-y-8 border-b border-[var(--fletcher-border-dark)] pb-16 reveal-on-scroll">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <EditableText
                as="p"
                id="v3.home.tipping.eyebrow"
                label="Tipping Point · Eyebrow"
                route="/v3"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
                defaultText="The Tipping Point // Why People Reach Out"
              />
              <div className="flex flex-wrap gap-2">
                {TIPPING_POINTS.map((tp, idx) => (
                  <button
                    key={tp.id}
                    type="button"
                    aria-pressed={idx === activeTippingIdx}
                    onClick={() => selectTippingIdx(idx)}
                    className={`rounded-full px-3.5 py-1 fletcher-meta text-xs border transition-all duration-200 cursor-pointer ${
                      idx === activeTippingIdx
                        ? 'bg-[var(--fletcher-on-pine)] text-[var(--fletcher-pine)] border-[var(--fletcher-on-pine)]'
                        : 'border-[var(--fletcher-border-dark)] text-[var(--fletcher-on-pine-muted)] hover:border-[var(--fletcher-on-pine)] hover:text-[var(--fletcher-on-pine)] hover:bg-white/5'
                    }`}
                  >
                    <EditableText
                      id={`v3.home.tipping.${tp.id}.tag`}
                      label={`Tipping Point (${tp.id}) · Tag`}
                      route="/v3"
                      singleLine
                      interactive
                      defaultText={tp.tag}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-[12rem] flex flex-col justify-center max-w-4xl overflow-hidden">
              <div
                key={currentTipping.id}
                className={`space-y-4 ${
                  tippingDir === 'next' ? 'v3-quote-in-next' : 'v3-quote-in-prev'
                }`}
              >
                <EditableText
                  as="blockquote"
                  id={`v3.home.tipping.${currentTipping.id}.quote`}
                  label={`Tipping Point (${currentTipping.id}) · Quote`}
                  route="/v3"
                  className="fletcher-display fletcher-h3 text-[var(--fletcher-on-pine)]"
                  defaultText={currentTipping.quote}
                />
                <EditableText
                  as="p"
                  id={`v3.home.tipping.${currentTipping.id}.subline`}
                  label={`Tipping Point (${currentTipping.id}) · Subline`}
                  route="/v3"
                  className="text-base sm:text-lg text-[var(--fletcher-on-pine-muted)] max-w-2xl"
                  defaultText={currentTipping.subline}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="v3-quote-progress-track" aria-hidden="true">
                <div
                  className="v3-quote-progress-fill"
                  style={{
                    transform: `scaleX(${(activeTippingIdx + 1) / TIPPING_POINTS.length})`,
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous tipping point"
                    onClick={prevTipping}
                    className="v3-carousel-btn w-10 h-10 rounded-full border border-[var(--fletcher-border-dark)] flex items-center justify-center text-[var(--fletcher-on-pine)] hover:bg-[var(--fletcher-on-pine)] hover:text-[var(--fletcher-pine)] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 v3-icon-l" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next tipping point"
                    onClick={nextTipping}
                    className="v3-carousel-btn w-10 h-10 rounded-full border border-[var(--fletcher-border-dark)] flex items-center justify-center text-[var(--fletcher-on-pine)] hover:bg-[var(--fletcher-on-pine)] hover:text-[var(--fletcher-pine)] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 v3-icon-r" aria-hidden="true" />
                  </button>
                </div>
                <span className="fletcher-meta text-xs text-[var(--fletcher-on-pine-muted)] tabular-nums">
                  0{activeTippingIdx + 1} / 0{TIPPING_POINTS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Writing & Notes Preview */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
              <div className="space-y-1">
                <EditableText
                  as="p"
                  id="v3.home.writing.eyebrow"
                  label="Writing Preview · Eyebrow"
                  route="/v3"
                  singleLine
                  className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
                  defaultText="Essays & Reflections"
                />
                <EditableText
                  as="h2"
                  id="v3.home.writing.heading"
                  label="Writing Preview · Heading"
                  route="/v3"
                  singleLine
                  className="fletcher-h3 text-[var(--fletcher-on-pine)]"
                  defaultText="Writing & Notes"
                />
              </div>
              <Link
                to="/v3/blog"
                className="v3-link-interactive text-sm text-[var(--fletcher-on-pine)] underline underline-offset-8 hover:opacity-80 transition-opacity"
              >
                <EditableText id="v3.home.writing.all-link" label="Writing Preview · All Link" route="/v3" singleLine interactive defaultText="Read All Essays →" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
              {BLOG_POSTS.map((post, idx) => (
                <article
                  key={post.slug}
                  style={{ '--scroll-stagger': idx } as CSSProperties}
                  className="v3-card-interactive ds-card border-[var(--fletcher-border-dark)] p-6 flex flex-col justify-between space-y-5 reveal-on-scroll"
                >
                  <div className="space-y-3">
                    <p className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="fletcher-h4 text-[var(--fletcher-on-pine)]">
                      <Link
                        to={`/v3/blog/${post.slug}`}
                        className="no-underline hover:opacity-80 transition-opacity"
                      >
                        <EditableText
                          id={`v3.blog.post.${post.slug}.title`}
                          label={`Blog (${post.slug}) · Title`}
                          route={`/v3/blog/${post.slug}`}
                          singleLine
                          interactive
                          defaultText={post.title}
                        />
                      </Link>
                    </h3>
                    <EditableText
                      as="p"
                      id={`v3.blog.post.${post.slug}.excerpt`}
                      label={`Blog (${post.slug}) · Excerpt`}
                      route="/v3/blog"
                      className="text-sm text-[var(--fletcher-on-pine-muted)] leading-relaxed"
                      defaultText={post.excerpt}
                    />
                  </div>

                  <div>
                    <Link
                      to={`/v3/blog/${post.slug}`}
                      className="v3-link-interactive inline-flex items-center gap-1.5 text-sm text-[var(--fletcher-on-pine)] underline underline-offset-4 hover:opacity-80 transition-opacity"
                    >
                      <EditableText id="v3.blog.card.read-cta" label="Blog Card · Read Essay Label" route="/v3/blog" singleLine interactive defaultText="Read Essay" />
                      <ArrowRight className="w-3.5 h-3.5 v3-icon-r" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7 — Celadon Mist FAQ Accordion & Closing Consultation Invitation */}
      <section className="fletcher-band-white ds-section">
        <div className="max-w-[min(60rem,var(--ds-page-max-width))] mx-auto space-y-16">
          <div className="space-y-8">
            <div className="space-y-2 reveal-on-scroll">
              <EditableText
                as="p"
                id="v3.home.faq.eyebrow"
                label="Home FAQ · Eyebrow"
                route="/v3"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Questions Before You Book"
              />
              <EditableText
                as="h2"
                htmlId="v3-home-faq-heading"
                id="v3.home.faq.heading"
                label="Home FAQ · Heading"
                route="/v3"
                className="fletcher-h2 text-[var(--fletcher-pine)]"
                defaultText="Frequently Asked"
              />
            </div>

            <FletcherFaqAccordion
              items={V3_HOME_FAQS}
              tone="light"
              labelledBy="v3-home-faq-heading"
              scope="home"
              route="/v3"
            />
          </div>

          <div className="pt-8 border-t border-[var(--fletcher-border)] grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="fletcher-h2 text-[var(--fletcher-pine)]">
                <EditableText
                  id="v3.home.closing.heading"
                  label="Home Closing · Heading"
                  route="/v3"
                  defaultText="Your inner voice sucks. It’s time to change it."
                  richFallback={
                    <>
                      Your inner voice sucks.
                      <br />
                      It’s time to change it.
                    </>
                  }
                />
              </h2>
              <EditableText
                as="p"
                id="v3.home.closing.body"
                label="Home Closing · Body"
                route="/v3"
                className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 max-w-xl"
                defaultText="Book a free, 15-minute conversation with me to see if we’re the right fit."
              />
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fletcher-btn-primary"
              >
                <EditableText
                  id="v3.home.closing.cta"
                  label="Home Closing · CTA"
                  route="/v3"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Min Consultation"
                />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
