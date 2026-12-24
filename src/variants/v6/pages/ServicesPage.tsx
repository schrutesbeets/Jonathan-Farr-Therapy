import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Globe, Lock, Receipt } from 'lucide-react';
import {
  PRACTICE_CONFIG,
  SERVICES_SPECIALTIES,
  THERAPY_MODALITIES,
  V6_MEDIA,
} from '../data/siteContent';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { EditableText } from '../../../copy-editor/EditableText';
import {
  buildPracticeSchema,
  buildSpecialtyServiceSchema,
  useV6RouteHead,
} from '../hooks/useV6RouteHead';

export function ServicesPage() {
  useV6RouteHead({
    title: 'Rates, Telehealth Services & Out-of-Network Benefits | Jonathan Farr, LMHC',
    description:
      '$200 per 55-minute virtual individual therapy session in Massachusetts (LMHC #10134), Colorado, and Florida. Plain-English ACT therapy, monthly superbills, and instant Mentaya OON benefit checks.',
    canonicalPath: '/services',
    schemas: [
      buildPracticeSchema(),
      buildSpecialtyServiceSchema({
        name: 'Individual Private-Pay Telehealth Therapy (55 minutes)',
        description:
          'Online individual counseling drawing from Acceptance and Commitment Therapy (ACT), CBT, IFS, and Person-Centered candor with monthly superbills and Mentaya OON eligibility checks.',
        canonicalPath: '/services',
        audienceType: 'Adults in Massachusetts, Colorado, and Florida',
      }),
    ],
  });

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
                id="v6.services.hero.eyebrow"
                label="Services Hero · Eyebrow"
                route="/v6/services"
                singleLine
                defaultText={`SERVICES, RATES & OON // MA (#${PRACTICE_CONFIG.licenseNumber}), CO & FL`}
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v6.services.hero.lead"
                label="Services Hero · Headline Lead"
                route="/v6/services"
                singleLine
                defaultText="The only people who dictate what happens in session are"
              />{' '}
              <EditableText
                id="v6.services.hero.accent"
                label="Services Hero · Headline Accent"
                route="/v6/services"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="me and you."
              />
            </h1>

            <EditableText
              as="p"
              id="v6.services.hero.body"
              label="Services Hero · Body"
              route="/v6/services"
              className="text-lg text-[var(--ink-secondary)] leading-relaxed"
              defaultText={`I choose not to work with insurance companies—it cuts out administrative clutter and, more importantly, keeps third parties out of your treatment. All care is 100% online telehealth (55 minutes, one-on-one) across ${PRACTICE_CONFIG.licenseStates} (New Hampshire coming soon).`}
            />

            <V6MediaFigure
              media={V6_MEDIA.studioMic}
              priority="high"
              aspectClassName="aspect-[16/9]"
              route="/v6/services"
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
                <Lock className="w-4 h-4 text-[var(--accent-signal)] shrink-0" aria-hidden="true" />
                <span>{PRACTICE_CONFIG.sessionMinutes}-minute 1-on-1 telehealth-only video session</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[var(--accent-signal)] shrink-0" aria-hidden="true" />
                <span>Licensed in {PRACTICE_CONFIG.licenseStates} (MA #{PRACTICE_CONFIG.licenseNumber})</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Receipt className="w-4 h-4 text-[var(--accent-signal)] shrink-0" aria-hidden="true" />
                <span>Monthly superbill (it’s like an invoice) included</span>
              </li>
            </ul>

            <div className="space-y-2.5 pt-2">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full v6-btn-primary"
              >
                <span>Schedule a Free, 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#v6-mentaya-checker" className="w-full v6-btn-secondary">
                <span>Check Your Out-of-Network Benefits</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Plain-English Methods (Visible for Humans + AI/Search) */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-8 reveal-on-scroll">
          <div className="max-w-3xl space-y-3">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              HOW I WORK // METHODS IN PLAIN ENGLISH
            </p>
            <h2 className="heading-section font-bold">
              What actually happens in a 55-minute session?
            </h2>
            <p className="text-[var(--ink-secondary)] leading-relaxed">
              We start with your real story—never a worksheet blizzard or textbook acronym soup. Behind the scenes, I combine four established frameworks so you walk away with clarity you can actually use between sessions:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {THERAPY_MODALITIES.map((mod) => (
              <article
                key={mod.code}
                className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-5 space-y-2"
              >
                <span className="inline-block font-technical text-xs font-bold uppercase tracking-widest text-[var(--accent-signal)]">
                  {mod.code}
                </span>
                <h3 className="text-lg font-bold">{mod.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  {mod.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mentaya Out-of-Network Benefits Eligibility Section */}
      <section
        id="v6-mentaya-checker"
        className="border-b border-[var(--border-hairline)] ds-section"
      >
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-6 reveal-on-scroll">
          <div className="space-y-2">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              INSTANT REIMBURSEMENT CHECKER // MENTAYA
            </p>
            <h2 className="heading-section font-bold">
              How do I check my out-of-network benefits?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Easy—all you need is your insurance member ID number. Many plans reimburse a good chunk of each visit once your deductible is met. I provide a superbill (it’s like an invoice) you can submit directly to your insurance carrier for free, or you can have Mentaya submit claims for just 5% per claim.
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

      {/* 4 Dedicated Specialty & Micro-Niche Pages Grid */}
      <section className="ds-section">
        <div className="ds-container space-y-12">
          <div className="space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              SPECIALTY &amp; MICRO-NICHE PAGES
            </p>
            <h2 className="heading-section font-bold">
              Pick the page that matches your actual world.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            {SERVICES_SPECIALTIES.map((spec, idx) => (
              <article
                key={spec.id}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="ds-card overflow-hidden border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between reveal-on-scroll"
              >
                <V6MediaFigure
                  media={spec.media}
                  aspectClassName="aspect-[16/10]"
                  showCaption={false}
                  flush
                  route="/v6/services"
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

          {/* Premium-Fee Reassurance Callout */}
          <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll">
            <div className="lg:col-span-4">
              <V6MediaFigure
                media={V6_MEDIA.jonathanSeated}
                tone="dark"
                aspectClassName="aspect-[4/5]"
                showCaption={false}
                route="/v6/services"
              />
            </div>

            <div className="lg:col-span-8 space-y-4">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                FREE 15-MINUTE CONSULTATION // ZERO OBLIGATION
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Still wondering: “Will I really get something for my ${PRACTICE_CONFIG.sessionFee}?”
              </h3>
              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed max-w-2xl">
                Fair question. Talk to me for 15 minutes free first—no pressure, no intake script. You’ll hear right away how I think, check Monday–Thursday telehealth fit, and know in your gut whether this room feels worth it.
              </p>
              <div className="pt-2">
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v6-btn-light"
                >
                  <span>Schedule a Free, 15-Minute Consultation</span>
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
