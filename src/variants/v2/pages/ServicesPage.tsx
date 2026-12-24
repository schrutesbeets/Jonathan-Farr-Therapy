import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Receipt, Video } from 'lucide-react';
import { AVIATION_LINKS, PRACTICE_CONFIG } from '../data/siteContent';
import { ScallopBadgeShape, StarburstShape } from '../components/MeridenShapes';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function ServicesPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Vermilion Services Hero */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-7 space-y-6">
            <EditableText
              as="p"
              id="v2.services.hero.eyebrow"
              label="Services Hero · Eyebrow"
              route="/v2/services"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText={`1×1 ONLINE THERAPY · $${PRACTICE_CONFIG.sessionFee} / ${PRACTICE_CONFIG.sessionMinutes} MINUTES · MASSACHUSETTS`}
            />
            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              <EditableText
                id="v2.services.hero.title"
                label="Services Hero · Headline"
                route="/v2/services"
                defaultText="Work With Me"
                richFallback={
                  <>
                    Work
                    <br />
                    With Me
                  </>
                }
              />
            </h1>
            <EditableText
              as="p"
              id="v2.services.hero.body"
              label="Services Hero · Body"
              route="/v2/services"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="font-prose text-lg sm:text-xl opacity-95 max-w-2xl leading-relaxed"
              defaultText="Let’s put your unique story into context. I specialize in helping high-achieving adults—including aviation professionals—struggling with imposter syndrome, family relationships, and performance anxiety stop negative self-talk and finally ally with helpful beliefs."
            />
            <div
              data-hero-enter=""
              style={{ '--stagger': 3 } as CSSProperties}
              className="pt-2 flex flex-wrap gap-4"
            >
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <EditableText
                  id="v2.services.hero.cta-primary"
                  label="Services Hero · Primary CTA"
                  route="/v2/services"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Min Consult"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
              <a href="#mentaya-checker" className="btn-pill-light">
                <EditableText
                  id="v2.services.hero.cta-secondary"
                  label="Services Hero · Secondary CTA"
                  route="/v2/services"
                  singleLine
                  interactive
                  defaultText="Check OON Benefits"
                />
              </a>
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-5"
          >
            <figure className="v2-media-frame-zoom overflow-hidden ds-media-frame bg-[var(--meriden-espresso)]">
              <img
                src={assetUrl('media/studio-mic.jpg')}
                alt="Vintage metallic condenser microphone under warm stage lighting"
                width={1600}
                height={1067}
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Two Bold Meriden Emblem Service Cards */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
          <article
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="v2-card-lift v2-pillar-card ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/60 p-8 sm:p-10 flex flex-col items-center text-center space-y-5 reveal-on-scroll"
          >
            <div className="v2-pillar-emblem-alt">
              <ScallopBadgeShape
                color="var(--meriden-marigold)"
                className="w-24 h-24"
              />
            </div>
            <EditableText
              as="p"
              id="v2.services.card1.eyebrow"
              label="Service Card 1 · Eyebrow"
              route="/v2/services"
              singleLine
              className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
              defaultText="INDIVIDUAL TELETHERAPY · 55 MINUTES"
            />
            <EditableText
              as="h2"
              id="v2.services.card1.heading"
              label="Service Card 1 · Heading"
              route="/v2/services"
              className="font-display type-h3 text-[var(--meriden-vermilion)]"
              defaultText={`1×1 Virtual Sessions — $${PRACTICE_CONFIG.sessionFee}`}
            />
            <EditableText
              as="p"
              id="v2.services.card1.body"
              label="Service Card 1 · Body"
              route="/v2/services"
              className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="I shifted to 100% online teletherapy for adults across Massachusetts. Choosing not to contract with insurance panels means the only people who dictate what happens in the treatment session are you and me."
              richFallback={
                <>
                  I shifted to 100% online teletherapy for adults across
                  Massachusetts. Choosing not to contract with insurance panels
                  means the only people who dictate what happens in the treatment
                  session are <strong>you and me</strong>.
                </>
              }
            />
            <div className="flex flex-wrap justify-center gap-4 text-xs font-condensed uppercase tracking-wider text-[var(--meriden-terracotta)] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Video className="w-4 h-4 text-[var(--meriden-vermilion)]" aria-hidden="true" />
                <EditableText id="v2.services.card1.tag1" label="Service Card 1 · Tag 1" route="/v2/services" singleLine defaultText="Mon–Thu Openings" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Receipt className="w-4 h-4 text-[var(--meriden-vermilion)]" aria-hidden="true" />
                <EditableText id="v2.services.card1.tag2" label="Service Card 1 · Tag 2" route="/v2/services" singleLine defaultText="Monthly Superbills" />
              </span>
            </div>
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <EditableText id="v2.services.card1.cta" label="Service Card 1 · CTA" route="/v2/services" singleLine interactive defaultText="Client Portal & Scheduling" />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="v2-card-lift v2-pillar-card ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/60 p-8 sm:p-10 flex flex-col items-center text-center space-y-5 reveal-on-scroll"
          >
            <div className="v2-pillar-emblem">
              <StarburstShape
                color="var(--meriden-vermilion)"
                className="w-24 h-24"
              />
            </div>
            <EditableText
              as="p"
              id="v2.services.card2.eyebrow"
              label="Service Card 2 · Eyebrow"
              route="/v2/services"
              singleLine
              className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
              defaultText="INTRODUCTORY CALL · 15 MINUTES"
            />
            <EditableText
              as="h2"
              id="v2.services.card2.heading"
              label="Service Card 2 · Heading"
              route="/v2/services"
              className="font-display type-h3 text-[var(--meriden-vermilion)]"
              defaultText="Free Consultation — $0"
            />
            <EditableText
              as="p"
              id="v2.services.card2.body"
              label="Service Card 2 · Body"
              route="/v2/services"
              className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
              defaultText={`Wondering if you’ll actually click with me before spending $${PRACTICE_CONFIG.sessionFee}? Book a free 15-minute intro conversation. We’ll talk candidly about what brought you here, whether I’m the right fit, and what working together actually looks like.`}
            />
            <div className="pt-4">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-solid"
              >
                <EditableText id="v2.services.card2.cta" label="Service Card 2 · CTA" route="/v2/services" singleLine interactive defaultText="Request Intro Call" />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 3 — Mentaya Out-of-Network Eligibility Checker */}
      <section
        id="mentaya-checker"
        className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section"
      >
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6">
          <div className="space-y-3 text-center reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.services.mentaya.eyebrow"
              label="Mentaya · Eyebrow"
              route="/v2/services"
              singleLine
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText="OUT-OF-NETWORK REIMBURSEMENT // MENTAYA"
            />
            <EditableText
              as="h2"
              id="v2.services.mentaya.heading"
              label="Mentaya · Heading"
              route="/v2/services"
              className="font-display type-h2 text-[var(--ds-on-accent)]"
              defaultText="Check Your OON Benefits"
            />
            <EditableText
              as="p"
              id="v2.services.mentaya.body"
              label="Mentaya · Body"
              route="/v2/services"
              className="font-prose text-base sm:text-lg text-[var(--meriden-cream)] max-w-2xl mx-auto leading-relaxed"
              defaultText="Your insurance may reimburse you for visits with an out-of-network provider. Check your coverage below right now with just your insurance member ID. I provide a superbill you can submit directly for free—or submit claims through Mentaya for just 5% per claim."
            />
          </div>

          <div className="ds-card border-transparent bg-white p-3 sm:p-5 reveal-on-scroll">
            <iframe
              src={PRACTICE_CONFIG.mentayaWidgetUrl}
              title="Check Mentaya Out-of-Network Eligibility"
              width="100%"
              height="420"
              loading="lazy"
              className="w-full border-0 rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4 — Who I Work Best With (Alternating Bold Editorial Rows) */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container space-y-20">
          <div className="text-center space-y-2 reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.services.specialties.eyebrow"
              label="Specialties · Eyebrow"
              route="/v2/services"
              singleLine
              className="font-condensed text-sm uppercase tracking-[0.22em] text-[var(--meriden-vermilion)]"
              defaultText="SPECIALTIES & POPULATIONS"
            />
            <EditableText
              as="h2"
              id="v2.services.specialties.heading"
              label="Specialties · Heading"
              route="/v2/services"
              className="font-display type-h2 text-[var(--meriden-vermilion)]"
              defaultText="Who I Work Best With"
            />
          </div>

          {/* Row 1: Aviation Personnel */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <figure
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v2-media-frame-zoom lg:col-span-6 overflow-hidden ds-media-frame bg-[var(--meriden-espresso)] reveal-on-scroll v2-scroll-media"
            >
              <img
                src={assetUrl('media/saab-340.jpg')}
                alt="Red and silver Saab 340 turboprop aircraft on tarmac with ramp marshaller"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
              <EditableText
                as="figcaption"
                id="v2.services.aviation.caption"
                label="Specialty Aviation · Photo Caption"
                route="/v2/services"
                singleLine
                className="bg-[var(--meriden-espresso)] text-[var(--meriden-cream)] px-4 py-2.5 font-condensed text-xs uppercase tracking-widest"
                defaultText="Yes, that’s a Saab 340. I flew on it. It was loud."
              />
            </figure>

            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="lg:col-span-6 space-y-4 reveal-on-scroll"
            >
              <EditableText
                as="p"
                id="v2.services.aviation.kicker"
                label="Specialty Aviation · Kicker"
                route="/v2/services"
                singleLine
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
                defaultText="PILOTS · CONTROLLERS · FLIGHT ATTENDANTS"
              />
              <EditableText
                as="h3"
                id="v2.services.aviation.heading"
                label="Specialty Aviation · Heading"
                route="/v2/services"
                className="font-display type-h3 text-[var(--meriden-vermilion)]"
                defaultText="Aviation Personnel"
              />
              <EditableText
                as="p"
                id="v2.services.aviation.p1"
                label="Specialty Aviation · Paragraph 1"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="You’re under a tremendous amount of stress—the kind that the general public just doesn’t understand—and you haven’t dared to deal with it because you’re afraid of getting grounded."
              />
              <EditableText
                as="p"
                id="v2.services.aviation.p2"
                label="Specialty Aviation · Paragraph 2"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="At long last, things are changing. The FAA announced new guidance in May of 2026 encouraging pilots and air traffic controllers to seek mental health counseling, and on September 24 the US Senate unanimously passed the Aviation Medication Transparency Act of 2026."
                richFallback={
                  <>
                    At long last, things are changing. The FAA announced{' '}
                    <a
                      href={AVIATION_LINKS.faaTherapyFaq}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)]"
                    >
                      new guidance in May of 2026
                    </a>{' '}
                    encouraging pilots and air traffic controllers to seek mental
                    health counseling, and on September 24 the US Senate unanimously
                    passed the{' '}
                    <a
                      href={AVIATION_LINKS.senateBill3258}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)]"
                    >
                      Aviation Medication Transparency Act of 2026
                    </a>
                    .
                  </>
                }
              />
              <div className="pt-2">
                <Link to="/v2/aviation-professionals" className="btn-pill-vermilion">
                  <EditableText id="v2.services.aviation.cta" label="Specialty Aviation · CTA" route="/v2/services" singleLine interactive defaultText="Read Aviation Briefing & FAA FAQs" />
                </Link>
              </div>
            </div>
          </article>

          {/* Row 2: Musicians, Performers, Artists, Actors */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="lg:col-span-6 lg:order-1 order-2 space-y-4 reveal-on-scroll"
            >
              <EditableText
                as="p"
                id="v2.services.performers.kicker"
                label="Specialty Performers · Kicker"
                route="/v2/services"
                singleLine
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
                defaultText="STAGE · BROADCAST · STUDIO"
              />
              <EditableText
                as="h3"
                id="v2.services.performers.heading"
                label="Specialty Performers · Heading"
                route="/v2/services"
                className="font-display type-h3 text-[var(--meriden-vermilion)]"
                defaultText="Musicians · Performers · Artists · Actors"
              />
              <EditableText
                as="p"
                id="v2.services.performers.p1"
                label="Specialty Performers · Paragraph"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="You may be struggling with crippling performance anxiety and self-doubt. I know what it feels like to be under that pressure and have your mind go completely blank. Let’s talk about the forces at work—external and internal—that combine to knock you off-balance in critical situations."
                richFallback={
                  <>
                    You may be struggling with crippling performance anxiety and
                    self-doubt.{' '}
                    <Link
                      to="/v2/blog/promoted"
                      className="underline font-semibold text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)]"
                    >
                      I know what it feels like
                    </Link>{' '}
                    to be under that pressure and have your mind go completely
                    blank. Let’s talk about the forces at work—external and
                    internal—that combine to knock you off-balance in critical
                    situations.
                  </>
                }
              />
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PRACTICE_CONFIG.introCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-solid"
                >
                  <EditableText id="v2.services.performers.cta1" label="Specialty Performers · Primary CTA" route="/v2/services" singleLine interactive defaultText="Get Started Now" />
                  <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
                </a>
                <Link to="/v2/blog/promoted" className="btn-pill-vermilion">
                  <EditableText id="v2.services.performers.cta2" label="Specialty Performers · Secondary CTA" route="/v2/services" singleLine interactive defaultText="Read “Promoted *”" />
                </Link>
              </div>
            </div>

            <figure
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v2-media-frame-zoom lg:col-span-6 lg:order-2 order-1 overflow-hidden ds-media-frame bg-[var(--meriden-espresso)] reveal-on-scroll v2-scroll-media"
            >
              <img
                src={assetUrl('media/piano-sheet-music.jpg')}
                alt="Open sheet music on an upright piano"
                width={1600}
                height={1067}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
            </figure>
          </article>

          {/* Row 3: University Students & PhD Candidates */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <figure
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v2-media-frame-zoom lg:col-span-6 overflow-hidden ds-media-frame bg-[var(--meriden-espresso)] reveal-on-scroll v2-scroll-media"
            >
              <img
                src={assetUrl('media/phd-books.jpg')}
                alt="Person standing against a brick wall holding a tall stack of encyclopedia volumes in front of their face"
                width={1174}
                height={1600}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
            </figure>

            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="lg:col-span-6 space-y-4 reveal-on-scroll"
            >
              <EditableText
                as="p"
                id="v2.services.students.kicker"
                label="Specialty Students · Kicker"
                route="/v2/services"
                singleLine
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
                defaultText="HIGHER EDUCATION · GRADUATE RESEARCH"
              />
              <EditableText
                as="h3"
                id="v2.services.students.heading"
                label="Specialty Students · Heading"
                route="/v2/services"
                className="font-display type-h3 text-[var(--meriden-vermilion)]"
                defaultText="University Students & PhD Candidates"
              />
              <EditableText
                as="p"
                id="v2.services.students.p1"
                label="Specialty Students · Paragraph 1"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="Ten years in university housing taught me about the wide variety of stressors that burden students. If you’re struggling with social adjustment, homesickness, uncertainty about the future, or the downright academic rigor of your program, I can help."
              />
              <EditableText
                as="p"
                id="v2.services.students.p2"
                label="Specialty Students · Paragraph 2"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="I have significant experience with graduate students and PhD candidates at any stage of the journey. If you’re paralyzed by procrastination, clashing with your advisor, or terrified of what your dissertation committee will think, let’s figure it out."
              />
            </div>
          </article>

          {/* Row 4: Managers, Leaders & Adult Children of Narcissistic Parents */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <div
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="lg:col-span-6 lg:order-1 order-2 space-y-4 reveal-on-scroll"
            >
              <EditableText
                as="p"
                id="v2.services.leaders.kicker"
                label="Specialty Leaders · Kicker"
                route="/v2/services"
                singleLine
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-terracotta)]"
                defaultText="LEADERSHIP · FAMILY DYNAMICS · BOUNDARIES"
              />
              <EditableText
                as="h3"
                id="v2.services.leaders.heading"
                label="Specialty Leaders · Heading"
                route="/v2/services"
                className="font-display type-h3 text-[var(--meriden-vermilion)]"
                defaultText="Managers & Adult Children of Narcissistic Parents"
              />
              <EditableText
                as="p"
                id="v2.services.leaders.p1"
                label="Specialty Leaders · Paragraph"
                route="/v2/services"
                className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
                defaultText="Whether you’re carrying a major launch on your shoulders while waiting to be “found out,” or still caught in cycles of people-pleasing shaped by narcissistic or abusive parents, we’ll unravel the hidden agendas running your inner voice—and help you stand firmly in your own life."
              />
            </div>

            <figure
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v2-media-frame-zoom lg:col-span-6 lg:order-2 order-1 overflow-hidden ds-media-frame bg-[var(--meriden-espresso)] reveal-on-scroll v2-scroll-media"
            >
              <img
                src={assetUrl('media/red-seat-fenway.jpg')}
                alt="Lone red stadium seat standing out in a sea of green seats"
                width={1600}
                height={1063}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
            </figure>
          </article>
        </div>
      </section>
    </div>
  );
}
