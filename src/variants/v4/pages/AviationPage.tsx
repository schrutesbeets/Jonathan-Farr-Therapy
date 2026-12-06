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
              />
            </div>

            <h1 data-blur-reveal="" className="devora-h1 text-white">
              Pilots are people, too.
            </h1>

            <p data-blur-reveal="" className="devora-h4 text-white/90">
              You don’t have to choose between your career and your health.
            </p>

            <p
              data-blur-reveal=""
              className="text-base sm:text-lg text-[var(--devora-on-navy-muted)] max-w-2xl leading-relaxed"
            >
              Flying is a core part of your identity—and your livelihood.
              Whether you’ve been thinking about therapy while worried it could
              ground you, your medical application got deferred and you need a
              therapist to help get you back in the sky, or you’re a flight
              attendant at your breaking point, you need care from a clinician
              who knows your world.
            </p>

            <div data-blur-reveal="" className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-white"
              >
                <span>Schedule Free 15-Minute Consultation</span>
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
              <figcaption className="px-4 py-2.5 text-xs text-[var(--devora-on-navy-muted)]">
                Me on a discovery flight from Minuteman Airport (6B6)
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — White Collaborative Documentation & Official FAA Links */}
      <section className="devora-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-5">
            <div data-scroll-reveal="">
              <DevoraLabel text="Aviation-Informed Counseling · 12+ Years Experience" />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Transparent documentation. Zero surprises."
              className="devora-h2"
              animStyle={animStyle}
            />
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
            >
              I come to this work with a passion for human flight and a strong
              awareness of your context: constant crossing of time zones,
              stretches away from family, and the daily uncertainties of the job
              so you don’t have to spend half your session explaining how
              aviation works.
            </p>
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
            >
              <strong className="text-[var(--devora-ink)]">I’ll bring</strong> my
              knowledge, enthusiasm, and skill with clinical documentation. When
              the FAA requests records, I know how to satisfy those
              requirements—and it is always a{' '}
              <strong className="text-[var(--devora-ink)]">
                transparent, collaborative process
              </strong>{' '}
              where you review every word before anything is shared.
            </p>
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
            >
              <strong className="text-[var(--devora-ink)]">You’ll bring</strong> a
              desire for change and a willingness to be candid. Apprehension,
              confusion, worry, frustration—all of that is welcome in the room.
            </p>
          </div>

          <aside
            aria-label="Official FAA & PMHC Resources"
            data-scroll-reveal=""
            className="lg:col-span-5 ds-card border-[var(--devora-border)] bg-[var(--devora-linen)] p-7 sm:p-8 space-y-5"
          >
            <div className="flex items-center gap-2 devora-meta text-xs uppercase font-semibold text-[var(--devora-ink)] border-b border-[var(--devora-border)] pb-3">
              <FileCheck2 className="w-4 h-4 text-[var(--devora-umber)]" aria-hidden="true" />
              <span>Things Are Changing · Official FAA &amp; PMHC Links</span>
            </div>
            <p className="text-sm text-[var(--devora-ink-muted)]">
              Up until recently, aviation mental health was left in the shadows.
              These official resources outline your rights and pathways:
            </p>
            <ul className="space-y-3 list-none p-0 m-0">
              {OFFICIAL_RESOURCES.map((res) => (
                <li key={res.href}>
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-3 text-sm font-medium text-[var(--devora-umber)] hover:text-[var(--devora-ink)] underline decoration-1 underline-offset-4"
                  >
                    <span>{res.label}</span>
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
              <p className="devora-meta text-xs uppercase text-white/80">
                2026 Regulatory Shift
              </p>
              <h2 className="devora-h3 text-white">
                May 2026 FAA Guidance &amp; Senate Bill 3258
              </h2>
              <p className="text-base text-white/90 leading-relaxed">
                The FAA announced updated guidance encouraging pilots and air
                traffic controllers to seek mental health counseling, followed by
                unanimous US Senate passage of the Aviation Medication
                Transparency Act of 2026. Seeking support earlier protects both
                your livelihood and your well-being.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <a
                href={AVIATION_LINKS.senateBill3258}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-white"
              >
                <span>Read Bill S.3258</span>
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
            <DevoraLabel text="FAA Reporting, Diagnosis & Medication" />
            <h2
              id="v4-aviation-faq-heading"
              className="devora-h2 text-[var(--devora-ink)]"
            >
              Still Have Questions?
            </h2>
            <p className="text-base text-[var(--devora-ink-muted)] max-w-md">
              Direct answers on FAA medical applications, confidentiality,
              diagnoses, and medication guidance.
            </p>
            <div>
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-primary"
              >
                <span>Book Free 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-scroll-reveal="" className="lg:col-span-7">
            <DevoraFaqAccordion
              items={AVIATION_FAQS}
              tone="light"
              labelledBy="v4-aviation-faq-heading"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
