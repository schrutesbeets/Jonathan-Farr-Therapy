import type { CSSProperties } from 'react';
import { ArrowUpRight, Calendar, Lock, Mail, MessageSquare, Phone } from 'lucide-react';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { assetUrl } from '../../../lib/assetUrl';

export function ContactPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Full-Bleed Vermilion Contact Hero */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-6 space-y-6">
            <p
              data-hero-enter=""
              style={{ '--stagger': 0 } as CSSProperties}
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
            >
              ACCEPTING NEW CLIENTS · {PRACTICE_CONFIG.availability.toUpperCase()}
            </p>
            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              Let’s
              <br />
              Chat.
            </h1>
            <p
              data-hero-enter=""
              style={{ '--stagger': 2 } as CSSProperties}
              className="font-prose text-lg sm:text-xl opacity-95 max-w-xl leading-relaxed"
            >
              Schedule a free, 15-minute consultation to talk through what
              brought you here and make sure we’re the right fit.
            </p>
            <div
              data-hero-enter=""
              style={{ '--stagger': 3 } as CSSProperties}
              className="pt-2 flex flex-wrap gap-4"
            >
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <span>Request Intro Call</span>
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
              <a
                href={PRACTICE_CONFIG.contactWidgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <span>Request Alternate Time</span>
              </a>
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-6"
          >
            <figure className="v2-media-frame-zoom overflow-hidden ds-media-frame bg-[var(--meriden-espresso)]">
              <img
                src={assetUrl('media/runway-28.jpg')}
                alt="Runway 28 stretching toward the horizon at twilight"
                width={1600}
                height={1044}
                className="w-full h-auto aspect-[4/3] object-cover v2-media-zoom"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Contact & Scheduling Paths */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
          <article
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="v2-card-lift ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/60 p-8 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>STEP 01 // FREE INTRO CALL</span>
            </div>
            <h2 className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)]">
              Schedule a Free 15-Minute Consultation
            </h2>
            <p className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed">
              Visit my profile and click{' '}
              <strong>“Request Intro Call”</strong> to grab a 15-minute slot
              directly on my calendar. If a time you’d like doesn’t appear, send
              a quick message via SimplePractice to check alternate Monday–Thursday
              openings.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-solid"
              >
                <span>Request Intro Call</span>
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
              <a
                href={PRACTICE_CONFIG.contactWidgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <span>Send Availability Message</span>
              </a>
            </div>
          </article>

          <article
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="v2-card-lift ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/60 p-8 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>STEP 02 // DIRECT &amp; PORTAL</span>
            </div>
            <h2 className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)]">
              Call, Text, Email, or Client Portal
            </h2>
            <div className="space-y-3 font-prose text-base text-[var(--meriden-espresso)]">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--meriden-vermilion)] shrink-0" aria-hidden="true" />
                <a
                  href={PRACTICE_CONFIG.phoneHref}
                  className="font-semibold hover:text-[var(--meriden-vermilion)] underline underline-offset-4"
                >
                  {PRACTICE_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--meriden-vermilion)] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PRACTICE_CONFIG.email}`}
                  className="font-semibold hover:text-[var(--meriden-vermilion)] underline underline-offset-4 break-all"
                >
                  {PRACTICE_CONFIG.email}
                </a>
              </p>
            </div>

            <p className="text-xs font-prose text-[var(--meriden-terracotta)] bg-[var(--meriden-cream)] border border-[var(--meriden-vermilion)]/25 rounded-lg p-3">
              <strong>Note:</strong> When texting or emailing me, be sure to
              leave out sensitive information or details. Standard texting and
              email aren’t secure to HIPAA standards.
            </p>

            <div className="pt-1">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Existing Client Portal</span>
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
