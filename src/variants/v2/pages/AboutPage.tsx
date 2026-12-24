import type { CSSProperties } from 'react';
import { ArrowUpRight, Check, Minus, ShieldCheck } from 'lucide-react';
import {
  EDUCATION_CREDENTIALS,
  FIT_CRITERIA,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import {
  MeridenMosaicStrip,
  ScallopBadgeShape,
} from '../components/MeridenShapes';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — Full-Bleed Vermilion About Hero ("I was an imposter, too.") */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6">
            <EditableText
              as="p"
              id="v2.about.hero.eyebrow"
              label="About Hero · Eyebrow"
              route="/v2/about"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText="ABOUT JONATHAN FARR, LMHC // SIGNAL OVER NOISE"
            />

            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="font-display type-hero text-[var(--ds-on-accent)]"
            >
              <EditableText
                id="v2.about.hero.title"
                label="About Hero · Headline"
                route="/v2/about"
                defaultText="I was an imposter, too."
                richFallback={
                  <>
                    I was an
                    <br />
                    imposter, too.
                  </>
                }
              />
            </h1>

            <div
              data-hero-enter=""
              style={{ '--stagger': 2 } as CSSProperties}
              className="space-y-4 font-prose text-base sm:text-lg opacity-95 leading-relaxed max-w-2xl"
            >
              <EditableText
                as="p"
                id="v2.about.story.p1"
                label="About Story · Paragraph 1"
                route="/v2/about"
                defaultText="I have a bachelor’s degree in film production, but that was the beginning of my own imposter syndrome. Directors had “vision,” I thought, of the grand movies they made. The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with nothing but a two-way radio… and no health insurance."
              />
              <EditableText
                as="p"
                id="v2.about.story.p2"
                label="About Story · Paragraph 2"
                route="/v2/about"
                defaultText="I was a resident assistant in college, though, and I really loved that role — building community and, especially, talking with students one on one about their problems and lives. When a supervisor told me about getting a master’s degree in higher education, I went for it."
              />
              <EditableText
                as="p"
                id="v2.about.story.p3"
                label="About Story · Paragraph 3"
                route="/v2/about"
                defaultText="Four years later, I was the director of a residence hall, and a student approached me in the cafeteria. “Can we just... talk?” he asked. After making sure he was aware of the university’s counseling center, he still chose me. It was the moment in my life when the signal of belief — in my own abilities — finally began to drown out the noise of imposter syndrome."
                richFallback={
                  <>
                    Four years later, I was the director of a residence hall, and a
                    student approached me in the cafeteria. “Can we just... talk?”
                    he asked. After making sure he was aware of the university’s
                    counseling center, he still chose me. It was the moment in my
                    life when the <strong>signal</strong> of belief — in my own
                    abilities — finally began to drown out the{' '}
                    <strong>noise</strong> of imposter syndrome.
                  </>
                }
              />
              <EditableText
                as="p"
                id="v2.about.story.p4"
                label="About Story · Paragraph 4"
                route="/v2/about"
                defaultText="A couple years later, I enrolled in another master’s program — this time in counseling psychology — and here I am. The noise of my own imposter syndrome hasn’t gone away; it probably never will. But in my own journey, I’ve chosen to focus on growing and amplifying that signal of belief."
              />
            </div>
          </div>

          {/* Stacked Overlapping Portraits + Vintage 1997 Photo */}
          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-5 relative space-y-6"
          >
            <div className="relative">
              <div
                className="hidden sm:block absolute -top-8 -right-6 w-28 h-28 z-0 pointer-events-none"
                aria-hidden="true"
              >
                <ScallopBadgeShape
                  color="var(--meriden-sky)"
                  className="w-full h-full"
                />
              </div>

              <figure className="v2-media-frame-zoom relative z-10 overflow-hidden ds-media-frame bg-[var(--meriden-espresso)]">
                <img
                  src={assetUrl('media/jonathan-glasses.jpg')}
                  alt="Jonathan Farr portrait in April 2026 wearing clear-frame glasses and patterned shirt"
                  width={1064}
                  height={1600}
                  className="w-full h-auto object-cover aspect-[4/5] v2-media-zoom"
                />
                <EditableText
                  as="figcaption"
                  id="v2.about.photo.glasses.caption"
                  label="About Portrait · Caption"
                  route="/v2/about"
                  singleLine
                  className="bg-[var(--meriden-espresso)] text-[var(--meriden-cream)] px-4 py-2.5 font-condensed text-xs uppercase tracking-widest"
                  defaultText="April 2026"
                />
              </figure>
            </div>

            <figure className="v2-media-frame-zoom sm:w-3/4 sm:ml-auto overflow-hidden ds-media-frame border-4 border-[var(--meriden-cream)] bg-[var(--meriden-cream)] text-[var(--meriden-espresso)]">
              <img
                src={assetUrl('media/jonathan-1997.jpg')}
                alt="Jonathan Farr in 1997 filming with a camera in a college dorm room"
                width={1600}
                height={1199}
                loading="lazy"
                className="w-full h-auto object-cover aspect-[4/3] v2-media-zoom"
              />
              <EditableText
                as="figcaption"
                id="v2.about.photo.1997.caption"
                label="About 1997 Photo · Caption"
                route="/v2/about"
                singleLine
                className="px-4 py-2.5 font-condensed text-xs uppercase tracking-widest text-[var(--meriden-terracotta)]"
                defaultText="Me in 1997, trying to find my “vision”"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Warm Cream Uniqueness & Clinical Philosophy */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="lg:col-span-5 reveal-on-scroll v2-scroll-media"
          >
            <div className="v2-media-frame-zoom overflow-hidden ds-media-frame">
              <img
                src={assetUrl('media/jonathan-seated.jpg')}
                alt="Jonathan Farr seated casually on a chair with boots and plaid shirt"
                width={1066}
                height={1600}
                loading="lazy"
                className="w-full h-auto object-cover aspect-[4/5] v2-media-zoom"
              />
            </div>
          </div>

          <div
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="lg:col-span-7 space-y-6 reveal-on-scroll"
          >
            <EditableText
              as="p"
              id="v2.about.voice.eyebrow"
              label="Clinical Voice · Eyebrow"
              route="/v2/about"
              singleLine
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]"
              defaultText="CLINICAL VOICE & INTEGRATIVE APPROACH"
            />
            <EditableText
              as="h2"
              id="v2.about.voice.heading"
              label="Clinical Voice · Heading"
              route="/v2/about"
              className="font-display type-h2 text-[var(--meriden-vermilion)]"
              defaultText="Clarity on what the hell you want out of life."
            />
            <EditableText
              as="p"
              id="v2.about.voice.p1"
              label="Clinical Voice · Paragraph 1"
              route="/v2/about"
              className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="I combine evidence-based modalities—including Acceptance and Commitment Therapy (ACT), Internal Family Systems (IFS), CBT, and Person-Centered therapy—to help you connect daily behaviors back to your real values rather than chasing external approval."
            />
            <EditableText
              as="p"
              id="v2.about.voice.p2"
              label="Clinical Voice · Paragraph 2"
              route="/v2/about"
              className="font-prose text-base sm:text-lg text-[var(--meriden-espresso)] leading-relaxed"
              defaultText="Therapy with me is rich, colorful, often entertaining, and sometimes even fun. I don’t just nod silently—I reflect what you’re navigating in vivid comparisons and metaphors that dial down anxiety and help you see who you actually are."
            />
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-vermilion"
              >
                <EditableText
                  id="v2.about.voice.cta"
                  label="Clinical Voice · CTA"
                  route="/v2/about"
                  singleLine
                  interactive
                  defaultText="Schedule a Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 v2-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Vermilion Mutual Fit Matrix */}
      <section className="bg-[var(--meriden-vermilion)] text-[var(--ds-on-accent)] ds-section">
        <div className="ds-container space-y-12">
          <div className="max-w-2xl space-y-2 reveal-on-scroll">
            <EditableText
              as="p"
              id="v2.about.fit.eyebrow"
              label="Mutual Fit · Eyebrow"
              route="/v2/about"
              singleLine
              className="font-condensed text-xs sm:text-sm uppercase tracking-[0.22em] text-[var(--meriden-cream)]"
              defaultText="CLIENT FIT // NO SURPRISES"
            />
            <EditableText
              as="h2"
              id="v2.about.fit.heading"
              label="Mutual Fit · Heading"
              route="/v2/about"
              className="font-display type-h2 text-[var(--ds-on-accent)]"
              defaultText="Right Fit Matters."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v2-card-lift ds-card border-transparent bg-[var(--meriden-cream)] text-[var(--meriden-espresso)] p-7 sm:p-10 space-y-5 reveal-on-scroll"
            >
              <EditableText
                as="h3"
                id="v2.about.fit.best.heading"
                label="Fit · Best With Heading"
                route="/v2/about"
                className="font-display-quote text-2xl sm:text-3xl text-[var(--meriden-terracotta)]"
                defaultText="I work best with clients who…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 font-prose text-base">
                {FIT_CRITERIA.bestWith.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 shrink-0 text-[var(--meriden-vermilion)] mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v2.about.fit.best.${idx}`}
                      label={`Fit · Best With #${idx + 1}`}
                      route="/v2/about"
                      defaultText={item}
                    />
                  </li>
                ))}
              </ul>
            </article>

            <article
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="v2-card-lift ds-card border-white/40 bg-[var(--meriden-terracotta)]/25 text-[var(--ds-on-accent)] p-7 sm:p-10 space-y-5 reveal-on-scroll"
            >
              <EditableText
                as="h3"
                id="v2.about.fit.notfor.heading"
                label="Fit · Not For You Heading"
                route="/v2/about"
                className="font-display-quote text-2xl sm:text-3xl text-[var(--ds-on-accent)]"
                defaultText="I’m probably not the therapist for you if…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 font-prose text-base text-[var(--meriden-cream)]">
                {FIT_CRITERIA.notForYouIf.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Minus
                      className="w-5 h-5 shrink-0 text-[var(--meriden-marigold)] mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v2.about.fit.notfor.${idx}`}
                      label={`Fit · Not For You #${idx + 1}`}
                      route="/v2/about"
                      defaultText={item}
                    />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Education & Licensure Ledger */}
      <section className="bg-[var(--meriden-cream)] ds-section">
        <div className="max-w-[min(64rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--meriden-vermilion)]/20 pb-5 reveal-on-scroll">
            <div>
              <EditableText
                as="p"
                id="v2.about.edu.eyebrow"
                label="Education · Eyebrow"
                route="/v2/about"
                singleLine
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[var(--meriden-vermilion)]"
                defaultText="CREDENTIALS & LICENSURE"
              />
              <EditableText
                as="h2"
                id="v2.about.edu.heading"
                label="Education · Heading"
                route="/v2/about"
                className="font-display type-h2 text-[var(--meriden-terracotta)]"
                defaultText="Education & Qualifications"
              />
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-vermilion"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v2.about.edu.verify"
                label="Education · Verify License Button"
                route="/v2/about"
                singleLine
                interactive
                defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber}`}
              />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 ds-grid-gap">
            {EDUCATION_CREDENTIALS.map((edu, idx) => (
              <div
                key={edu.year}
                style={{ '--scroll-stagger': idx % 2 } as CSSProperties}
                className="v2-card-lift ds-card border-[var(--meriden-vermilion)]/20 bg-[var(--meriden-cream-tint)]/55 p-6 space-y-1.5 reveal-on-scroll"
              >
                <EditableText
                  as="p"
                  id={`v2.about.edu.${edu.year}.year`}
                  label={`Education (${edu.year}) · Year`}
                  route="/v2/about"
                  singleLine
                  className="font-condensed text-sm uppercase tracking-widest text-[var(--meriden-vermilion)]"
                  defaultText={edu.year}
                />
                <EditableText
                  as="p"
                  id={`v2.about.edu.${edu.year}.credential`}
                  label={`Education (${edu.year}) · Credential`}
                  route="/v2/about"
                  className="font-display-quote text-xl text-[var(--meriden-terracotta)]"
                  defaultText={edu.credential}
                />
                <EditableText
                  as="p"
                  id={`v2.about.edu.${edu.year}.institution`}
                  label={`Education (${edu.year}) · Institution`}
                  route="/v2/about"
                  className="font-prose text-sm text-[var(--meriden-espresso)]"
                  defaultText={edu.institution}
                />
              </div>
            ))}
          </div>

          <EditableText
            as="p"
            id="v2.about.edu.note"
            label="Education · Verification Note"
            route="/v2/about"
            className="font-prose text-xs text-[var(--meriden-terracotta)]"
            defaultText="To verify on Mass.gov: under “License Board,” choose “Board of Registration of Allied Mental Health and Human Services Professions,” enter “Jonathan Farr,” and click Search."
          />
        </div>
      </section>

      <MeridenMosaicStrip />
    </div>
  );
}
