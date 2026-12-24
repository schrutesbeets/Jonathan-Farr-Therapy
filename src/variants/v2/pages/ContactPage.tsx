import type { CSSProperties } from 'react';
import { ArrowUpRight, Calendar, Lock, Mail, MessageSquare, Phone } from 'lucide-react';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function ContactPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Full-Bleed Vermilion Contact Hero */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-6 space-y-6">
            <EditableText
              as="p"
              id="v2.contact.hero.eyebrow"
              label="Contact Hero · Eyebrow"
              route="/v2/contact"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText={`ACCEPTING NEW CLIENTS · ${PRACTICE_CONFIG.availability.toUpperCase()}`}
            />
            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              <EditableText
                id="v2.contact.hero.title"
                label="Contact Hero · Headline"
                route="/v2/contact"
                defaultText="Let’s Chat."
                richFallback={
                  <>
                    Let’s
                    <br />
                    Chat.
                  </>
                }
              />
            </h1>
            <EditableText
              as="p"
              id="v2.contact.hero.body"
              label="Contact Hero · Body"
              route="/v2/contact"
              dataHeroEnter
              style={{ '--stagger': 2 } as CSSProperties}
              className="font-prose text-lg sm:text-xl opacity-95 max-w-xl leading-relaxed"
              defaultText="Schedule a free, 15-minute consultation to talk through what brought you here and make sure we’re the right fit."
            />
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
                <EditableText
                  id="v2.contact.hero.cta-primary"
                  label="Contact Hero · Primary CTA"
                  route="/v2/contact"
                  singleLine
                  interactive
                  defaultText="Request Intro Call"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
              <a
                href={PRACTICE_CONFIG.contactWidgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-light"
              >
                <EditableText
                  id="v2.contact.hero.cta-secondary"
                  label="Contact Hero · Secondary CTA"
                  route="/v2/contact"
                  singleLine
                  interactive
                  defaultText="Request Alternate Time"
                />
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
              <EditableText
                id="v2.contact.step1.eyebrow"
                label="Contact Step 1 · Eyebrow"
                route="/v2/contact"
                singleLine
                defaultText="STEP 01 // FREE INTRO CALL"
              />
            </div>
            <EditableText
              as="h2"
              id="v2.contact.step1.heading"
              label="Contact Step 1 · Heading"
              route="/v2/contact"
              className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)]"
              defaultText="Schedule a Free 15-Minute Consultation"
            />
            <EditableText
              as="p"
              id="v2.contact.step1.body"
              label="Contact Step 1 · Body"
              route="/v2/contact"
              className="font-prose text-base text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="Visit my profile and click “Request Intro Call” to grab a 15-minute slot directly on my calendar. If a time you’d like doesn’t appear, send a quick message via SimplePractice to check alternate Monday–Thursday openings."
              richFallback={
                <>
                  Visit my profile and click{' '}
                  <strong>“Request Intro Call”</strong> to grab a 15-minute slot
                  directly on my calendar. If a time you’d like doesn’t appear, send
                  a quick message via SimplePractice to check alternate Monday–Thursday
                  openings.
                </>
              }
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-solid"
              >
                <EditableText
                  id="v2.contact.step1.cta-primary"
                  label="Contact Step 1 · Primary CTA"
                  route="/v2/contact"
                  singleLine
                  interactive
                  defaultText="Request Intro Call"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
              <a
                href={PRACTICE_CONFIG.contactWidgetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <EditableText
                  id="v2.contact.step1.cta-secondary"
                  label="Contact Step 1 · Secondary CTA"
                  route="/v2/contact"
                  singleLine
                  interactive
                  defaultText="Send Availability Message"
                />
              </a>
            </div>
          </article>

          <article
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="v2-card-lift ds-card border-[var(--meriden-vermilion)]/25 bg-[var(--meriden-cream-tint)]/60 p-8 space-y-4 reveal-on-scroll"
          >
            <div className="flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v2.contact.step2.eyebrow"
                label="Contact Step 2 · Eyebrow"
                route="/v2/contact"
                singleLine
                defaultText="STEP 02 // DIRECT & PORTAL"
              />
            </div>
            <EditableText
              as="h2"
              id="v2.contact.step2.heading"
              label="Contact Step 2 · Heading"
              route="/v2/contact"
              className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)]"
              defaultText="Call, Text, Email, or Client Portal"
            />
            <div className="space-y-3 font-prose text-base text-[var(--meriden-espresso)]">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--meriden-vermilion)] shrink-0" aria-hidden="true" />
                <a
                  href={PRACTICE_CONFIG.phoneHref}
                  className="font-semibold hover:text-[var(--meriden-vermilion)] underline underline-offset-4"
                >
                  <EditableText
                    id="v2.contact.phone"
                    label="Contact · Phone"
                    route="/v2/contact"
                    singleLine
                    interactive
                    defaultText={PRACTICE_CONFIG.phone}
                  />
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--meriden-vermilion)] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PRACTICE_CONFIG.email}`}
                  className="font-semibold hover:text-[var(--meriden-vermilion)] underline underline-offset-4 break-all"
                >
                  <EditableText
                    id="v2.contact.email"
                    label="Contact · Email"
                    route="/v2/contact"
                    singleLine
                    interactive
                    defaultText={PRACTICE_CONFIG.email}
                  />
                </a>
              </p>
            </div>

            <EditableText
              as="p"
              id="v2.contact.hipaa"
              label="Contact · HIPAA Notice"
              route="/v2/contact"
              className="text-xs font-prose text-[var(--meriden-terracotta)] bg-[var(--meriden-cream)] border border-[var(--meriden-vermilion)]/25 rounded-lg p-3"
              defaultText="Note: When texting or emailing me, be sure to leave out sensitive information or details. Standard texting and email aren’t secure to HIPAA standards."
              richFallback={
                <>
                  <strong>Note:</strong> When texting or emailing me, be sure to
                  leave out sensitive information or details. Standard texting and
                  email aren’t secure to HIPAA standards.
                </>
              }
            />

            <div className="pt-1">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v2.contact.portal-cta"
                  label="Contact · Client Portal Button"
                  route="/v2/contact"
                  singleLine
                  interactive
                  defaultText="Existing Client Portal"
                />
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
