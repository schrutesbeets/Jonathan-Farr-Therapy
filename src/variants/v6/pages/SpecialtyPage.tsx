import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  PRACTICE_CONFIG,
  SPECIALTY_NAV_ITEMS,
  SPECIALTY_PAGES,
  type SpecialtyPageId,
} from '../data/siteContent';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { V6FaqAccordion } from '../components/V6FaqAccordion';
import { EditableText } from '../../../copy-editor/EditableText';
import {
  buildFaqSchema,
  buildSpecialtyServiceSchema,
  useV6RouteHead,
} from '../hooks/useV6RouteHead';

interface SpecialtyPageProps {
  specialtyId: SpecialtyPageId;
}

export function SpecialtyPage({ specialtyId }: SpecialtyPageProps) {
  const page = SPECIALTY_PAGES[specialtyId];
  const otherSpecialties = SPECIALTY_NAV_ITEMS.filter((item) => item.id !== specialtyId);

  useV6RouteHead({
    title: page.seoTitle,
    description: page.seoDescription,
    canonicalPath: page.canonicalPath,
    schemas: [
      buildSpecialtyServiceSchema({
        name: page.seoTitle,
        description: page.seoDescription,
        canonicalPath: page.canonicalPath,
        audienceType: page.audienceType,
      }),
      buildFaqSchema(page.faqs),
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
              <EditableText
                id={`v6.specialty.${page.id}.eyebrow`}
                label={`${page.id} · Eyebrow`}
                route={page.route}
                singleLine
                defaultText={page.eyebrow}
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id={`v6.specialty.${page.id}.lead`}
                label={`${page.id} · Headline Lead`}
                route={page.route}
                singleLine
                defaultText={page.headlineLead}
              />{' '}
              <EditableText
                id={`v6.specialty.${page.id}.accent`}
                label={`${page.id} · Headline Accent`}
                route={page.route}
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText={page.headlineAccent}
              />
            </h1>

            <EditableText
              as="p"
              id={`v6.specialty.${page.id}.heroBody`}
              label={`${page.id} · Hero Body`}
              route={page.route}
              className="text-lg sm:text-xl text-[var(--ink-secondary)] max-w-2xl leading-relaxed"
              defaultText={page.heroBody}
            />

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v6-btn-primary"
              >
                <span>{page.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link to="/v6/services" className="v6-btn-secondary">
                <span>Rates &amp; OON Benefits (${PRACTICE_CONFIG.sessionFee})</span>
              </Link>
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5"
          >
            <V6MediaFigure
              media={page.heroMedia}
              priority="high"
              aspectClassName="aspect-[4/3]"
              route={page.route}
            />
          </div>
        </div>
      </section>

      {/* Midnight Navy Tipping Points Band */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-3xl space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
              SOUND FAMILIAR? // THE TIPPING POINT
            </p>
            <h2 className="heading-section font-bold text-white">
              {page.tippingHeading}
            </h2>
            <p className="text-[var(--surface-dark-muted)] text-base sm:text-lg leading-relaxed">
              {page.tippingIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
            {page.tippingPoints.map((tp, idx) => (
              <article
                key={tp.id}
                style={{ '--scroll-stagger': idx } as CSSProperties}
                className="ds-card border-white/18 bg-white/5 p-6 space-y-3 reveal-on-scroll"
              >
                <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                  {tp.label}
                </p>
                <p className="text-base sm:text-lg font-medium text-white leading-snug">
                  {tp.quote}
                </p>
                <p className="text-xs text-[var(--surface-dark-muted)] pt-3 border-t border-white/15 leading-relaxed">
                  → {tp.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Anticipated Pushback + Plain-English Method */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6 reveal-on-scroll">
            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                WAIT — LET’S ADDRESS THE OBVIOUS QUESTION
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)]">
                {page.pushbackQuestion}
              </h2>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                <strong className="font-bold text-[var(--ink-primary)]">
                  {page.pushbackAnswerLead}
                </strong>{' '}
                {page.pushbackAnswerBody}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                HOW WE ACTUALLY WORK
              </p>
              <h2 className="heading-section font-bold">{page.methodHeading}</h2>
              <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                {page.methodBody}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-5 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              {page.shiftsTitle}
            </p>
            <ul className="space-y-3.5 text-sm sm:text-base text-[var(--ink-primary)]">
              {page.shifts.map((shift, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 shrink-0 mt-1 text-[var(--accent-signal)]"
                    aria-hidden="true"
                  />
                  <span>{shift}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
              <p className="font-technical text-xs uppercase tracking-widest text-[var(--ink-muted)]">
                RELATED ESSAY
              </p>
              <Link
                to={`/v6/blog/${page.relatedPostSlug}`}
                className="inline-flex items-start gap-2 text-sm font-semibold text-[var(--accent-signal)] hover:underline"
              >
                <span>{page.relatedPostLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Specialty FAQs (1:1 synced with FAQPage JSON-LD schema) */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="max-w-[min(56rem,var(--ds-page-max-width))] mx-auto space-y-8 reveal-on-scroll">
          <V6FaqAccordion
            items={page.faqs}
            scope={page.id}
            route={page.route}
            headingId={`v6-${page.id}-faq-heading`}
            eyebrow="STRAIGHT ANSWERS // FREQUENT QUESTIONS"
            headingText="What you’re probably wondering right now."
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

      {/* Cross-links to other specialty pages */}
      <section className="ds-section">
        <div className="ds-container space-y-6 reveal-on-scroll">
          <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
            EXPLORE OTHER SPECIALTY PAGES
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherSpecialties.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="group ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-5 flex items-center justify-between gap-4 no-underline text-[var(--ink-primary)] hover:border-[var(--accent-signal)] transition-colors"
              >
                <div className="space-y-1">
                  <p className="text-base font-bold group-hover:text-[var(--accent-signal)] transition-colors">
                    {item.label}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">{item.subtitle}</p>
                </div>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-[var(--accent-signal)] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
