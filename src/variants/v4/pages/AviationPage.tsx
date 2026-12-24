import { useOutletContext } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, FileCheck2 } from 'lucide-react';
import {
  AVIATION_FAQS,
  AVIATION_LINKS,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import { DevoraLabel } from '../components/DevoraLabel';
import { DevoraFaqAccordion } from '../components/DevoraFaqAccordion';
import { DevoraColorFillText } from '../components/DevoraColorFillText';
import type { V4OutletContext } from '../V4Layout';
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
  const { animStyle } = useOutletContext<V4OutletContext>();

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Midnight Navy Aviation Hero */}
      <section className="devora-band-navy ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-7 space-y-6">
            <div data-blur-reveal="">
              <DevoraLabel
                text="Pilots · Air Traffic Control Specialists · Flight Attendants"
                tone="dark"
                copyId="v4.aviation.hero.eyebrow"
                copyLabel="Aviation Hero · Eyebrow"
                copyRoute="/v4/aviation-professionals"
              />
            </div>

            <EditableText
              as="h1"
              id="v4.aviation.hero.title"
              label="Aviation Hero · Headline"
              route="/v4/aviation-professionals"
              dataBlurReveal
              className="devora-h1 text-white"
              defaultText="Pilots are people, too."
            />

            <EditableText
              as="p"
              id="v4.aviation.hero.quote"
              label="Aviation Hero · Subheadline"
              route="/v4/aviation-professionals"
              dataBlurReveal
              className="devora-h4 text-white/90"
              defaultText="You don’t have to choose between your career and your health."
            />

            <EditableText
              as="p"
              id="v4.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v4/aviation-professionals"
              dataBlurReveal
              className="text-base sm:text-lg text-[var(--devora-on-navy-muted)] max-w-2xl leading-relaxed"
              defaultText="Flying is a core part of your identity—and your livelihood. Whether you’ve been thinking about therapy while worried it could ground you, your medical application got deferred and you need a therapist to help get you back in the sky, or you’re a flight attendant at your breaking point, you need care from a clinician who knows your world."
            />

            <div data-blur-reveal="" className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-white"
              >
                <EditableText
                  id="v4.aviation.hero.cta"
                  label="Aviation Hero · CTA"
                  route="/v4/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure
              data-blur-reveal=""
              className="overflow-hidden ds-media-frame border border-[var(--devora-border-dark)] bg-[var(--devora-navy-deep)]"
            >
              <img
                src={assetUrl('media/discovery-flight.jpg')}
                alt="Jonathan Farr inside small aircraft cockpit wearing David Clark headset during a discovery flight"
                width={1600}
                height={1200}
                className="w-full h-auto aspect-[4/3] object-cover object-top"
              />
              <EditableText
                as="figcaption"
                id="v4.aviation.hero.caption"
                label="Aviation Hero · Photo Caption"
                route="/v4/aviation-professionals"
                singleLine
                className="px-4 py-2.5 text-xs text-[var(--devora-on-navy-muted)]"
                defaultText="Me on a discovery flight from Minuteman Airport (6B6)"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — White Collaborative Documentation & Official FAA Links */}
      <section className="devora-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-5">
            <div data-scroll-reveal="">
              <DevoraLabel
                text="Aviation-Informed Counseling · 12+ Years Experience"
                copyId="v4.aviation.care.eyebrow"
                copyLabel="Aviation Care · Eyebrow"
                copyRoute="/v4/aviation-professionals"
              />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Transparent documentation. Zero surprises."
              className="devora-h2"
              animStyle={animStyle}
              copyId="v4.aviation.care.heading"
              copyLabel="Aviation Care · Heading"
              copyRoute="/v4/aviation-professionals"
            />
            <EditableText
              as="p"
              id="v4.aviation.care.p1"
              label="Aviation Care · Paragraph 1"
              route="/v4/aviation-professionals"
              dataScrollReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="I come to this work with a passion for human flight and a strong awareness of your context: constant crossing of time zones, stretches away from family, and the daily uncertainties of the job so you don’t have to spend half your session explaining how aviation works."
            />
            <EditableText
              as="p"
              id="v4.aviation.care.p2"
              label="Aviation Care · Paragraph 2"
              route="/v4/aviation-professionals"
              dataScrollReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="I’ll bring my knowledge, enthusiasm, and skill with clinical documentation. When the FAA requests records, I know how to satisfy those requirements—and it is always a transparent, collaborative process where you review every word before anything is shared."
              richFallback={
                <>
                  <strong className="text-[var(--devora-ink)]">I’ll bring</strong> my
                  knowledge, enthusiasm, and skill with clinical documentation. When
                  the FAA requests records, I know how to satisfy those
                  requirements—and it is always a{' '}
                  <strong className="text-[var(--devora-ink)]">
                    transparent, collaborative process
                  </strong>{' '}
                  where you review every word before anything is shared.
                </>
              }
            />
            <EditableText
              as="p"
              id="v4.aviation.care.p3"
              label="Aviation Care · Paragraph 3"
              route="/v4/aviation-professionals"
              dataScrollReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="You’ll bring a desire for change and a willingness to be candid. Apprehension, confusion, worry, frustration—all of that is welcome in the room."
              richFallback={
                <>
                  <strong className="text-[var(--devora-ink)]">You’ll bring</strong> a
                  desire for change and a willingness to be candid. Apprehension,
                  confusion, worry, frustration—all of that is welcome in the room.
                </>
              }
            />
          </div>

          <aside
            aria-label="Official FAA & PMHC Resources"
            data-scroll-reveal=""
            className="lg:col-span-5 ds-card border-[var(--devora-border)] bg-[var(--devora-linen)] p-7 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2 devora-meta text-xs uppercase font-semibold text-[var(--devora-ink)] border-b border-[var(--devora-border)] pb-3">
              <FileCheck2 className="w-4 h-4 text-[var(--devora-umber)]" aria-hidden="true" />
              <EditableText
                id="v4.aviation.resources.eyebrow"
                label="Aviation Resources · Eyebrow"
                route="/v4/aviation-professionals"
                singleLine
                defaultText="Things Are Changing · Official FAA & PMHC Links"
              />
            </div>
            <EditableText
              as="p"
              id="v4.aviation.resources.intro"
              label="Aviation Resources · Intro"
              route="/v4/aviation-professionals"
              className="text-sm text-[var(--devora-ink-muted)]"
              defaultText="Up until recently, aviation mental health was left in the shadows. These official resources outline your rights and pathways:"
            />
            <ul className="space-y-3 list-none p-0 m-0">
              {OFFICIAL_RESOURCES.map((res, idx) => (
                <li key={res.href}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-3 text-sm font-medium text-[var(--devora-umber)] hover:text-[var(--devora-ink)] underline decoration-1 underline-offset-4"
                  >
                    <EditableText
                      id={`v4.aviation.resources.item.${idx}`}
                      label={`Aviation Resource #${idx + 1}`}
                      route="/v4/aviation-professionals"
                      interactive
                      defaultText={res.label}
                    />
                    <ExternalLink
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* SECTION 3 — Signature Gradient Policy Milestone Highlight */}
      <section className="devora-band-white pb-16">
        <div
          style={{ paddingInline: 'clamp(1rem, 4vw, var(--ds-site-margin, 2rem))' }}
        >
          <div
            data-scroll-reveal=""
            className="ds-container devora-gradient-card-diag p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 ds-grid-gap items-center"
          >
            <div className="md:col-span-8 space-y-3">
              <EditableText
                as="p"
                id="v4.aviation.policy.eyebrow"
                label="Policy Shift · Eyebrow"
                route="/v4/aviation-professionals"
                singleLine
                className="devora-meta text-xs uppercase text-white/80"
                defaultText="2026 Regulatory Shift"
              />
              <EditableText
                as="h2"
                id="v4.aviation.policy.heading"
                label="Policy Shift · Heading"
                route="/v4/aviation-professionals"
                className="devora-h3 text-white"
                defaultText="May 2026 FAA Guidance & Senate Bill 3258"
              />
              <EditableText
                as="p"
                id="v4.aviation.policy.body"
                label="Policy Shift · Body"
                route="/v4/aviation-professionals"
                className="text-base text-white/90 leading-relaxed"
                defaultText="The FAA announced updated guidance encouraging pilots and air traffic controllers to seek mental health counseling, followed by unanimous US Senate passage of the Aviation Medication Transparency Act of 2026. Seeking support earlier protects both your livelihood and your well-being."
              />
            </div>
            <div className="md:col-span-4 md:text-right">
              <a
                href={AVIATION_LINKS.senateBill3258}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-white"
              >
                <EditableText id="v4.aviation.policy.cta" label="Policy Shift · CTA" route="/v4/aviation-professionals" singleLine interactive defaultText="Read Bill S.3258" />
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — White Linen Complete 5-Question Aviation FAQ Accordion */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-scroll-reveal=""
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
          >
            <DevoraLabel
              text="FAA Reporting, Diagnosis & Medication"
              copyId="v4.aviation.faq.eyebrow"
              copyLabel="Aviation FAQ · Eyebrow"
              copyRoute="/v4/aviation-professionals"
            />
            <EditableText
              as="h2"
              htmlId="v4-aviation-faq-heading"
              id="v4.aviation.faq.heading"
              label="Aviation FAQ · Heading"
              route="/v4/aviation-professionals"
              className="devora-h2 text-[var(--devora-ink)]"
              defaultText="Still Have Questions?"
            />
            <EditableText
              as="p"
              id="v4.aviation.faq.body"
              label="Aviation FAQ · Body"
              route="/v4/aviation-professionals"
              className="text-base text-[var(--devora-ink-muted)] max-w-md"
              defaultText="Direct answers on FAA medical applications, confidentiality, diagnoses, and medication guidance."
            />
            <div>
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-primary"
              >
                <EditableText
                  id="v4.aviation.footer.cta"
                  label="Aviation Footer · CTA"
                  route="/v4/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="Book Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-scroll-reveal="" className="lg:col-span-7">
            <DevoraFaqAccordion
              items={AVIATION_FAQS}
              tone="light"
              labelledBy="v4-aviation-faq-heading"
              scope="aviation"
              route="/v4/aviation-professionals"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
