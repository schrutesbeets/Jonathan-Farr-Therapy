import { useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FileCheck2,
  Plane,
  ShieldAlert,
} from 'lucide-react';
import {
  AVIATION_FAQS,
  AVIATION_LINKS,
  AVIATION_PROTOCOL_STEPS,
  AVIATION_RESOURCES,
  PRACTICE_CONFIG,
  V1_MEDIA,
} from '../data/siteContent';
import { V1MediaFigure } from '../components/V1MediaLightbox';
import { V1FaqAccordion } from '../components/V1FaqAccordion';
import { EditableText } from '../../../copy-editor/EditableText';

export function AviationPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = AVIATION_PROTOCOL_STEPS[activeStepIdx];
  const aviationGallery = [
    V1_MEDIA.discoveryFlight,
    V1_MEDIA.runway28,
    V1_MEDIA.saab340,
  ];

  return (
    <div>
      {/* Hero Split */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 rounded-sm">
              <Plane className="w-3.5 h-3.5" aria-hidden="true" />
              <EditableText
                id="v1.aviation.hero.eyebrow"
                label="Aviation Hero · Eyebrow"
                route="/v1/aviation-professionals"
                singleLine
                defaultText="AVIATION MENTAL HEALTH // PILOTS · ATCS · FLIGHT ATTENDANTS"
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v1.aviation.hero.lead"
                label="Aviation Hero · Headline Lead"
                route="/v1/aviation-professionals"
                singleLine
                defaultText="Pilots are people, too."
              />{' '}
              <EditableText
                id="v1.aviation.hero.accent"
                label="Aviation Hero · Headline Accent"
                route="/v1/aviation-professionals"
                singleLine
                className="font-editorial italic font-normal text-[var(--ink-secondary)]"
                defaultText="Flying is part of who you are."
              />
            </h1>

            <EditableText
              as="p"
              id="v1.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v1/aviation-professionals"
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText="Whether you’ve been putting off therapy because you’re worried an AME will defer your medical, your medical application was already deferred and you want to get back in the sky, or you’re a flight attendant or controller carrying stress the general public doesn’t understand—you need an aviation-informed clinician."
            />

            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v1-btn-primary"
              >
                <EditableText
                  id="v1.aviation.hero.cta"
                  label="Aviation Hero · CTA"
                  route="/v1/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="Book a Confidential 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5"
          >
            <V1MediaFigure
              media={V1_MEDIA.discoveryFlight}
              gallery={aviationGallery}
              priority="high"
              aspectClassName="aspect-[4/3]"
              route="/v1/aviation-professionals"
            />
          </div>
        </div>
      </section>

      {/* Interactive FAA Confidentiality & Documentation Protocol */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="space-y-3 max-w-2xl">
              <EditableText
                as="p"
                id="v1.aviation.protocol.eyebrow"
                label="Protocol · Eyebrow"
                route="/v1/aviation-professionals"
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
                defaultText="FLIGHT DECK BRIEFING // PRIVACY & DOCUMENTATION PROTOCOL"
              />
              <EditableText
                as="h2"
                id="v1.aviation.protocol.heading"
                label="Protocol · Heading"
                route="/v1/aviation-professionals"
                className="heading-section font-bold"
                defaultText="How your confidentiality works at every stage."
              />
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Aviation confidentiality stages"
            >
              {AVIATION_PROTOCOL_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStepIdx(idx)}
                    className={`v1-segment-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <EditableText
                      id={`v1.aviation.protocol.${step.id}.tab`}
                      label={`Protocol (${step.shortLabel}) · Tab`}
                      route="/v1/aviation-professionals"
                      singleLine
                      interactive
                      defaultText={step.shortLabel}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            aria-live="polite"
            className="ds-card border-[var(--surface-dark-ink)]/18 bg-[var(--surface-dark-ink)]/5 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                  STAGE {currentStep.stepNumber}
                </span>
                <EditableText
                  id={`v1.aviation.protocol.${currentStep.id}.badge`}
                  label={`Protocol (${currentStep.shortLabel}) · Badge`}
                  route="/v1/aviation-professionals"
                  singleLine
                  className="font-technical text-[11px] uppercase tracking-widest border border-[var(--accent-signal)] text-[var(--accent-signal)] px-2.5 py-0.5"
                  defaultText={currentStep.statusBadge}
                />
              </div>

              <EditableText
                as="h3"
                id={`v1.aviation.protocol.${currentStep.id}.title`}
                label={`Protocol (${currentStep.shortLabel}) · Title`}
                route="/v1/aviation-professionals"
                className="text-2xl sm:text-3xl font-bold text-[var(--surface-dark-ink)]"
                defaultText={currentStep.title}
              />

              <EditableText
                as="p"
                id={`v1.aviation.protocol.${currentStep.id}.summary`}
                label={`Protocol (${currentStep.shortLabel}) · Summary`}
                route="/v1/aviation-professionals"
                className="text-base text-[var(--surface-dark-muted)] leading-relaxed"
                defaultText={currentStep.summary}
              />

              <ul className="space-y-2.5 text-sm text-[var(--surface-dark-ink)] pt-2 border-t border-[var(--surface-dark-ink)]/15">
                {currentStep.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v1.aviation.protocol.${currentStep.id}.detail.${dIdx}`}
                      label={`Protocol (${currentStep.shortLabel}) · Detail ${dIdx + 1}`}
                      route="/v1/aviation-professionals"
                      defaultText={detail}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <V1MediaFigure
                media={currentStep.media}
                gallery={aviationGallery}
                tone="dark"
                aspectClassName="aspect-[4/3]"
                route="/v1/aviation-professionals"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAA Reporting, Documentation & Official Links */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v1.aviation.reporting.eyebrow"
                  label="FAA Reporting · Eyebrow"
                  route="/v1/aviation-professionals"
                  singleLine
                  defaultText="FAA REPORTING & PRIVACY"
                />
              </div>
              <EditableText
                as="h2"
                id="v1.aviation.reporting.heading"
                label="FAA Reporting · Heading"
                route="/v1/aviation-professionals"
                className="text-xl font-bold"
                defaultText="Does entering counseling trigger an automatic report to the FAA?"
              />
              <EditableText
                as="p"
                id="v1.aviation.reporting.p1"
                label="FAA Reporting · Paragraph 1"
                route="/v1/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText="Hell no. I will never notify the FAA or your Aviation Medical Examiner (AME) about your sessions without your knowledge. Pilots are not obliged to report routine counseling until their next medical examination."
                richFallback={
                  <>
                    <strong>Hell no.</strong> I will never notify the FAA or your
                    Aviation Medical Examiner (AME) about your sessions without your
                    knowledge. Pilots are not obliged to report routine counseling
                    until their next medical examination.
                  </>
                }
              />
              <EditableText
                as="p"
                id="v1.aviation.reporting.p2"
                label="FAA Reporting · Paragraph 2"
                route="/v1/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText={`Furthermore, paying privately ($${PRACTICE_CONFIG.sessionFee}/session) outside of insurance panels means no automated insurance diagnostic codes are submitted to third-party clearinghouses without your involvement.`}
              />
            </article>

            <article
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v1.aviation.docs.eyebrow"
                  label="Documentation · Eyebrow"
                  route="/v1/aviation-professionals"
                  singleLine
                  defaultText="COLLABORATIVE DOCUMENTATION"
                />
              </div>
              <EditableText
                as="h2"
                id="v1.aviation.docs.heading"
                label="Documentation · Heading"
                route="/v1/aviation-professionals"
                className="text-xl font-bold"
                defaultText="What if the FAA requests treatment documentation?"
              />
              <EditableText
                as="p"
                id="v1.aviation.docs.p1"
                label="Documentation · Paragraph 1"
                route="/v1/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText="In May 2026, the FAA issued updated guidance encouraging pilots and controllers to seek mental health counseling as compatible with unrestricted medical certification."
              />
              <EditableText
                as="p"
                id="v1.aviation.docs.p2"
                label="Documentation · Paragraph 2"
                route="/v1/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText="If the FAA ever requests records, I only share information with your signed release, and you and I review together every word to be shared—providing exactly what is requested, no less and no more."
                richFallback={
                  <>
                    If the FAA ever requests records, I only share information with
                    your signed release, and{' '}
                    <strong>
                      you and I review together every word to be shared
                    </strong>
                    —providing exactly what is requested, no less and no more.
                  </>
                }
              />
            </article>
          </div>

          <aside
            aria-label="Official FAA and PMHC Resources"
            style={{ '--scroll-stagger': 2 } as CSSProperties}
            className="lg:col-span-5 ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <EditableText
                id="v1.aviation.resources.eyebrow"
                label="Aviation Resources · Eyebrow"
                route="/v1/aviation-professionals"
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
                defaultText="PRIMARY SOURCES // FAA & PMHC"
              />
              <a
                href={AVIATION_LINKS.senateBill3258}
                target="_blank"
                rel="noopener noreferrer"
                className="font-technical text-[11px] uppercase text-[var(--ink-muted)] hover:text-[var(--accent-signal)]"
              >
                S.3258
              </a>
            </div>
            <EditableText
              as="p"
              id="v1.aviation.resources.intro"
              label="Aviation Resources · Intro"
              route="/v1/aviation-professionals"
              className="text-xs text-[var(--ink-secondary)]"
              defaultText="Direct official policy documents, guidance for airmen, and Federal Air Surgeon updates:"
            />
            <ul className="space-y-3 text-sm">
              {AVIATION_RESOURCES.map((res, idx) => (
                <li
                  key={res.href}
                  className="border-b border-[var(--border-hairline)] pb-2.5 last:border-b-0 last:pb-0"
                >
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-2 text-[var(--ink-primary)] hover:text-[var(--accent-signal)] transition-colors font-medium"
                  >
                    <EditableText
                      id={`v1.aviation.resources.item.${idx}`}
                      label={`Aviation Resource #${idx + 1}`}
                      route="/v1/aviation-professionals"
                      interactive
                      defaultText={res.label}
                    />
                    <ExternalLink
                      className="w-3.5 h-3.5 shrink-0 mt-1 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Aviation FAQ Accordion */}
      <section className="ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-10 reveal-on-scroll">
          <V1FaqAccordion
            items={AVIATION_FAQS}
            headingId="v1-aviation-faq-heading"
            scope="aviation"
            route="/v1/aviation-professionals"
            eyebrow="AVIATION TELEMETRY // FAA & MEDICAL FAQS"
            headingText="Straight answers on reporting, diagnoses, and medication."
          />

          <div className="pt-2">
            <a
              href={PRACTICE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v1-btn-primary"
            >
              <EditableText
                id="v1.aviation.footer.cta"
                label="Aviation Footer · CTA"
                route="/v1/aviation-professionals"
                singleLine
                interactive
                defaultText="Book a Confidential 15-Minute Consultation"
              />
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
