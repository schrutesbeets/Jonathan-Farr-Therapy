import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Receipt, Video } from 'lucide-react';
import { AVIATION_LINKS, PRACTICE_CONFIG } from '../data/siteContent';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function ServicesPage() {
  return (
    <div className="overflow-x-clip">
      {/* BAND 1 — Dark Pine Services Hero */}
      <section className="fletcher-band-black ds-section fletcher-hero-offset">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-7 space-y-6">
            <EditableText
              as="p"
              id="v3.services.hero.eyebrow"
              label="Services Hero · Eyebrow"
              route="/v3/services"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
              defaultText={`1×1 Online Therapy · $${PRACTICE_CONFIG.sessionFee} / ${PRACTICE_CONFIG.sessionMinutes} Minutes · Massachusetts`}
            />
            <EditableText
              as="h1"
              id="v3.services.hero.title"
              label="Services Hero · Headline"
              route="/v3/services"
              dataHeroEnter
              style={{ '--stagger': 1 } as CSSProperties}
              className="fletcher-h1 text-[var(--fletcher-on-pine)]"
              defaultText="Let’s put your unique story into context."
            />
            <EditableText
              as="p"
              id="v3.services.hero.body"
              label="Services Hero · Body"
              route="/v3/services"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="text-base sm:text-lg text-[var(--fletcher-on-pine-muted)] max-w-2xl leading-relaxed"
              defaultText="I specialize in helping high-achieving adults—including aviation professionals—struggling with imposter syndrome, family relationships, and performance anxiety stop negative self-talk and finally ally with helpful beliefs."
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
                className="fletcher-btn-primary"
              >
                <EditableText id="v3.services.hero.cta-primary" label="Services Hero · Primary CTA" route="/v3/services" singleLine interactive defaultText="Schedule Free 15-Min Consult" />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
              <a href="#v3-mentaya-checker" className="fletcher-btn-outline-light">
                <EditableText id="v3.services.hero.cta-secondary" label="Services Hero · Secondary CTA" route="/v3/services" singleLine interactive defaultText="Check OON Benefits" />
              </a>
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-5"
          >
            <figure className="v3-media-frame-zoom overflow-hidden ds-media-frame border-[var(--fletcher-border-dark)] bg-[var(--fletcher-cypress)]">
              <img
                src={assetUrl('media/studio-mic.jpg')}
                alt="Vintage metallic condenser microphone under warm stage lighting"
                width={1600}
                height={1067}
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* BAND 2 — Celadon Mist Service & Fee Ledger */}
      <section className="fletcher-band-white ds-section">
        <div className="ds-container grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
          <article
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="v3-card-interactive ds-card border-[var(--fletcher-border)] bg-[var(--fletcher-mist-alt)]/45 p-8 sm:p-10 space-y-5 reveal-on-scroll"
          >
            <EditableText
              as="p"
              id="v3.services.card1.eyebrow"
              label="Service Card 1 · Eyebrow"
              route="/v3/services"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
              defaultText="Individual Teletherapy · 55 Minutes"
            />
            <EditableText
              as="h2"
              id="v3.services.card1.heading"
              label="Service Card 1 · Heading"
              route="/v3/services"
              className="fletcher-h3 text-[var(--fletcher-pine)]"
              defaultText={`1×1 Virtual Sessions — $${PRACTICE_CONFIG.sessionFee}`}
            />
            <EditableText
              as="p"
              id="v3.services.card1.body"
              label="Service Card 1 · Body"
              route="/v3/services"
              className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="I shifted to 100% online teletherapy for adults across Massachusetts. Choosing not to contract with insurance panels means the only people who dictate what happens in the treatment session are you and me."
              richFallback={
                <>
                  I shifted to 100% online teletherapy for adults across
                  Massachusetts. Choosing not to contract with insurance panels
                  means the only people who dictate what happens in the treatment
                  session are <strong className="text-[var(--fletcher-pine)]">you and me</strong>.
                </>
              }
            />
            <div className="flex flex-wrap gap-5 text-xs fletcher-meta uppercase text-[var(--fletcher-cypress)] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Video className="w-4 h-4 text-[var(--fletcher-rust)]" aria-hidden="true" />
                <EditableText id="v3.services.card1.tag1" label="Service Card 1 · Tag 1" route="/v3/services" singleLine defaultText="Mon–Thu Openings" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Receipt className="w-4 h-4 text-[var(--fletcher-rust)]" aria-hidden="true" />
                <EditableText id="v3.services.card1.tag2" label="Service Card 1 · Tag 2" route="/v3/services" singleLine defaultText="Monthly Superbills" />
              </span>
            </div>
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fletcher-btn-outline-dark"
              >
                <EditableText id="v3.services.card1.cta" label="Service Card 1 · CTA" route="/v3/services" singleLine interactive defaultText="Client Portal & Scheduling" />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="v3-card-interactive ds-card border-[var(--fletcher-border)] bg-[var(--fletcher-mist-alt)]/45 p-8 sm:p-10 space-y-5 reveal-on-scroll"
          >
            <EditableText
              as="p"
              id="v3.services.card2.eyebrow"
              label="Service Card 2 · Eyebrow"
              route="/v3/services"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
              defaultText="Introductory Call · 15 Minutes"
            />
            <EditableText
              as="h2"
              id="v3.services.card2.heading"
              label="Service Card 2 · Heading"
              route="/v3/services"
              className="fletcher-h3 text-[var(--fletcher-pine)]"
              defaultText="Free Consultation — $0"
            />
            <EditableText
              as="p"
              id="v3.services.card2.body"
              label="Service Card 2 · Body"
              route="/v3/services"
              className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText={`Wondering if you’ll actually click with me before spending $${PRACTICE_CONFIG.sessionFee}? Book a free 15-minute intro conversation. We’ll talk candidly about what brought you here, whether I’m the right fit, and what working together actually looks like.`}
            />
            <div className="pt-4">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fletcher-btn-primary"
              >
                <EditableText id="v3.services.card2.cta" label="Service Card 2 · CTA" route="/v3/services" singleLine interactive defaultText="Request Intro Call" />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* BAND 3 — Slate Cypress Mentaya Out-of-Network Eligibility Checker */}
      <section id="v3-mentaya-checker" className="fletcher-band-dark ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-8">
          <div className="space-y-3 text-center reveal-on-scroll">
            <EditableText
              as="p"
              id="v3.services.mentaya.eyebrow"
              label="Mentaya · Eyebrow"
              route="/v3/services"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-cypress-muted)]"
              defaultText="Out-of-Network Reimbursement // Mentaya"
            />
            <EditableText
              as="h2"
              id="v3.services.mentaya.heading"
              label="Mentaya · Heading"
              route="/v3/services"
              className="fletcher-h2 text-[var(--fletcher-on-cypress)]"
              defaultText="Check Your OON Benefits"
            />
            <EditableText
              as="p"
              id="v3.services.mentaya.body"
              label="Mentaya · Body"
              route="/v3/services"
              className="text-base sm:text-lg text-[var(--fletcher-on-cypress-muted)] max-w-2xl mx-auto leading-relaxed"
              defaultText="Your insurance may reimburse you for visits with an out-of-network provider. Check your coverage below right now with just your insurance member ID. I provide a superbill you can submit directly for free—or submit claims through Mentaya for just 5% per claim."
            />
          </div>

          <div className="ds-card border-[var(--fletcher-border-dark)] bg-white p-3 sm:p-5 reveal-on-scroll">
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

      {/* BAND 4 — Who I Work Best With (Alternating 50/50 Fletcher Splits) */}
      <section className="fletcher-band-white border-b border-[var(--fletcher-border)]">
        <div className="ds-section text-center space-y-2 border-b border-[var(--fletcher-border)] reveal-on-scroll">
          <EditableText
            as="p"
            id="v3.services.specialties.eyebrow"
            label="Specialties · Eyebrow"
            route="/v3/services"
            singleLine
            className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
            defaultText="Specialties & Populations"
          />
          <EditableText
            as="h2"
            id="v3.services.specialties.heading"
            label="Specialties · Heading"
            route="/v3/services"
            className="fletcher-h2 text-[var(--fletcher-pine)]"
            defaultText="Who I Work Best With"
          />
        </div>

        {/* Row 1: Aviation Personnel */}
        <article className="fletcher-split-50 border-b border-[var(--fletcher-border)]">
          <figure className="v3-split-media relative overflow-clip bg-[var(--fletcher-pine)] min-h-[22rem] lg:min-h-full">
            <img
              src={assetUrl('media/saab-340.jpg')}
              alt="Red and silver Saab 340 turboprop aircraft on tarmac with ramp marshaller"
              width={1600}
              height={1200}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <EditableText
              as="figcaption"
              id="v3.services.aviation.caption"
              label="Specialty Aviation · Photo Caption"
              route="/v3/services"
              singleLine
              className="absolute bottom-0 inset-x-0 bg-[var(--fletcher-pine)]/90 text-[var(--fletcher-on-pine)] px-5 py-2.5 fletcher-meta text-xs"
              defaultText="Yes, that’s a Saab 340. I flew on it. It was loud."
            />
          </figure>

          <div className="flex items-center justify-center px-6 py-14 sm:px-12 lg:px-16">
            <div className="max-w-lg space-y-4 reveal-on-scroll v3-reveal-from-right">
              <EditableText
                as="p"
                id="v3.services.aviation.kicker"
                label="Specialty Aviation · Kicker"
                route="/v3/services"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Pilots · Controllers · Flight Attendants"
              />
              <EditableText
                as="h3"
                id="v3.services.aviation.heading"
                label="Specialty Aviation · Heading"
                route="/v3/services"
                className="fletcher-h3 text-[var(--fletcher-pine)]"
                defaultText="Aviation Personnel"
              />
              <EditableText
                as="p"
                id="v3.services.aviation.p1"
                label="Specialty Aviation · Paragraph 1"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="You’re under a tremendous amount of stress—the kind that the general public just doesn’t understand—and you haven’t dared to deal with it because you’re afraid of getting grounded."
              />
              <EditableText
                as="p"
                id="v3.services.aviation.p2"
                label="Specialty Aviation · Paragraph 2"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="At long last, things are changing. The FAA announced new guidance in May of 2026 encouraging pilots and air traffic controllers to seek mental health counseling, and on September 24 the US Senate unanimously passed the Aviation Medication Transparency Act of 2026."
                richFallback={
                  <>
                    At long last, things are changing. The FAA announced{' '}
                    <a
                      href={AVIATION_LINKS.faaTherapyFaq}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-[var(--fletcher-rust)] hover:text-[var(--fletcher-oxblood)]"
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
                      className="underline font-semibold text-[var(--fletcher-rust)] hover:text-[var(--fletcher-oxblood)]"
                    >
                      Aviation Medication Transparency Act of 2026
                    </a>
                    .
                  </>
                }
              />
              <div className="pt-2">
                <Link
                  to="/v3/aviation-professionals"
                  className="fletcher-btn-outline-dark"
                >
                  <EditableText id="v3.services.aviation.cta" label="Specialty Aviation · CTA" route="/v3/services" singleLine interactive defaultText="Read Aviation Briefing & FAA FAQs" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Row 2: Musicians, Performers, Artists, Actors */}
        <article className="fletcher-split-50 border-b border-[var(--fletcher-border)]">
          <div className="order-2 lg:order-1 flex items-center justify-center px-6 py-14 sm:px-12 lg:px-16">
            <div className="max-w-lg space-y-4 reveal-on-scroll v3-reveal-from-left">
              <EditableText
                as="p"
                id="v3.services.performers.kicker"
                label="Specialty Performers · Kicker"
                route="/v3/services"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Stage · Broadcast · Studio"
              />
              <EditableText
                as="h3"
                id="v3.services.performers.heading"
                label="Specialty Performers · Heading"
                route="/v3/services"
                className="fletcher-h3 text-[var(--fletcher-pine)]"
                defaultText="Musicians · Performers · Artists · Actors"
              />
              <EditableText
                as="p"
                id="v3.services.performers.p1"
                label="Specialty Performers · Paragraph"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="You may be struggling with crippling performance anxiety and self-doubt. I know what it feels like to be under that pressure and have your mind go completely blank. Let’s talk about the forces at work—external and internal—that combine to knock you off-balance in critical situations."
                richFallback={
                  <>
                    You may be struggling with crippling performance anxiety and
                    self-doubt.{' '}
                    <Link
                      to="/v3/blog/promoted"
                      className="underline font-semibold text-[var(--fletcher-rust)] hover:text-[var(--fletcher-oxblood)]"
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
                  className="fletcher-btn-primary"
                >
                  <EditableText id="v3.services.performers.cta1" label="Specialty Performers · Primary CTA" route="/v3/services" singleLine interactive defaultText="Get Started Now" />
                  <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
                </a>
                <Link to="/v3/blog/promoted" className="fletcher-btn-outline-dark">
                  <EditableText id="v3.services.performers.cta2" label="Specialty Performers · Secondary CTA" route="/v3/services" singleLine interactive defaultText="Read “Promoted *”" />
                </Link>
              </div>
            </div>
          </div>

          <figure className="v3-split-media order-1 lg:order-2 relative overflow-clip bg-[var(--fletcher-pine)] min-h-[22rem] lg:min-h-full">
            <img
              src={assetUrl('media/piano-sheet-music.jpg')}
              alt="Open sheet music on an upright piano"
              width={1600}
              height={1067}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </figure>
        </article>

        {/* Row 3: University Students & PhD Candidates */}
        <article className="fletcher-split-50 border-b border-[var(--fletcher-border)]">
          <figure className="v3-split-media relative overflow-clip bg-[var(--fletcher-pine)] min-h-[22rem] lg:min-h-full">
            <img
              src={assetUrl('media/phd-books.jpg')}
              alt="Person standing against a brick wall holding a tall stack of encyclopedia volumes in front of their face"
              width={1174}
              height={1600}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </figure>

          <div className="flex items-center justify-center px-6 py-14 sm:px-12 lg:px-16">
            <div className="max-w-lg space-y-4 reveal-on-scroll v3-reveal-from-right">
              <EditableText
                as="p"
                id="v3.services.students.kicker"
                label="Specialty Students · Kicker"
                route="/v3/services"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Higher Education · Graduate Research"
              />
              <EditableText
                as="h3"
                id="v3.services.students.heading"
                label="Specialty Students · Heading"
                route="/v3/services"
                className="fletcher-h3 text-[var(--fletcher-pine)]"
                defaultText="University Students & PhD Candidates"
              />
              <EditableText
                as="p"
                id="v3.services.students.p1"
                label="Specialty Students · Paragraph 1"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="Ten years in university housing taught me about the wide variety of stressors that burden students. If you’re struggling with social adjustment, homesickness, uncertainty about the future, or the downright academic rigor of your program, I can help."
              />
              <EditableText
                as="p"
                id="v3.services.students.p2"
                label="Specialty Students · Paragraph 2"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="I have significant experience with graduate students and PhD candidates at any stage of the journey. If you’re paralyzed by procrastination, clashing with your advisor, or terrified of what your dissertation committee will think, let’s figure it out."
              />
            </div>
          </div>
        </article>

        {/* Row 4: Managers, Leaders & Adult Children of Narcissistic Parents */}
        <article className="fletcher-split-50">
          <div className="order-2 lg:order-1 flex items-center justify-center px-6 py-14 sm:px-12 lg:px-16">
            <div className="max-w-lg space-y-4 reveal-on-scroll v3-reveal-from-left">
              <EditableText
                as="p"
                id="v3.services.leaders.kicker"
                label="Specialty Leaders · Kicker"
                route="/v3/services"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Leadership · Family Dynamics · Boundaries"
              />
              <EditableText
                as="h3"
                id="v3.services.leaders.heading"
                label="Specialty Leaders · Heading"
                route="/v3/services"
                className="fletcher-h3 text-[var(--fletcher-pine)]"
                defaultText="Managers & Adult Children of Narcissistic Parents"
              />
              <EditableText
                as="p"
                id="v3.services.leaders.p1"
                label="Specialty Leaders · Paragraph"
                route="/v3/services"
                className="text-base text-[var(--fletcher-pine)]/85 leading-relaxed"
                defaultText="Whether you’re carrying a major launch on your shoulders while waiting to be “found out,” or still caught in cycles of people-pleasing shaped by narcissistic or abusive parents, we’ll unravel the hidden agendas running your inner voice—and help you stand firmly in your own life."
              />
            </div>
          </div>

          <figure className="v3-split-media order-1 lg:order-2 relative overflow-clip bg-[var(--fletcher-pine)] min-h-[22rem] lg:min-h-full">
            <img
              src={assetUrl('media/red-seat-fenway.jpg')}
              alt="Lone red stadium seat standing out in a sea of green seats"
              width={1600}
              height={1063}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </figure>
        </article>
      </section>
    </div>
  );
}
