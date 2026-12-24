import type { CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink, FileCheck2, Plane } from 'lucide-react';
import {
  AVIATION_FAQS,
  AVIATION_LINKS,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import { FaqAccordion } from '../components/FaqAccordion';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

const OFFICIAL_RESOURCES = [
  {
    label: 'FAA Therapy & Counseling FAQs for Pilots & ATCS',
    href: AVIATION_LINKS.faaTherapyFaq,
  },
  {
    label: 'FAA Information for Psychotherapists Treating Pilots & ATCS',
    href: AVIATION_LINKS.faaPsychotherapists,
  },
  {
    label: 'FAA Pilot Mental Fitness Hub',
    href: AVIATION_LINKS.faaMentalFitness,
  },
  {
    label: 'Most Common Reported Medical Conditions (FAA)',
    href: AVIATION_LINKS.faaCommonConditions,
  },
  {
    label: 'Pilot Mental Health Campaign (PMHC) Provider Considerations',
    href: AVIATION_LINKS.pmhcGuide,
  },
  {
    label: 'Federal Air Surgeon Dr. Susan Northrup on Pilot Mental Health',
    href: AVIATION_LINKS.federalAirSurgeonVideo,
  },
];

export function AviationPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Full-Bleed Vermilion Aviation Hero */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-7 space-y-6">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="inline-flex items-center gap-2 font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
            >
              <Plane className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v2.aviation.hero.eyebrow"
                label="Aviation Hero · Eyebrow"
                route="/v2/aviation-professionals"
                singleLine
                defaultText="PILOTS · AIR TRAFFIC CONTROL SPECIALISTS · FLIGHT ATTENDANTS"
              />
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              <EditableText
                id="v2.aviation.hero.title"
                label="Aviation Hero · Headline"
                route="/v2/aviation-professionals"
                defaultText="Pilots are people, too."
                richFallback={
                  <>
                    Pilots are
                    <br />
                    people, too.
                  </>
                }
              />
            </h1>

            <EditableText
              as="p"
              id="v2.aviation.hero.quote"
              label="Aviation Hero · Subheadline"
              route="/v2/aviation-professionals"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-cream)]"
              defaultText="You don’t have to choose between your career and your health."
            />

            <EditableText
              as="p"
              id="v2.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v2/aviation-professionals"
              dataHeroEnter
              style={{ '--stagger': 3 } as CSSProperties}
              className="font-prose text-base sm:text-lg opacity-95 max-w-2xl leading-relaxed"
              defaultText="Flying is a core part of your identity—and your livelihood. Whether you’ve been thinking about therapy while worried it could ground you, your medical application got deferred and you need a therapist to help get you back in the sky, or you’re a flight attendant at your breaking point, you need care from a clinician who knows your world."
            />

            <div
              data-hero-enter=""
              style={{ '--stagger': 4 } as CSSProperties}
              className="pt-2"
            >
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <EditableText
                  id="v2.aviation.hero.cta"
                  label="Aviation Hero · CTA"
                  route="/v2/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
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
                src={assetUrl('media/discovery-flight.jpg')}
                alt="Jonathan Farr inside small aircraft cockpit wearing David Clark headset during a discovery flight"
                width={1600}
                height={1200}
                className="w-full h-auto aspect-[4/3] object-cover object-top v2-media-zoom"
              />
              <EditableText
                as="figcaption"
                id="v2.aviation.hero.caption"
                label="Aviation Hero · Photo Caption"
                route="/v2/aviation-professionals"
                singleLine
                className="bg-[var(--meriden-espresso)] text-[var(--meriden-cream)] px-4 py-2.5 font-condensed text-xs uppercase tracking-widest"
                defaultText="Me on a discovery flight from Minuteman Airport (6B6)"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Aviation-Informed Care & Collaborative Documentation */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap">
          <div className="lg:col-span-7 space-y-5 reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.aviation.care.eyebrow"
              label="Aviation Care · Eyebrow"
              route="/v2/aviation-professionals"
              singleLine
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]"
              defaultText="AVIATION-INFORMED COUNSELING · 12+ YEARS EXPERIENCE"
            />
            <EditableText
              as="h2"
              id="v2.aviation.care.heading"
              label="Aviation Care · Heading"
              route="/v2/aviation-professionals"
              className="font-display type-h2 text-[var(--meriden-vermilion)]"
              defaultText="Transparent documentation. Zero surprises."
            />
            <EditableText
              as="p"
              id="v2.aviation.care.p1"
              label="Aviation Care · Paragraph 1"
              route="/v2/aviation-professionals"
              className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="I come to this work with a passion for human flight and a strong awareness of your context: constant crossing of time zones, stretches away from family, and the daily uncertainties of the job so you don’t have to spend half your session explaining how aviation works."
            />
            <EditableText
              as="p"
              id="v2.aviation.care.p2"
              label="Aviation Care · Paragraph 2"
              route="/v2/aviation-professionals"
              className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="I’ll bring my knowledge, enthusiasm, and skill with clinical documentation. When the FAA requests records, I know how to satisfy those requirements—and it is always a transparent, collaborative process where you review every word before anything is shared."
              richFallback={
                <>
                  <strong>I’ll bring</strong> my knowledge, enthusiasm, and skill
                  with clinical documentation. When the FAA requests records, I know
                  how to satisfy those requirements—and it is always a{' '}
                  <strong>transparent, collaborative process</strong> where you
                  review every word before anything is shared.
                </>
              }
            />
            <EditableText
              as="p"
              id="v2.aviation.care.p3"
              label="Aviation Care · Paragraph 3"
              route="/v2/aviation-professionals"
              className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="You’ll bring a desire for change and a willingness to be candid. Apprehension, confusion, worry, frustration—all of that is welcome in the room."
              richFallback={
                <>
                  <strong>You’ll bring</strong> a desire for change and a
                  willingness to be candid. Apprehension, confusion, worry,
                  frustration—all of that is welcome in the room.
                </>
              }
            />
          </div>

          <aside
            aria-label="Official FAA & PMHC Resources"
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="lg:col-span-5 ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/75 p-7 sm:p-8 space-y-5 reveal-on-scroll"
          >
            <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-vermilion)] border-b border-[var(--meriden-vermilion)]/20 pb-3">
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v2.aviation.resources.eyebrow"
                label="Aviation Resources · Eyebrow"
                route="/v2/aviation-professionals"
                singleLine
                defaultText="THINGS ARE CHANGING // OFFICIAL FAA & PMHC LINKS"
              />
            </div>
            <EditableText
              as="p"
              id="v2.aviation.resources.intro"
              label="Aviation Resources · Intro"
              route="/v2/aviation-professionals"
              className="font-prose text-sm text-[var(--meriden-espresso)]"
              defaultText="Up until recently, aviation mental health was left in the shadows. These official resources outline your rights and pathways:"
            />
            <ul className="space-y-1.5 list-none p-0 m-0">
              {OFFICIAL_RESOURCES.map((res, idx) => (
                <li key={res.href}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v2-resource-link flex items-start justify-between gap-3 text-sm font-prose font-medium text-[var(--meriden-terracotta)] hover:text-[var(--meriden-vermilion)] underline decoration-1 underline-offset-4"
                  >
                    <EditableText
                      id={`v2.aviation.resources.item.${idx}`}
                      label={`Aviation Resource #${idx + 1}`}
                      route="/v2/aviation-professionals"
                      interactive
                      defaultText={res.label}
                    />
                    <ExternalLink
                      className="w-4 h-4 shrink-0 mt-0.5 v2-icon-ur"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* SECTION 3 — Complete 5-Question Aviation FAQ Accordion */}
      <section className="bg-[var(--meriden-cream)] border-t-2 border-[var(--meriden-vermilion)]/15 ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div className="space-y-2 reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.aviation.faq.eyebrow"
              label="Aviation FAQ · Eyebrow"
              route="/v2/aviation-professionals"
              singleLine
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-vermilion)]"
              defaultText="FAA REPORTING, DIAGNOSIS & MEDICATION"
            />
            <EditableText
              as="h2"
              id="v2.aviation.faq.heading"
              label="Aviation FAQ · Heading"
              route="/v2/aviation-professionals"
              className="font-display type-h2 text-[var(--meriden-vermilion)]"
              defaultText="Still Have Questions?"
            />
          </div>

          <FaqAccordion
            items={AVIATION_FAQS}
            groupName="aviation-faq"
            scope="aviation"
            route="/v2/aviation-professionals"
          />

          <div className="pt-4 reveal-on-scroll">
            <a
              href={PRACTICE_CONFIG.introCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-solid"
            >
              <EditableText
                id="v2.aviation.footer.cta"
                label="Aviation Footer · CTA"
                route="/v2/aviation-professionals"
                singleLine
                interactive
                defaultText="Book Your Free 15-Minute Consultation"
              />
              <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
