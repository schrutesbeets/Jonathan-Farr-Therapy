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
              <span>
                AVIATION MENTAL HEALTH // PILOTS · ATCS · FLIGHT ATTENDANTS
              </span>
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              Pilots are people, too.{' '}
              <span className="font-editorial italic font-normal text-[var(--ink-secondary)]">
                Flying is part of who you are.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
              Whether you’ve been putting off therapy because you’re worried an
              AME will defer your medical, your medical application was already
              deferred and you want to get back in the sky, or you’re a flight
              attendant or controller carrying stress the general public doesn’t
              understand—you need an aviation-informed clinician.
            </p>

            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v1-btn-primary"
              >
                <span>Book a Confidential 15-Minute Consultation</span>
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
            />
          </div>
        </div>
      </section>

      {/* Interactive FAA Confidentiality & Documentation Protocol */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="space-y-3 max-w-2xl">
              <p className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                FLIGHT DECK BRIEFING // PRIVACY &amp; DOCUMENTATION PROTOCOL
              </p>
              <h2 className="heading-section font-bold">
                How your confidentiality works at every stage.
              </h2>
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
                    {step.shortLabel}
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
                <span className="font-technical text-[11px] uppercase tracking-widest border border-[var(--accent-signal)] text-[var(--accent-signal)] px-2.5 py-0.5">
                  {currentStep.statusBadge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[var(--surface-dark-ink)]">
                {currentStep.title}
              </h3>

              <p className="text-base text-[var(--surface-dark-muted)] leading-relaxed">
                {currentStep.summary}
              </p>

              <ul className="space-y-2.5 text-sm text-[var(--surface-dark-ink)] pt-2 border-t border-[var(--surface-dark-ink)]/15">
                {currentStep.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-signal)]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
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
                <span>FAA REPORTING &amp; PRIVACY</span>
              </div>
              <h2 className="text-xl font-bold">
                Does entering counseling trigger an automatic report to the FAA?
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                <strong>Hell no.</strong> I will never notify the FAA or your
                Aviation Medical Examiner (AME) about your sessions without your
                knowledge. Pilots are not obliged to report routine counseling
                until their next medical examination.
              </p>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                Furthermore, paying privately (${PRACTICE_CONFIG.sessionFee}
                /session) outside of insurance panels means no automated
                insurance diagnostic codes are submitted to third-party
                clearinghouses without your involvement.
              </p>
            </article>

            <article
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
            >
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>COLLABORATIVE DOCUMENTATION</span>
              </div>
              <h2 className="text-xl font-bold">
                What if the FAA requests treatment documentation?
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                In May 2026, the FAA issued updated guidance encouraging pilots
                and controllers to seek mental health counseling as compatible
                with unrestricted medical certification.
              </p>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                If the FAA ever requests records, I only share information with
                your signed release, and{' '}
                <strong>
                  you and I review together every word to be shared
                </strong>
                —providing exactly what is requested, no less and no more.
              </p>
            </article>
          </div>

          <aside
            aria-label="Official FAA and PMHC Resources"
            style={{ '--scroll-stagger': 2 } as CSSProperties}
            className="lg:col-span-5 ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
                PRIMARY SOURCES // FAA &amp; PMHC
              </span>
              <a
                href={AVIATION_LINKS.senateBill3258}
                target="_blank"
                rel="noopener noreferrer"
                className="font-technical text-[11px] uppercase text-[var(--ink-muted)] hover:text-[var(--accent-signal)]"
              >
                S.3258
              </a>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              Direct official policy documents, guidance for airmen, and Federal
              Air Surgeon updates:
            </p>
            <ul className="space-y-3 text-sm">
              {AVIATION_RESOURCES.map((res) => (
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
                    <span>{res.label}</span>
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
              <span>Book a Confidential 15-Minute Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
