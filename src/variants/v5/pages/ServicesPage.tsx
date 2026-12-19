import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Globe, Lock, Receipt } from 'lucide-react';
import {
  PRACTICE_CONFIG,
  SERVICES_SPECIALTIES,
  V5_MEDIA,
} from '../data/siteContent';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { V5ReimbursementCalculator } from '../components/V5ReimbursementCalculator';

export function ServicesPage() {
  return (
    <div>
      {/* Hero Split */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full">
              <span>SERVICES, FEES &amp; OUT-OF-NETWORK REIMBURSEMENT</span>
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              The only people who dictate what happens in the session are{' '}
              <span className="font-editorial italic font-normal text-[var(--accent-signal)]">
                you and me.
              </span>
            </h1>

            <p className="text-lg text-[var(--ink-secondary)] leading-relaxed">
              I operate as an out-of-network, private-pay provider so your care
              isn’t constrained by insurance quotas, arbitrary session caps, or
              forced diagnostic labels. All care is delivered 100% via
              telehealth across {PRACTICE_CONFIG.licenseStates} (New Hampshire
              coming soon).
            </p>

            <V5MediaFigure
              media={V5_MEDIA.studioMic}
              priority="high"
              aspectClassName="aspect-[16/9]"
            />
          </div>

          <aside
            aria-label="Fee Breakdown"
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5 lg:sticky lg:top-24 ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-4">
              <span className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                INDIVIDUAL SESSION
              </span>
              <span className="text-3xl font-bold text-[var(--accent-signal)]">
                ${PRACTICE_CONFIG.sessionFee}
              </span>
            </div>

            <ul className="space-y-3 text-sm text-[var(--ink-secondary)]">
              <li className="flex items-center gap-2.5">
                <Lock
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {PRACTICE_CONFIG.sessionMinutes}-minute 1-on-1 telehealth-only
                  video session
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Licensed in {PRACTICE_CONFIG.licenseStates} ·{' '}
                  {PRACTICE_CONFIG.comingSoonState}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Receipt
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  Monthly superbills provided automatically or on request
                </span>
              </li>
            </ul>

            <div className="space-y-2.5 pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full v5-btn-primary"
              >
                <span>Schedule Free 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#v5-oon-estimator"
                className="w-full v5-btn-secondary"
              >
                <span>Estimate Your Net Cost</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Interactive OON Reimbursement Estimator */}
      <section
        id="v5-oon-estimator"
        className="border-b border-[var(--border-hairline)] ds-section"
      >
        <div className="ds-container">
          <V5ReimbursementCalculator />
        </div>
      </section>

      {/* Mentaya Out-of-Network Benefits Eligibility Section */}
      <section
        id="v5-mentaya-checker"
        className="border-b border-[var(--border-hairline)] ds-section"
      >
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6 reveal-on-scroll">
          <div className="space-y-2">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              INSTANT REIMBURSEMENT CHECKER // MENTAYA
            </p>
            <h2 className="heading-section font-bold">
              Check your out-of-network benefits in 60 seconds.
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Many PPO and out-of-network plans reimburse a significant portion
              of each session once your deductible is met. You can submit the
              monthly superbill I provide directly to your insurance carrier for
              free, or use Mentaya to submit claims automatically for a 5% fee.
            </p>
          </div>

          <div className="ds-card border-[var(--border-hairline)] bg-white p-2 sm:p-4 overflow-hidden">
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

      {/* Specialties Visual Grid + Direct Consult Callout */}
      <section className="ds-section">
        <div className="ds-container space-y-12">
          <div className="space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              WHO I WORK WITH // SPECIALTIES
            </p>
            <h2 className="heading-section font-bold">
              Focused support around your actual world.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {SERVICES_SPECIALTIES.map((spec, idx) => (
              <article
                key={spec.id}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between reveal-on-scroll"
              >
                <V5MediaFigure
                  media={spec.media}
                  aspectClassName="aspect-[16/10]"
                  showCaption={false}
                  flush
                />
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                      {spec.kicker}
                    </p>
                    <h3 className="text-xl font-bold">{spec.title}</h3>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {spec.summary}
                    </p>
                  </div>
                  <div>
                    <Link
                      to={spec.to}
                      className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-signal)] underline underline-offset-4"
                    >
                      <span>{spec.linkLabel} →</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Consult Callout */}
          <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll">
            <div className="lg:col-span-4">
              <V5MediaFigure
                media={V5_MEDIA.jonathanSeated}
                tone="dark"
                aspectClassName="aspect-[4/5]"
                showCaption={false}
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                FREE 15-MINUTE INTRO CALL // ZERO OBLIGATION
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Still wondering whether you’ll get real traction for $
                {PRACTICE_CONFIG.sessionFee}?
              </h3>
              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-2xl">
                Test the conversation firsthand before paying a dollar. We’ll
                talk plainly about what brought you here, check telehealth
                schedule fit (Monday–Thursday), and see if my direct style
                clicks for you.
              </p>
              <div className="pt-2">
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v5-btn-light"
                >
                  <span>Schedule Free 15-Minute Consultation</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
