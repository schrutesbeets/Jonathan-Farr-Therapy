import type { CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink, FileCheck2, Plane } from 'lucide-react';
import {
  AVIATION_FAQS,
  AVIATION_LINKS,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import { FletcherFaqAccordion } from '../components/FletcherFaqAccordion';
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
      {/* BAND 1 — Dark Pine Aviation Hero */}
      <section className="fletcher-band-black ds-section fletcher-hero-offset">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-7 space-y-6">
            <div
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="inline-flex items-center gap-2 fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
            >
              <Plane className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v3.aviation.hero.eyebrow"
                label="Aviation Hero · Eyebrow"
                route="/v3/aviation-professionals"
                singleLine
                defaultText="Pilots · Air Traffic Control Specialists · Flight Attendants"
              />
            </div>

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="fletcher-h1 text-[var(--fletcher-on-pine)]"
            >
              <EditableText
                id="v3.aviation.hero.title"
                label="Aviation Hero · Headline"
                route="/v3/aviation-professionals"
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
              id="v3.aviation.hero.quote"
              label="Aviation Hero · Subheadline"
              route="/v3/aviation-professionals"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="fletcher-display text-2xl sm:text-3xl text-[var(--fletcher-on-pine)]"
              defaultText="You don’t have to choose between your career and your health."
            />

            <EditableText
              as="p"
              id="v3.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v3/aviation-professionals"
              dataHeroEnter
              style={{ '--stagger': 3 } as CSSProperties}
              className="text-base sm:text-lg text-[var(--fletcher-on-pine-muted)] max-w-2xl leading-relaxed"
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
                className="fletcher-btn-primary"
              >
                <EditableText
                  id="v3.aviation.hero.cta"
                  label="Aviation Hero · CTA"
                  route="/v3/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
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
                src={assetUrl('media/discovery-flight.jpg')}
                alt="Jonathan Farr inside small aircraft cockpit wearing David Clark headset during a discovery flight"
                width={1600}
                height={1200}
                className="w-full h-auto aspect-[4/3] object-cover object-top"
              />
              <EditableText
                as="figcaption"
                id="v3.aviation.hero.caption"
                label="Aviation Hero · Photo Caption"
                route="/v3/aviation-professionals"
                singleLine
                className="px-4 py-2.5 fletcher-meta text-xs text-[var(--fletcher-on-pine-muted)]"
                defaultText="Me on a discovery flight from Minuteman Airport (6B6)"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* BAND 2 — Celadon Mist Collaborative Documentation & Official FAA Links */}
      <section className="fletcher-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap">
          <div className="lg:col-span-7 space-y-5 reveal-on-scroll">
            <EditableText
              as="p"
              id="v3.aviation.care.eyebrow"
              label="Aviation Care · Eyebrow"
              route="/v3/aviation-professionals"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
              defaultText="Aviation-Informed Counseling · 12+ Years Experience"
            />
            <EditableText
              as="h2"
              id="v3.aviation.care.heading"
              label="Aviation Care · Heading"
              route="/v3/aviation-professionals"
              className="fletcher-h2 text-[var(--fletcher-pine)]"
              defaultText="Transparent documentation. Zero surprises."
            />
            <EditableText
              as="p"
              id="v3.aviation.care.p1"
              label="Aviation Care · Paragraph 1"
              route="/v3/aviation-professionals"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="I come to this work with a passion for human flight and a strong awareness of your context: constant crossing of time zones, stretches away from family, and the daily uncertainties of the job so you don’t have to spend half your session explaining how aviation works."
            />
            <EditableText
              as="p"
              id="v3.aviation.care.p2"
              label="Aviation Care · Paragraph 2"
              route="/v3/aviation-professionals"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="I’ll bring my knowledge, enthusiasm, and skill with clinical documentation. When the FAA requests records, I know how to satisfy those requirements—and it is always a transparent, collaborative process where you review every word before anything is shared."
              richFallback={
                <>
                  <strong className="text-[var(--fletcher-pine)]">I’ll bring</strong> my
                  knowledge, enthusiasm, and skill with clinical documentation. When
                  the FAA requests records, I know how to satisfy those
                  requirements—and it is always a{' '}
                  <strong className="text-[var(--fletcher-pine)]">
                    transparent, collaborative process
                  </strong>{' '}
                  where you review every word before anything is shared.
                </>
              }
            />
            <EditableText
              as="p"
              id="v3.aviation.care.p3"
              label="Aviation Care · Paragraph 3"
              route="/v3/aviation-professionals"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="You’ll bring a desire for change and a willingness to be candid. Apprehension, confusion, worry, frustration—all of that is welcome in the room."
              richFallback={
                <>
                  <strong className="text-[var(--fletcher-pine)]">You’ll bring</strong> a
                  desire for change and a willingness to be candid. Apprehension,
                  confusion, worry, frustration—all of that is welcome in the room.
                </>
              }
            />
          </div>

          <aside
            aria-label="Official FAA & PMHC Resources"
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="lg:col-span-5 ds-card border-[var(--fletcher-border)] bg-[var(--fletcher-mist-alt)]/55 p-7 sm:p-8 space-y-5 reveal-on-scroll"
          >
            <div className="flex items-center gap-2 fletcher-meta text-xs uppercase text-[var(--fletcher-pine)] border-b border-[var(--fletcher-border)] pb-3">
              <FileCheck2 className="w-4 h-4 text-[var(--fletcher-rust)]" aria-hidden="true" />
              <EditableText
                id="v3.aviation.resources.eyebrow"
                label="Aviation Resources · Eyebrow"
                route="/v3/aviation-professionals"
                singleLine
                defaultText="Things Are Changing // Official FAA & PMHC Links"
              />
            </div>
            <EditableText
              as="p"
              id="v3.aviation.resources.intro"
              label="Aviation Resources · Intro"
              route="/v3/aviation-professionals"
              className="text-sm text-[var(--fletcher-pine)]/85"
              defaultText="Up until recently, aviation mental health was left in the shadows. These official resources outline your rights and pathways:"
            />
            <ul className="space-y-1.5 list-none p-0 m-0">
              {OFFICIAL_RESOURCES.map((res, idx) => (
                <li key={res.href}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-resource-link flex items-start justify-between gap-3 text-sm font-medium text-[var(--fletcher-rust)] hover:text-[var(--fletcher-oxblood)] underline decoration-1 underline-offset-4"
                  >
                    <EditableText
                      id={`v3.aviation.resources.item.${idx}`}
                      label={`Aviation Resource #${idx + 1}`}
                      route="/v3/aviation-professionals"
                      interactive
                      defaultText={res.label}
                    />
                    <ExternalLink
                      className="w-4 h-4 shrink-0 mt-0.5 v3-icon-ur"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* BAND 3 — Slate Cypress Policy Milestone Highlight */}
      <section className="fletcher-band-dark ds-section">
        <div className="max-w-[min(60rem,var(--ds-page-max-width))] mx-auto grid grid-cols-1 md:grid-cols-12 ds-grid-gap items-center reveal-on-scroll">
          <div className="md:col-span-8 space-y-3">
            <EditableText
              as="p"
              id="v3.aviation.policy.eyebrow"
              label="Policy Shift · Eyebrow"
              route="/v3/aviation-professionals"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-cypress-muted)]"
              defaultText="2026 Regulatory Shift"
            />
            <EditableText
              as="h2"
              id="v3.aviation.policy.heading"
              label="Policy Shift · Heading"
              route="/v3/aviation-professionals"
              className="fletcher-h3 text-[var(--fletcher-on-cypress)]"
              defaultText="May 2026 FAA Guidance & Senate Bill 3258"
            />
            <EditableText
              as="p"
              id="v3.aviation.policy.body"
              label="Policy Shift · Body"
              route="/v3/aviation-professionals"
              className="text-base text-[var(--fletcher-on-cypress-muted)] leading-relaxed"
              defaultText="The FAA announced updated guidance encouraging pilots and air traffic controllers to seek mental health counseling, followed by unanimous US Senate passage of the Aviation Medication Transparency Act of 2026. Seeking support earlier protects both your livelihood and your well-being."
            />
          </div>
          <div className="md:col-span-4 md:text-right">
            <a
              href={AVIATION_LINKS.senateBill3258}
              target="_blank"
              rel="noopener noreferrer"
              className="fletcher-btn-outline-light"
            >
              <EditableText id="v3.aviation.policy.cta" label="Policy Shift · CTA" route="/v3/aviation-professionals" singleLine interactive defaultText="Read Bill S.3258" />
              <ExternalLink className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* BAND 4 — Complete 5-Question Aviation FAQ Accordion */}
      <section className="fletcher-band-white ds-section">
        <div className="max-w-[min(58rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div className="space-y-2 reveal-on-scroll">
            <EditableText
              as="p"
              id="v3.aviation.faq.eyebrow"
              label="Aviation FAQ · Eyebrow"
              route="/v3/aviation-professionals"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
              defaultText="FAA Reporting, Diagnosis & Medication"
            />
            <EditableText
              as="h2"
              htmlId="v3-aviation-faq-heading"
              id="v3.aviation.faq.heading"
              label="Aviation FAQ · Heading"
              route="/v3/aviation-professionals"
              className="fletcher-h2 text-[var(--fletcher-pine)]"
              defaultText="Still Have Questions?"
            />
          </div>

          <FletcherFaqAccordion
            items={AVIATION_FAQS}
            tone="light"
            labelledBy="v3-aviation-faq-heading"
            scope="aviation"
            route="/v3/aviation-professionals"
          />

          <div className="pt-4 reveal-on-scroll">
            <a
              href={PRACTICE_CONFIG.introCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fletcher-btn-primary"
            >
              <EditableText
                id="v3.aviation.footer.cta"
                label="Aviation Footer · CTA"
                route="/v3/aviation-professionals"
                singleLine
                interactive
                defaultText="Book Your Free 15-Minute Consultation"
              />
              <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
