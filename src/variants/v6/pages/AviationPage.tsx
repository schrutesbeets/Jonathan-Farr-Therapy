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
  V6_MEDIA,
} from '../data/siteContent';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { V6FaqAccordion } from '../components/V6FaqAccordion';
import { EditableText } from '../../../copy-editor/EditableText';
import {
  buildFaqSchema,
  buildSpecialtyServiceSchema,
  useV6RouteHead,
} from '../hooks/useV6RouteHead';

export function AviationPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = AVIATION_PROTOCOL_STEPS[activeStepIdx];

  useV6RouteHead({
    title: 'Therapy for Pilots, Air Traffic Controllers & Flight Attendants | Jonathan Farr, LMHC',
    description:
      'Confidential, FAA-informed telehealth counseling in Massachusetts (LMHC #10134), Colorado, and Florida for pilots, ATCS, and flight attendants. Aligned with May 2026 FAA guidance.',
    canonicalPath: '/aviation-professionals',
    schemas: [
      buildSpecialtyServiceSchema({
        name: 'Mental Health Counseling for Aviation Professionals',
        description:
          'Aviation-informed telehealth therapy for pilots, air traffic control specialists (ATCS), and flight attendants covering FAA reporting boundaries, documentation literacy, and medical certification stress.',
        canonicalPath: '/aviation-professionals',
        audienceType: 'Pilots, Air Traffic Control Specialists (ATCS), and Flight Attendants',
      }),
      buildFaqSchema(AVIATION_FAQS),
    ],
  });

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
                id="v6.aviation.hero.eyebrow"
                label="Aviation Hero · Eyebrow"
                route="/v6/aviation-professionals"
                singleLine
                defaultText="AVIATION MICRO-NICHE // PILOTS · ATCS · FLIGHT ATTENDANTS · MA, CO & FL"
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v6.aviation.hero.lead"
                label="Aviation Hero · Headline Lead"
                route="/v6/aviation-professionals"
                singleLine
                defaultText="Pilots are people, too."
              />{' '}
              <EditableText
                id="v6.aviation.hero.accent"
                label="Aviation Hero · Headline Accent"
                route="/v6/aviation-professionals"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="Flying is part of who you are."
              />
            </h1>

            <EditableText
              as="p"
              id="v6.aviation.hero.body"
              label="Aviation Hero · Body"
              route="/v6/aviation-professionals"
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText={`Whether you’ve been putting off seeing a therapist because you’re worried it could ground you, your medical got deferred and you want back in the sky, or you’re a flight attendant or controller at your breaking point — you deserve an aviation-informed clinician (LMHC #${PRACTICE_CONFIG.licenseNumber}). 100% telehealth across ${PRACTICE_CONFIG.licenseStates} (NH coming soon).`}
            />

            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v6-btn-primary"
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
            <V6MediaFigure
              media={V6_MEDIA.discoveryFlight}
              priority="high"
              aspectClassName="aspect-[4/3]"
              route="/v6/aviation-professionals"
            />
          </div>
        </div>
      </section>

      {/* Interactive FAA Confidentiality & Documentation Protocol */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="space-y-3 max-w-2xl">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                FLIGHT DECK BRIEFING // PRIVACY &amp; DOCUMENTATION PROTOCOL
              </p>
              <h2 className="heading-section font-bold text-white">
                How does confidentiality work at every stage?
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
                    className={`v6-segment-btn ${isActive ? 'is-active' : ''}`}
                  >
                    {step.shortLabel}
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
                <span className="font-technical text-[11px] uppercase tracking-widest border border-[#34d399] text-[#34d399] px-2.5 py-0.5 rounded-full">
                  {currentStep.statusBadge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {currentStep.title}
              </h3>

              <p className="text-base text-[var(--surface-dark-muted)] leading-relaxed">
                {currentStep.summary}
              </p>

              <ul className="space-y-2.5 text-sm text-white pt-2 border-t border-white/15">
                {currentStep.details.map((detail, detailIdx) => (
                  <li key={detailIdx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#34d399]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <V6MediaFigure
                media={currentStep.media}
                tone="dark"
                aspectClassName="aspect-[4/3]"
                editIdPrefix={`v6.aviation.protocol.${currentStep.id}.media`}
                route="/v6/aviation-professionals"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAA Reporting, Documentation & Primary Sources */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll">
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>FAA REPORTING &amp; PRIVACY</span>
              </div>
              <h2 className="text-xl font-bold">
                Does starting therapy trigger a report to the FAA?
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                <strong className="font-bold text-[var(--ink-primary)]">Hell no!</strong>{' '}
                It is <em>your</em> responsibility, as the aviation professional, to report things like counseling on your 8500 medical application. I will <strong>never</strong> notify the FAA or your AME about your sessions without your knowledge and signed release.
              </p>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                And paying privately (${PRACTICE_CONFIG.sessionFee}/session) keeps third-party insurance clearinghouses completely out of your chart unless you choose to file a superbill.
              </p>
            </article>

            <article className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-7 space-y-4 reveal-on-scroll">
              <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>COLLABORATIVE DOCUMENTATION</span>
              </div>
              <h2 className="text-xl font-bold">
                What happens if the FAA requests records?
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                The FAA announced updated guidance in May 2026 encouraging pilots and controllers to seek counseling—calling it “compatible with both an unrestricted medical certificate and special issuance/special consideration.”
              </p>
              <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                If records are ever requested, nothing leaves my desk until{' '}
                <strong className="font-bold text-[var(--ink-primary)]">
                  you and I review every word together
                </strong>{' '}
                — sharing exactly what’s asked for, no less, no more.
              </p>
            </article>
          </div>

          <aside
            aria-label="Official FAA and PMHC Resources"
            className="lg:col-span-5 ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-7 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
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
              Direct policy docs, airman FAQs, and Federal Air Surgeon updates:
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

      {/* Aviation FAQ Accordion (synced 1:1 with FAQPage schema) */}
      <section className="ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-10 reveal-on-scroll">
          <V6FaqAccordion
            items={AVIATION_FAQS}
            scope="aviation"
            route="/v6/aviation-professionals"
            headingId="v6-aviation-faq-heading"
            eyebrow="AVIATION TELEMETRY // FAA & MEDICAL FAQS"
            headingText="Straight answers on reporting, diagnoses, and medication."
          />

          <div className="pt-2">
            <a
              href={PRACTICE_CONFIG.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="v6-btn-primary"
            >
              <span>Schedule a Free, 15-Minute Consultation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
