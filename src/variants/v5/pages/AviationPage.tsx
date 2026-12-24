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
  V5_MEDIA,
} from '../data/siteContent';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { V5FaqAccordion } from '../components/V5FaqAccordion';
import { EditableText } from '../../../copy-editor/EditableText';

export function AviationPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = AVIATION_PROTOCOL_STEPS[activeStepIdx];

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
            <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full">
              <Plane className="w-3.5 h-3.5" aria-hidden="true" />
              <EditableText
                id="v5.aviation.hero.eyebrow"
                label="Aviation Hero · Eyebrow"
                route="/v5/aviation-professionals"
                singleLine
                defaultText="AVIATION MENTAL HEALTH // PILOTS · ATCS · FLIGHT ATTENDANTS"
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v5.aviation.hero.lead"
                label="Aviation Hero · Headline Lead"
                route="/v5/aviation-professionals"
                singleLine
                defaultText="Pilots are people, too."
              />{' '}
              <EditableText
                id="v5.aviation.hero.accent"
                label="Aviation Hero · Headline Accent"
                route="/v5/aviation-professionals"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="Flying is part of who you are."
              />
            </h1>

            <EditableText
              as="p"
              id="v5.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v5/aviation-professionals"
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText={`Whether you’ve been putting off therapy because you’re worried an AME will defer your medical, your medical application was already deferred and you want to get back in the sky, or you’re a flight attendant or controller carrying stress the general public doesn’t understand—you need an aviation-informed clinician. Available via 100% telehealth across ${PRACTICE_CONFIG.licenseStates} (NH coming soon).`}
            />

            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v5-btn-primary"
              >
                <EditableText
                  id="v5.aviation.hero.cta"
                  label="Aviation Hero · CTA"
                  route="/v5/aviation-professionals"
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
            <V5MediaFigure
              media={V5_MEDIA.discoveryFlight}
              priority="high"
              aspectClassName="aspect-[4/3]"
              route="/v5/aviation-professionals"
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
                id="v5.aviation.protocol.eyebrow"
                label="Protocol · Eyebrow"
                route="/v5/aviation-professionals"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]"
                defaultText="FLIGHT DECK BRIEFING // PRIVACY & DOCUMENTATION PROTOCOL"
              />
              <EditableText
                as="h2"
                id="v5.aviation.protocol.heading"
                label="Protocol · Heading"
                route="/v5/aviation-professionals"
                className="heading-section font-bold text-white"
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
                    className={`v5-segment-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <EditableText
                      id={`v5.aviation.protocol.${step.id}.tab`}
                      label={`Protocol (${step.id}) · Tab`}
                      route="/v5/aviation-professionals"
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
            className="ds-card border-white/18 bg-white/5 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll"
          >
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                  STAGE {currentStep.stepNumber}
                </span>
                <EditableText
                  id={`v5.aviation.protocol.${currentStep.id}.badge`}
                  label={`Protocol (${currentStep.id}) · Badge`}
                  route="/v5/aviation-professionals"
                  singleLine
                  className="font-technical text-[11px] uppercase tracking-widest border border-[#34d399] text-[#34d399] px-2.5 py-0.5 rounded-full"
                  defaultText={currentStep.statusBadge}
                />
              </div>

              <EditableText
                as="h3"
                id={`v5.aviation.protocol.${currentStep.id}.title`}
                label={`Protocol (${currentStep.id}) · Title`}
                route="/v5/aviation-professionals"
                className="text-2xl sm:text-3xl font-bold text-white"
                defaultText={currentStep.title}
              />

              <EditableText
                as="p"
                id={`v5.aviation.protocol.${currentStep.id}.summary`}
                label={`Protocol (${currentStep.id}) · Summary`}
                route="/v5/aviation-professionals"
                className="text-base text-[var(--surface-dark-muted)] leading-relaxed"
                defaultText={currentStep.summary}
              />

              <ul className="space-y-2.5 text-sm text-white pt-2 border-t border-white/15">
                {currentStep.details.map((detail, detailIdx) => (
                  <li key={detailIdx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#34d399]"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v5.aviation.protocol.${currentStep.id}.detail.${detailIdx}`}
                      label={`Protocol (${currentStep.id}) · Bullet #${detailIdx + 1}`}
                      route="/v5/aviation-professionals"
                      defaultText={detail}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <V5MediaFigure
                media={currentStep.media}
                tone="dark"
                aspectClassName="aspect-[4/3]"
                editIdPrefix={`v5.aviation.protocol.${currentStep.id}.media`}
                route="/v5/aviation-professionals"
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
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v5.aviation.reporting.eyebrow"
                  label="Reporting Card · Eyebrow"
                  route="/v5/aviation-professionals"
                  singleLine
                  defaultText="FAA REPORTING & PRIVACY"
                />
              </div>
              <EditableText
                as="h2"
                id="v5.aviation.reporting.heading"
                label="Reporting Card · Heading"
                route="/v5/aviation-professionals"
                className="text-xl font-bold"
                defaultText="Does entering counseling trigger an automatic report to the FAA?"
              />
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                <EditableText
                  id="v5.aviation.reporting.p1.lead"
                  label="Reporting Card · P1 Accent"
                  route="/v5/aviation-professionals"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="Hell no."
                />{' '}
                <EditableText
                  id="v5.aviation.reporting.p1.body"
                  label="Reporting Card · P1 Body"
                  route="/v5/aviation-professionals"
                  defaultText="I will never notify the FAA or your Aviation Medical Examiner (AME) about your sessions without your knowledge. Pilots are not obliged to report routine counseling until their next medical examination."
                />
              </p>
              <EditableText
                as="p"
                id="v5.aviation.reporting.p2"
                label="Reporting Card · Paragraph 2"
                route="/v5/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText={`Furthermore, paying privately ($${PRACTICE_CONFIG.sessionFee}/session) outside of insurance panels means no automated insurance diagnostic codes are submitted to third-party clearinghouses without your involvement.`}
              />
            </article>

            <article
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v5.aviation.docs.eyebrow"
                  label="Documentation Card · Eyebrow"
                  route="/v5/aviation-professionals"
                  singleLine
                  defaultText="COLLABORATIVE DOCUMENTATION"
                />
              </div>
              <EditableText
                as="h2"
                id="v5.aviation.docs.heading"
                label="Documentation Card · Heading"
                route="/v5/aviation-professionals"
                className="text-xl font-bold"
                defaultText="What if the FAA requests treatment documentation?"
              />
              <EditableText
                as="p"
                id="v5.aviation.docs.p1"
                label="Documentation Card · Paragraph 1"
                route="/v5/aviation-professionals"
                className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed"
                defaultText="In May 2026, the FAA issued updated guidance encouraging pilots and controllers to seek mental health counseling as compatible with unrestricted medical certification."
              />
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                <EditableText
                  id="v5.aviation.docs.p2.a"
                  label="Documentation Card · P2 Lead"
                  route="/v5/aviation-professionals"
                  defaultText="If the FAA ever requests records, I only share information with your signed release, and "
                />
                <EditableText
                  id="v5.aviation.docs.p2.accent"
                  label="Documentation Card · P2 Accent"
                  route="/v5/aviation-professionals"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="you and I review together every word to be shared"
                />
                <EditableText
                  id="v5.aviation.docs.p2.b"
                  label="Documentation Card · P2 Tail"
                  route="/v5/aviation-professionals"
                  defaultText="—providing exactly what is requested, no less and no more."
                />
              </p>
            </article>
          </div>

          <aside
            aria-label="Official FAA and PMHC Resources"
            style={{ '--scroll-stagger': 2 } as CSSProperties}
            className="lg:col-span-5 ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <EditableText
                id="v5.aviation.resources.eyebrow"
                label="Resources Aside · Eyebrow"
                route="/v5/aviation-professionals"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="PRIMARY SOURCES // FAA & PMHC"
              />
              <a
                href={AVIATION_LINKS.senateBill3258}
                target="_blank"
                rel="noopener noreferrer"
                className="font-technical text-[11px] uppercase text-[var(--ink-muted)] hover:text-[var(--accent-signal)]"
              >
                <EditableText
                  id="v5.aviation.resources.bill"
                  label="Resources Aside · Bill Tag"
                  route="/v5/aviation-professionals"
                  singleLine
                  interactive
                  defaultText="S.3258"
                />
              </a>
            </div>
            <EditableText
              as="p"
              id="v5.aviation.resources.intro"
              label="Resources Aside · Intro"
              route="/v5/aviation-professionals"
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
                      id={`v5.aviation.resources.link.${idx}`}
                      label={`Aviation Resource #${idx + 1}`}
                      route="/v5/aviation-professionals"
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
          <V5FaqAccordion
            items={AVIATION_FAQS}
            scope="aviation"
            route="/v5/aviation-professionals"
            headingId="v5-aviation-faq-heading"
            eyebrow="AVIATION TELEMETRY // FAA & MEDICAL FAQS"
            headingText="Straight answers on reporting, diagnoses, and medication."
          />

          <div className="pt-2">
            <a
              href={PRACTICE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v5-btn-primary"
            >
              <EditableText
                id="v5.aviation.bottom.cta"
                label="Aviation Footer · CTA"
                route="/v5/aviation-professionals"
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
