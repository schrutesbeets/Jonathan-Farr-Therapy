import type { CSSProperties } from 'react';
import { ArrowUpRight, Check, Minus, ShieldCheck } from 'lucide-react';
import {
  EDUCATION_CREDENTIALS,
  FIT_CRITERIA,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* BAND 1 — Dark Pine About Hero */}
      <section className="fletcher-band-black ds-section fletcher-hero-offset">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6">
            <EditableText
              as="p"
              id="v3.about.hero.eyebrow"
              label="About Hero · Eyebrow"
              route="/v3/about"
              singleLine
              dataHeroEnter
              style={{ '--stagger': 0 } as CSSProperties}
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-pine-muted)]"
              defaultText="About Jonathan Farr, LMHC · Signal Over Noise"
            />
            <h1
              data-hero-enter=""
              style={{ '--stagger': 1 } as CSSProperties}
              className="fletcher-h1 text-[var(--fletcher-on-pine)]"
            >
              <EditableText
                id="v3.about.hero.title"
                label="About Hero · Headline"
                route="/v3/about"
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
              className="space-y-4 text-base sm:text-lg text-[var(--fletcher-on-pine-muted)] leading-relaxed max-w-2xl"
            >
              <EditableText
                as="p"
                id="v3.about.story.p1"
                label="About Story · Paragraph 1"
                route="/v3/about"
                defaultText="I have a bachelor’s degree in film production, but that was the beginning of my own imposter syndrome. Directors had “vision,” I thought, of the grand movies they made. The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with nothing but a two-way radio… and no health insurance."
              />
              <EditableText
                as="p"
                id="v3.about.story.p2"
                label="About Story · Paragraph 2"
                route="/v3/about"
                defaultText="I was a resident assistant in college, though, and I really loved that role — building community and, especially, talking with students one on one about their problems and lives. When a supervisor told me about getting a master’s degree in higher education, I went for it."
              />
              <EditableText
                as="p"
                id="v3.about.story.p3"
                label="About Story · Paragraph 3"
                route="/v3/about"
                defaultText="Four years later, I was the director of a residence hall, and a student approached me in the cafeteria. “Can we just... talk?” he asked. After making sure he was aware of the university’s counseling center, he still chose me. It was the moment in my life when the signal of belief — in my own abilities — finally began to drown out the noise of imposter syndrome."
                richFallback={
                  <>
                    Four years later, I was the director of a residence hall, and a
                    student approached me in the cafeteria. “Can we just... talk?”
                    he asked. After making sure he was aware of the university’s
                    counseling center, he still chose me. It was the moment in my
                    life when the{' '}
                    <strong className="text-[var(--fletcher-on-pine)]">signal</strong>{' '}
                    of belief — in my own abilities — finally began to drown out the{' '}
                    <strong className="text-[var(--fletcher-on-pine)]">noise</strong>{' '}
                    of imposter syndrome.
                  </>
                }
              />
              <EditableText
                as="p"
                id="v3.about.story.p4"
                label="About Story · Paragraph 4"
                route="/v3/about"
                defaultText="A couple years later, I enrolled in another master’s program — this time in counseling psychology — and here I am. The noise of my own imposter syndrome hasn’t gone away; it probably never will. But in my own journey, I’ve chosen to focus on growing and amplifying that signal of belief."
              />
            </div>
          </div>

          <div
            data-hero-enter=""
            style={{ '--stagger': 2 } as CSSProperties}
            className="lg:col-span-5 space-y-6"
          >
            <figure className="v3-media-frame-zoom overflow-hidden ds-media-frame border-[var(--fletcher-border-dark)] bg-[var(--fletcher-cypress)]">
              <img
                src={assetUrl('media/jonathan-glasses.jpg')}
                alt="Jonathan Farr portrait in April 2026 wearing clear-frame glasses and patterned shirt"
                width={1064}
                height={1600}
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <EditableText
                as="figcaption"
                id="v3.about.photo.glasses.caption"
                label="About Portrait · Caption"
                route="/v3/about"
                singleLine
                className="px-4 py-2.5 fletcher-meta text-xs text-[var(--fletcher-on-pine-muted)]"
                defaultText="April 2026"
              />
            </figure>

            <figure className="v3-media-frame-zoom sm:w-3/4 sm:ml-auto overflow-hidden ds-media-frame border-[var(--fletcher-border-dark)] bg-[var(--fletcher-cypress)]">
              <img
                src={assetUrl('media/jonathan-1997.jpg')}
                alt="Jonathan Farr in 1997 filming with a camera in a college dorm room"
                width={1600}
                height={1199}
                loading="lazy"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <EditableText
                as="figcaption"
                id="v3.about.photo.1997.caption"
                label="About 1997 Photo · Caption"
                route="/v3/about"
                singleLine
                className="px-4 py-2.5 fletcher-meta text-xs text-[var(--fletcher-on-pine-muted)]"
                defaultText="Me in 1997, trying to find my “vision”"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* BAND 2 — Full-Bleed 50/50 Celadon Mist Clinical Philosophy */}
      <section className="fletcher-band-white fletcher-split-50">
        <div className="v3-split-media relative overflow-clip bg-[var(--fletcher-mist-alt)] min-h-[24rem] lg:min-h-full">
          <img
            src={assetUrl('media/jonathan-seated.jpg')}
            alt="Jonathan Farr seated casually on a chair with boots and plaid shirt"
            width={1066}
            height={1600}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="flex items-center justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <div className="max-w-lg space-y-6 reveal-on-scroll v3-reveal-from-right">
            <EditableText
              as="p"
              id="v3.about.voice.eyebrow"
              label="Clinical Voice · Eyebrow"
              route="/v3/about"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
              defaultText="Clinical Voice & Integrative Approach"
            />
            <EditableText
              as="h2"
              id="v3.about.voice.heading"
              label="Clinical Voice · Heading"
              route="/v3/about"
              className="fletcher-h2 text-[var(--fletcher-pine)]"
              defaultText="Clarity on what the hell you want out of life."
            />
            <EditableText
              as="p"
              id="v3.about.voice.p1"
              label="Clinical Voice · Paragraph 1"
              route="/v3/about"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="I combine evidence-based modalities—including Acceptance and Commitment Therapy (ACT), Internal Family Systems (IFS), CBT, and Person-Centered therapy—to help you connect daily behaviors back to your real values rather than chasing external approval."
            />
            <EditableText
              as="p"
              id="v3.about.voice.p2"
              label="Clinical Voice · Paragraph 2"
              route="/v3/about"
              className="text-base sm:text-lg text-[var(--fletcher-pine)]/85 leading-relaxed"
              defaultText="Therapy with me is rich, colorful, often entertaining, and sometimes even fun. I don’t just nod silently—I reflect what you’re navigating in vivid comparisons and metaphors that dial down anxiety and help you see who you actually are."
            />
            <div className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fletcher-btn-primary"
              >
                <EditableText id="v3.about.voice.cta" label="Clinical Voice · CTA" route="/v3/about" singleLine interactive defaultText="Schedule Free 15-Minute Consultation" />
                <ArrowUpRight className="w-4 h-4 v3-icon-ur" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3 — Slate Cypress Mutual Fit Matrix */}
      <section className="fletcher-band-dark ds-section">
        <div className="ds-container space-y-12">
          <div className="max-w-2xl space-y-2 reveal-on-scroll">
            <EditableText
              as="p"
              id="v3.about.fit.eyebrow"
              label="Mutual Fit · Eyebrow"
              route="/v3/about"
              singleLine
              className="fletcher-meta text-xs uppercase text-[var(--fletcher-on-cypress-muted)]"
              defaultText="Client Fit // No Surprises"
            />
            <EditableText
              as="h2"
              id="v3.about.fit.heading"
              label="Mutual Fit · Heading"
              route="/v3/about"
              className="fletcher-h2 text-[var(--fletcher-on-cypress)]"
              defaultText="Right fit matters."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article
              style={{ '--scroll-stagger': 0 } as CSSProperties}
              className="v3-card-interactive ds-card border-[var(--fletcher-border-dark)] p-7 sm:p-10 space-y-5 reveal-on-scroll"
            >
              <EditableText
                as="h3"
                id="v3.about.fit.best.heading"
                label="Fit · Best With Heading"
                route="/v3/about"
                className="fletcher-h3 text-[var(--fletcher-on-cypress)]"
                defaultText="I work best with clients who…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-[var(--fletcher-on-cypress-muted)]">
                {FIT_CRITERIA.bestWith.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 shrink-0 text-[var(--fletcher-on-cypress)] mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText id={`v3.about.fit.best.${idx}`} label={`Fit · Best With #${idx + 1}`} route="/v3/about" defaultText={item} />
                  </li>
                ))}
              </ul>
            </article>

            <article
              style={{ '--scroll-stagger': 1 } as CSSProperties}
              className="v3-card-interactive ds-card border-[var(--fletcher-border-dark)] bg-[var(--fletcher-pine)]/45 p-7 sm:p-10 space-y-5 reveal-on-scroll"
            >
              <EditableText
                as="h3"
                id="v3.about.fit.notfor.heading"
                label="Fit · Not For You Heading"
                route="/v3/about"
                className="fletcher-h3 text-[var(--fletcher-on-cypress)]"
                defaultText="I’m probably not the therapist for you if…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-[var(--fletcher-on-cypress-muted)]">
                {FIT_CRITERIA.notForYouIf.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Minus
                      className="w-5 h-5 shrink-0 text-[var(--fletcher-on-cypress)] mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText id={`v3.about.fit.notfor.${idx}`} label={`Fit · Not For You #${idx + 1}`} route="/v3/about" defaultText={item} />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* BAND 4 — Celadon Mist Education & Licensure Ledger */}
      <section className="fletcher-band-white ds-section">
        <div className="max-w-[min(64rem,var(--ds-page-max-width))] mx-auto space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--fletcher-border)] pb-5 reveal-on-scroll">
            <div className="space-y-1">
              <EditableText
                as="p"
                id="v3.about.edu.eyebrow"
                label="Education · Eyebrow"
                route="/v3/about"
                singleLine
                className="fletcher-meta text-xs uppercase text-[var(--fletcher-cypress)]"
                defaultText="Credentials & Licensure"
              />
              <EditableText
                as="h2"
                id="v3.about.edu.heading"
                label="Education · Heading"
                route="/v3/about"
                className="fletcher-h2 text-[var(--fletcher-pine)]"
                defaultText="Education & Qualifications"
              />
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fletcher-btn-outline-dark"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v3.about.edu.verify"
                label="Education · Verify License Button"
                route="/v3/about"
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
                className="v3-card-interactive ds-card border-[var(--fletcher-border)] bg-[var(--fletcher-mist-alt)]/45 p-6 space-y-1.5 reveal-on-scroll"
              >
                <EditableText
                  as="p"
                  id={`v3.about.edu.${edu.year}.year`}
                  label={`Education (${edu.year}) · Year`}
                  route="/v3/about"
                  singleLine
                  className="fletcher-meta text-xs uppercase text-[var(--fletcher-rust)]"
                  defaultText={edu.year}
                />
                <EditableText
                  as="p"
                  id={`v3.about.edu.${edu.year}.credential`}
                  label={`Education (${edu.year}) · Credential`}
                  route="/v3/about"
                  className="fletcher-display text-xl sm:text-2xl text-[var(--fletcher-pine)]"
                  defaultText={edu.credential}
                />
                <EditableText
                  as="p"
                  id={`v3.about.edu.${edu.year}.institution`}
                  label={`Education (${edu.year}) · Institution`}
                  route="/v3/about"
                  className="text-sm text-[var(--fletcher-pine)]/80"
                  defaultText={edu.institution}
                />
              </div>
            ))}
          </div>

          <EditableText
            as="p"
            id="v3.about.edu.note"
            label="Education · Verification Note"
            route="/v3/about"
            className="text-xs text-[var(--fletcher-cypress)]"
            defaultText="To verify on Mass.gov: under “License Board,” choose “Board of Registration of Allied Mental Health and Human Services Professions,” enter “Jonathan Farr,” and click Search."
          />
        </div>
      </section>
    </div>
  );
}
