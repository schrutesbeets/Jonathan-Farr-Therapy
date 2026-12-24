import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Globe, Lock, Receipt } from 'lucide-react';
import {
  PRACTICE_CONFIG,
  SERVICES_SPECIALTIES,
  V5_MEDIA,
} from '../data/siteContent';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { EditableText } from '../../../copy-editor/EditableText';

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
              <EditableText
                id="v5.services.hero.eyebrow"
                label="Services Hero · Eyebrow"
                route="/v5/services"
                singleLine
                defaultText="SERVICES, FEES & OUT-OF-NETWORK REIMBURSEMENT"
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v5.services.hero.lead"
                label="Services Hero · Headline Lead"
                route="/v5/services"
                singleLine
                defaultText="The only people who dictate what happens in the session are"
              />{' '}
              <EditableText
                id="v5.services.hero.accent"
                label="Services Hero · Headline Accent"
                route="/v5/services"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="you and me."
              />
            </h1>

            <EditableText
              as="p"
              id="v5.services.hero.body"
              label="Services Hero · Body"
              route="/v5/services"
              className="text-lg text-[var(--ink-secondary)] leading-relaxed"
              defaultText={`I operate as an out-of-network, private-pay provider so your care isn’t constrained by insurance quotas, arbitrary session caps, or forced diagnostic labels. All care is delivered 100% via telehealth across ${PRACTICE_CONFIG.licenseStates} (New Hampshire coming soon).`}
            />

            <V5MediaFigure
              media={V5_MEDIA.studioMic}
              priority="high"
              aspectClassName="aspect-[16/9]"
              route="/v5/services"
            />
          </div>

          <aside
            aria-label="Fee Breakdown"
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5 lg:sticky lg:top-24 ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-4">
              <EditableText
                id="v5.services.fee.eyebrow"
                label="Fee Card · Label"
                route="/v5/services"
                singleLine
                className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]"
                defaultText="INDIVIDUAL SESSION"
              />
              <EditableText
                id="v5.services.fee.amount"
                label="Fee Card · Amount"
                route="/v5/services"
                singleLine
                className="text-3xl font-bold text-[var(--accent-signal)]"
                defaultText={`$${PRACTICE_CONFIG.sessionFee}`}
              />
            </div>

            <ul className="space-y-3 text-sm text-[var(--ink-secondary)]">
              <li className="flex items-center gap-2.5">
                <Lock
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <EditableText
                  id="v5.services.fee.bullet.0"
                  label="Fee Card · Bullet #1"
                  route="/v5/services"
                  defaultText={`${PRACTICE_CONFIG.sessionMinutes}-minute 1-on-1 telehealth-only video session`}
                />
              </li>
              <li className="flex items-center gap-2.5">
                <Globe
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <EditableText
                  id="v5.services.fee.bullet.1"
                  label="Fee Card · Bullet #2"
                  route="/v5/services"
                  defaultText={`Licensed in ${PRACTICE_CONFIG.licenseStates} · ${PRACTICE_CONFIG.comingSoonState}`}
                />
              </li>
              <li className="flex items-center gap-2.5">
                <Receipt
                  className="w-4 h-4 text-[var(--accent-signal)] shrink-0"
                  aria-hidden="true"
                />
                <EditableText
                  id="v5.services.fee.bullet.2"
                  label="Fee Card · Bullet #3"
                  route="/v5/services"
                  defaultText="Monthly superbills provided automatically or on request"
                />
              </li>
            </ul>

            <div className="space-y-2.5 pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full v5-btn-primary"
              >
                <EditableText
                  id="v5.services.fee.cta-primary"
                  label="Fee Card · Primary CTA"
                  route="/v5/services"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#v5-mentaya-checker"
                className="w-full v5-btn-secondary"
              >
                <EditableText
                  id="v5.services.fee.cta-secondary"
                  label="Fee Card · Secondary CTA"
                  route="/v5/services"
                  singleLine
                  interactive
                  defaultText="Check Your OON Benefits"
                />
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Mentaya Out-of-Network Benefits Eligibility Section */}
      <section
        id="v5-mentaya-checker"
        className="border-b border-[var(--border-hairline)] ds-section"
      >
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6 reveal-on-scroll">
          <div className="space-y-2">
            <EditableText
              as="p"
              id="v5.services.mentaya.eyebrow"
              label="Mentaya · Eyebrow"
              route="/v5/services"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="INSTANT REIMBURSEMENT CHECKER // MENTAYA"
            />
            <EditableText
              as="h2"
              id="v5.services.mentaya.heading"
              label="Mentaya · Heading"
              route="/v5/services"
              className="heading-section font-bold"
              defaultText="Check your out-of-network benefits in 60 seconds."
            />
            <EditableText
              as="p"
              id="v5.services.mentaya.body"
              label="Mentaya · Description"
              route="/v5/services"
              className="text-sm sm:text-base text-[var(--ink-secondary)]"
              defaultText="Many PPO and out-of-network plans reimburse a significant portion of each session once your deductible is met. You can submit the monthly superbill I provide directly to your insurance carrier for free, or use Mentaya to submit claims automatically for a 5% fee."
            />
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
            <EditableText
              as="p"
              id="v5.services.specialties.eyebrow"
              label="Specialties · Eyebrow"
              route="/v5/services"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="WHO I WORK WITH // SPECIALTIES"
            />
            <EditableText
              as="h2"
              id="v5.services.specialties.heading"
              label="Specialties · Heading"
              route="/v5/services"
              className="heading-section font-bold"
              defaultText="Focused support around your actual world."
            />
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
                  route="/v5/services"
                />
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <EditableText
                      as="p"
                      id={`v5.services.spec.${spec.id}.kicker`}
                      label={`Specialty (${spec.id}) · Kicker`}
                      route="/v5/services"
                      singleLine
                      className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                      defaultText={spec.kicker}
                    />
                    <EditableText
                      as="h3"
                      id={`v5.services.spec.${spec.id}.title`}
                      label={`Specialty (${spec.id}) · Title`}
                      route="/v5/services"
                      singleLine
                      className="text-xl font-bold"
                      defaultText={spec.title}
                    />
                    <EditableText
                      as="p"
                      id={`v5.services.spec.${spec.id}.summary`}
                      label={`Specialty (${spec.id}) · Summary`}
                      route="/v5/services"
                      className="text-sm text-[var(--ink-secondary)] leading-relaxed"
                      defaultText={spec.summary}
                    />
                  </div>
                  <div>
                    <Link
                      to={spec.to}
                      className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-signal)] underline underline-offset-4"
                    >
                      <EditableText
                        id={`v5.services.spec.${spec.id}.link`}
                        label={`Specialty (${spec.id}) · Link`}
                        route="/v5/services"
                        singleLine
                        interactive
                        defaultText={`${spec.linkLabel} →`}
                      />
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
                route="/v5/services"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <EditableText
                as="p"
                id="v5.services.callout.eyebrow"
                label="Services Callout · Eyebrow"
                route="/v5/services"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]"
                defaultText="FREE 15-MINUTE INTRO CALL // ZERO OBLIGATION"
              />
              <EditableText
                as="h3"
                id="v5.services.callout.heading"
                label="Services Callout · Heading"
                route="/v5/services"
                className="text-2xl sm:text-3xl font-bold text-white"
                defaultText={`Still wondering whether you’ll get real traction for $${PRACTICE_CONFIG.sessionFee}?`}
              />
              <EditableText
                as="p"
                id="v5.services.callout.body"
                label="Services Callout · Body"
                route="/v5/services"
                className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-2xl"
                defaultText="Test the conversation firsthand before paying a dollar. We’ll talk plainly about what brought you here, check telehealth schedule fit (Monday–Thursday), and see if my direct style clicks for you."
              />
              <div className="pt-2">
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v5-btn-light"
                >
                  <EditableText
                    id="v5.services.callout.cta"
                    label="Services Callout · CTA"
                    route="/v5/services"
                    singleLine
                    interactive
                    defaultText="Schedule Free 15-Minute Consultation"
                  />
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
