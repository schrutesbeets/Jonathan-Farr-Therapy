import { Link, useOutletContext } from 'react-router-dom';
import { ArrowUpRight, Receipt, Video } from 'lucide-react';
import { AVIATION_LINKS, PRACTICE_CONFIG } from '../data/siteContent';
import { DevoraLabel } from '../components/DevoraLabel';
import { DevoraColorFillText } from '../components/DevoraColorFillText';
import type { V4OutletContext } from '../V4Layout';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

const CORE_FOCUS_PILLS = [
  'Aviation Personnel (Pilots & ATCS)',
  'Musicians, Performers & Creatives',
  'University Students & PhD Candidates',
  'Managers & Adult Children of Narcissistic Parents',
] as const;

export function ServicesPage() {
  const { animStyle } = useOutletContext<V4OutletContext>();

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — White Linen Hero + Devora Signature Gradient & Pearl Bush 2-Card Grid */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container space-y-12">
          <div className="max-w-3xl space-y-5">
            <div data-blur-reveal="">
              <DevoraLabel
                text={`1×1 Online Therapy · $${PRACTICE_CONFIG.sessionFee} / ${PRACTICE_CONFIG.sessionMinutes} Min`}
                copyId="v4.services.hero.eyebrow"
                copyLabel="Services Hero · Eyebrow"
                copyRoute="/v4/services"
              />
            </div>
            <EditableText
              as="h1"
              id="v4.services.hero.title"
              label="Services Hero · Headline"
              route="/v4/services"
              dataBlurReveal
              className="devora-h1 text-[var(--devora-ink)]"
              defaultText="Let’s put your unique story into context."
            />
            <EditableText
              as="p"
              id="v4.services.hero.body"
              label="Services Hero · Body"
              route="/v4/services"
              dataBlurReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] max-w-2xl leading-relaxed"
              defaultText="I specialize in helping high-achieving adults—including aviation professionals—struggling with imposter syndrome, family relationships, and performance anxiety stop negative self-talk and finally ally with helpful beliefs."
            />
            <div data-blur-reveal="" className="flex flex-wrap gap-3 pt-1">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-primary"
              >
                <EditableText id="v4.services.hero.cta-primary" label="Services Hero · Primary CTA" route="/v4/services" singleLine interactive defaultText="Schedule Free 15-Min Consult" />
                <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
              </a>
              <a href="#v4-mentaya-checker" className="devora-btn-outline-dark">
                <EditableText id="v4.services.hero.cta-secondary" label="Services Hero · Secondary CTA" route="/v4/services" singleLine interactive defaultText="Check OON Benefits" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Diagonal Burnt Umber -> Midnight Navy Gradient Card */}
            <div
              data-blur-reveal=""
              className="lg:col-span-7 devora-gradient-card-diag p-7 sm:p-10 flex flex-col justify-between gap-8"
            >
              <div className="space-y-2">
                <EditableText
                  as="p"
                  id="v4.services.focus.eyebrow"
                  label="Focus Card · Eyebrow"
                  route="/v4/services"
                  singleLine
                  className="devora-meta text-xs uppercase text-white/80"
                  defaultText="4 Core Specialty Areas"
                />
                <EditableText
                  as="h2"
                  id="v4.services.focus.heading"
                  label="Focus Card · Heading"
                  route="/v4/services"
                  className="devora-h3 text-white"
                  defaultText="Individual therapy tailored around high-stakes pressure."
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {CORE_FOCUS_PILLS.map((pill, idx) => (
                  <EditableText
                    key={idx}
                    id={`v4.services.focus.pill.${idx}`}
                    label={`Focus Pill #${idx + 1}`}
                    route="/v4/services"
                    singleLine
                    className="devora-glass-pill"
                    defaultText={pill}
                  />
                ))}
              </div>
            </div>

            {/* Right Pearl Bush Summary Card */}
            <div
              data-blur-reveal=""
              className="lg:col-span-5 devora-band-pearl ds-card border-[var(--devora-border)] p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <EditableText
                  as="p"
                  id="v4.services.oon.eyebrow"
                  label="OON Summary · Eyebrow"
                  route="/v4/services"
                  singleLine
                  className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold"
                  defaultText="Out-of-Network Transparency"
                />
                <EditableText
                  as="h2"
                  id="v4.services.oon.heading"
                  label="OON Summary · Heading"
                  route="/v4/services"
                  className="devora-h4 text-[var(--devora-ink)]"
                  defaultText={`$${PRACTICE_CONFIG.sessionFee} per ${PRACTICE_CONFIG.sessionMinutes}-minute session`}
                />
                <EditableText
                  as="p"
                  id="v4.services.oon.body"
                  label="OON Summary · Body"
                  route="/v4/services"
                  className="text-sm sm:text-base text-[var(--devora-ink-muted)] leading-relaxed"
                  defaultText="Choosing not to contract with insurance panels means the only people who dictate what happens in session are you and me."
                  richFallback={
                    <>
                      Choosing not to contract with insurance panels means the only
                      people who dictate what happens in session are{' '}
                      <strong className="text-[var(--devora-ink)]">you and me</strong>.
                    </>
                  }
                />
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-[var(--devora-ink)] font-medium pt-3 border-t border-[var(--devora-border)]">
                <span className="inline-flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-[var(--devora-umber)]" aria-hidden="true" />
                  <EditableText id="v4.services.oon.tag1" label="OON Summary · Tag 1" route="/v4/services" singleLine defaultText="Mon–Thu Online MA" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Receipt className="w-4 h-4 text-[var(--devora-umber)]" aria-hidden="true" />
                  <EditableText id="v4.services.oon.tag2" label="OON Summary · Tag 2" route="/v4/services" singleLine defaultText="Monthly Superbills" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Midnight Navy Session & Free Consultation Cards */}
      <section className="devora-band-navy ds-section">
        <div className="ds-container grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
          <article
            data-scroll-reveal=""
            className="ds-card border-[var(--devora-border-dark)] bg-[var(--devora-navy-deep)]/65 p-8 sm:p-10 space-y-5"
          >
            <EditableText
              as="p"
              id="v4.services.card1.eyebrow"
              label="Service Card 1 · Eyebrow"
              route="/v4/services"
              singleLine
              className="devora-meta text-xs uppercase text-[var(--devora-on-navy-muted)]"
              defaultText={`Individual Teletherapy · ${PRACTICE_CONFIG.sessionMinutes} Minutes`}
            />
            <EditableText
              as="h2"
              id="v4.services.card1.heading"
              label="Service Card 1 · Heading"
              route="/v4/services"
              className="devora-h3 text-white"
              defaultText={`1×1 Virtual Sessions — $${PRACTICE_CONFIG.sessionFee}`}
            />
            <EditableText
              as="p"
              id="v4.services.card1.body"
              label="Service Card 1 · Body"
              route="/v4/services"
              className="text-base text-[var(--devora-on-navy-muted)] leading-relaxed"
              defaultText="100% online teletherapy for adults across Massachusetts, with immediate weekday openings Monday through Thursday and monthly superbills for out-of-network insurance reimbursement."
            />
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-outline-light"
              >
                <EditableText id="v4.services.card1.cta" label="Service Card 1 · CTA" route="/v4/services" singleLine interactive defaultText="Client Portal & Scheduling" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article
            data-scroll-reveal=""
            className="devora-gradient-card p-8 sm:p-10 space-y-5"
          >
            <EditableText
              as="p"
              id="v4.services.card2.eyebrow"
              label="Service Card 2 · Eyebrow"
              route="/v4/services"
              singleLine
              className="devora-meta text-xs uppercase text-white/80"
              defaultText={`Introductory Call · ${PRACTICE_CONFIG.consultationMinutes} Minutes`}
            />
            <EditableText
              as="h2"
              id="v4.services.card2.heading"
              label="Service Card 2 · Heading"
              route="/v4/services"
              className="devora-h3 text-white"
              defaultText="Free Consultation — $0"
            />
            <EditableText
              as="p"
              id="v4.services.card2.body"
              label="Service Card 2 · Body"
              route="/v4/services"
              className="text-base text-white/90 leading-relaxed"
              defaultText={`Wondering if you’ll actually click with me before spending $${PRACTICE_CONFIG.sessionFee}? Book a free 15-minute intro conversation. We’ll talk candidly about what brought you here, whether I’m the right fit, and what working together actually looks like.`}
            />
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-white"
              >
                <EditableText id="v4.services.card2.cta" label="Service Card 2 · CTA" route="/v4/services" singleLine interactive defaultText="Request Intro Call" />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 3 — White Linen Mentaya Out-of-Network Eligibility Checker */}
      <section id="v4-mentaya-checker" className="devora-band-linen ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-8">
          <div data-scroll-reveal="" className="space-y-3 text-center">
            <DevoraLabel
              text="Out-of-Network Reimbursement · Mentaya"
              align="center"
              copyId="v4.services.mentaya.eyebrow"
              copyLabel="Mentaya · Eyebrow"
              copyRoute="/v4/services"
            />
            <EditableText
              as="h2"
              id="v4.services.mentaya.heading"
              label="Mentaya · Heading"
              route="/v4/services"
              className="devora-h2 text-[var(--devora-ink)]"
              defaultText="Check Your OON Benefits"
            />
            <EditableText
              as="p"
              id="v4.services.mentaya.body"
              label="Mentaya · Body"
              route="/v4/services"
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] max-w-2xl mx-auto leading-relaxed"
              defaultText="Your insurance may reimburse you for visits with an out-of-network provider. Check your coverage below right now with just your insurance member ID. I provide a superbill you can submit directly for free—or submit claims through Mentaya for just 5% per claim."
            />
          </div>

          <div
            data-scroll-reveal=""
            className="ds-card border-[var(--devora-border)] bg-white p-3 sm:p-5"
          >
            <iframe
              src={PRACTICE_CONFIG.mentayaWidgetUrl}
              title="Check Mentaya Out-of-Network Eligibility"
              width="100%"
              height="420"
              loading="lazy"
              className="w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* SECTION 4 — White Alternating Specialties Showcase */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-16">
          <div className="max-w-2xl space-y-3">
            <div data-scroll-reveal="">
              <DevoraLabel
                text="Specialties & Populations"
                copyId="v4.services.specialties.eyebrow"
                copyLabel="Specialties · Eyebrow"
                copyRoute="/v4/services"
              />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Who I Work Best With"
              className="devora-h2"
              animStyle={animStyle}
              copyId="v4.services.specialties.heading"
              copyLabel="Specialties · Heading"
              copyRoute="/v4/services"
            />
          </div>

          {/* Row 1: Aviation Personnel */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <figure
              data-image-reveal=""
              className="lg:col-span-6 overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-navy-deep)]"
            >
              <img
                src={assetUrl('media/saab-340.jpg')}
                alt="Red and silver Saab 340 turboprop aircraft on tarmac with ramp marshaller"
                width={1600}
                height={1200}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              <EditableText
                as="figcaption"
                id="v4.services.aviation.caption"
                label="Specialty Aviation · Photo Caption"
                route="/v4/services"
                singleLine
                className="px-4 py-2.5 text-xs text-white/80 bg-[var(--devora-navy-deep)]"
                defaultText="Yes, that’s a Saab 340. I flew on it. It was loud."
              />
            </figure>

            <div data-scroll-reveal="" className="lg:col-span-6 space-y-4">
              <EditableText
                as="p"
                id="v4.services.aviation.kicker"
                label="Specialty Aviation · Kicker"
                route="/v4/services"
                singleLine
                className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold"
                defaultText="Pilots · Controllers · Flight Attendants"
              />
              <EditableText
                as="h3"
                id="v4.services.aviation.heading"
                label="Specialty Aviation · Heading"
                route="/v4/services"
                className="devora-h3 text-[var(--devora-ink)]"
                defaultText="Aviation Personnel"
              />
              <EditableText
                as="p"
                id="v4.services.aviation.p1"
                label="Specialty Aviation · Paragraph 1"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="You’re under a tremendous amount of stress—the kind that the general public just doesn’t understand—and you haven’t dared to deal with it because you’re afraid of getting grounded."
              />
              <EditableText
                as="p"
                id="v4.services.aviation.p2"
                label="Specialty Aviation · Paragraph 2"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="At long last, things are changing. The FAA announced new guidance in May of 2026 encouraging pilots and air traffic controllers to seek mental health counseling, and on September 24 the US Senate unanimously passed the Aviation Medication Transparency Act of 2026."
                richFallback={
                  <>
                    At long last, things are changing. The FAA announced{' '}
                    <a
                      href={AVIATION_LINKS.faaTherapyFaq}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[var(--devora-umber)] hover:text-[var(--devora-ink)]"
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
                      className="underline font-semibold text-[var(--devora-umber)] hover:text-[var(--devora-ink)]"
                    >
                      Aviation Medication Transparency Act of 2026
                    </a>
                    .
                  </>
                }
              />
              <div className="pt-2">
                <Link
                  to="/v4/aviation-professionals"
                  className="devora-btn-outline-dark"
                >
                  <EditableText id="v4.services.aviation.cta" label="Specialty Aviation · CTA" route="/v4/services" singleLine interactive defaultText="Read Aviation Briefing & FAA FAQs" />
                </Link>
              </div>
            </div>
          </article>

          {/* Row 2: Musicians, Performers, Artists, Actors */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <div data-scroll-reveal="" className="order-2 lg:order-1 lg:col-span-6 space-y-4">
              <EditableText
                as="p"
                id="v4.services.performers.kicker"
                label="Specialty Performers · Kicker"
                route="/v4/services"
                singleLine
                className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold"
                defaultText="Stage · Broadcast · Studio"
              />
              <EditableText
                as="h3"
                id="v4.services.performers.heading"
                label="Specialty Performers · Heading"
                route="/v4/services"
                className="devora-h3 text-[var(--devora-ink)]"
                defaultText="Musicians · Performers · Artists · Actors"
              />
              <EditableText
                as="p"
                id="v4.services.performers.p1"
                label="Specialty Performers · Paragraph"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="You may be struggling with crippling performance anxiety and self-doubt. I know what it feels like to be under that pressure and have your mind go completely blank. Let’s talk about the forces at work—external and internal—that combine to knock you off-balance in critical situations."
                richFallback={
                  <>
                    You may be struggling with crippling performance anxiety and
                    self-doubt.{' '}
                    <Link
                      to="/v4/blog/promoted"
                      className="underline font-semibold text-[var(--devora-umber)] hover:text-[var(--devora-ink)]"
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
                  className="devora-btn-primary"
                >
                  <EditableText id="v4.services.performers.cta1" label="Specialty Performers · Primary CTA" route="/v4/services" singleLine interactive defaultText="Get Started Now" />
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link to="/v4/blog/promoted" className="devora-btn-outline-dark">
                  <EditableText id="v4.services.performers.cta2" label="Specialty Performers · Secondary CTA" route="/v4/services" singleLine interactive defaultText="Read “Promoted *”" />
                </Link>
              </div>
            </div>

            <figure
              data-image-reveal=""
              className="order-1 lg:order-2 lg:col-span-6 overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
            >
              <img
                src={assetUrl('media/piano-sheet-music.jpg')}
                alt="Open sheet music on an upright piano"
                width={1600}
                height={1067}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </figure>
          </article>

          {/* Row 3: University Students & PhD Candidates */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <figure
              data-image-reveal=""
              className="lg:col-span-6 overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
            >
              <img
                src={assetUrl('media/phd-books.jpg')}
                alt="Person standing against a brick wall holding a tall stack of encyclopedia volumes in front of their face"
                width={1174}
                height={1600}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </figure>

            <div data-scroll-reveal="" className="lg:col-span-6 space-y-4">
              <EditableText
                as="p"
                id="v4.services.students.kicker"
                label="Specialty Students · Kicker"
                route="/v4/services"
                singleLine
                className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold"
                defaultText="Higher Education · Graduate Research"
              />
              <EditableText
                as="h3"
                id="v4.services.students.heading"
                label="Specialty Students · Heading"
                route="/v4/services"
                className="devora-h3 text-[var(--devora-ink)]"
                defaultText="University Students & PhD Candidates"
              />
              <EditableText
                as="p"
                id="v4.services.students.p1"
                label="Specialty Students · Paragraph 1"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="Ten years in university housing taught me about the wide variety of stressors that burden students. If you’re struggling with social adjustment, homesickness, uncertainty about the future, or the downright academic rigor of your program, I can help."
              />
              <EditableText
                as="p"
                id="v4.services.students.p2"
                label="Specialty Students · Paragraph 2"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="I have significant experience with graduate students and PhD candidates at any stage of the journey. If you’re paralyzed by procrastination, clashing with your advisor, or terrified of what your dissertation committee will think, let’s figure it out."
              />
            </div>
          </article>

          {/* Row 4: Managers, Leaders & Adult Children of Narcissistic Parents */}
          <article className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
            <div data-scroll-reveal="" className="order-2 lg:order-1 lg:col-span-6 space-y-4">
              <EditableText
                as="p"
                id="v4.services.leaders.kicker"
                label="Specialty Leaders · Kicker"
                route="/v4/services"
                singleLine
                className="devora-meta text-xs uppercase text-[var(--devora-umber)] font-semibold"
                defaultText="Leadership · Family Dynamics · Boundaries"
              />
              <EditableText
                as="h3"
                id="v4.services.leaders.heading"
                label="Specialty Leaders · Heading"
                route="/v4/services"
                className="devora-h3 text-[var(--devora-ink)]"
                defaultText="Managers & Adult Children of Narcissistic Parents"
              />
              <EditableText
                as="p"
                id="v4.services.leaders.p1"
                label="Specialty Leaders · Paragraph"
                route="/v4/services"
                className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="Whether you’re carrying a major launch on your shoulders while waiting to be “found out,” or still caught in cycles of people-pleasing shaped by narcissistic or abusive parents, we’ll unravel the hidden agendas running your inner voice—and help you stand firmly in your own life."
              />
            </div>

            <figure
              data-image-reveal=""
              className="order-1 lg:order-2 lg:col-span-6 overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
            >
              <img
                src={assetUrl('media/red-seat-fenway.jpg')}
                alt="Lone red stadium seat standing out in a sea of green seats"
                width={1600}
                height={1063}
                loading="lazy"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </figure>
          </article>
        </div>
      </section>
    </div>
  );
}
