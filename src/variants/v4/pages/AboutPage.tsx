import { useOutletContext } from 'react-router-dom';
import { ArrowUpRight, Check, Minus, ShieldCheck } from 'lucide-react';
import {
  EDUCATION_CREDENTIALS,
  FIT_CRITERIA,
  PRACTICE_CONFIG,
} from '../data/siteContent';
import { DevoraLabel } from '../components/DevoraLabel';
import { DevoraColorFillText } from '../components/DevoraColorFillText';
import { DevoraMilestoneTrack } from '../components/DevoraMilestoneTrack';
import type { V4OutletContext } from '../V4Layout';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

export function AboutPage() {
  const { animStyle } = useOutletContext<V4OutletContext>();

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — White Linen Hero + Dual Portraits */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6">
            <div data-blur-reveal="">
              <DevoraLabel
                text="About Jonathan Farr, LMHC"
                copyId="v4.about.hero.eyebrow"
                copyLabel="About Hero · Eyebrow"
                copyRoute="/v4/about"
              />
            </div>
            <EditableText
              as="h1"
              id="v4.about.hero.title"
              label="About Hero · Headline"
              route="/v4/about"
              dataBlurReveal
              className="devora-h1 text-[var(--devora-ink)]"
              defaultText="I was an imposter, too."
            />

            <div
              data-blur-reveal=""
              className="space-y-4 text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed max-w-2xl"
            >
              <EditableText
                as="p"
                id="v4.about.story.p1"
                label="About Story · Paragraph 1"
                route="/v4/about"
                defaultText="I have a bachelor’s degree in film production, but that was the beginning of my own imposter syndrome. Directors had “vision,” I thought, of the grand movies they made. The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with nothing but a two-way radio… and no health insurance."
              />
              <EditableText
                as="p"
                id="v4.about.story.p2"
                label="About Story · Paragraph 2"
                route="/v4/about"
                defaultText="I was a resident assistant in college, though, and I really loved that role — building community and, especially, talking with students one on one about their problems and lives. When a supervisor told me about getting a master’s degree in higher education, I went for it."
              />
              <EditableText
                as="p"
                id="v4.about.story.p3"
                label="About Story · Paragraph 3"
                route="/v4/about"
                defaultText="Four years later, I was the director of a residence hall, and a student approached me in the cafeteria. “Can we just... talk?” he asked. After making sure he was aware of the university’s counseling center, he still chose me. It was the moment in my life when the signal of belief — in my own abilities — finally began to drown out the noise of imposter syndrome."
                richFallback={
                  <>
                    Four years later, I was the director of a residence hall, and a
                    student approached me in the cafeteria. “Can we just... talk?”
                    he asked. After making sure he was aware of the university’s
                    counseling center, he still chose me. It was the moment in my
                    life when the{' '}
                    <strong className="text-[var(--devora-ink)]">signal</strong> of
                    belief — in my own abilities — finally began to drown out the{' '}
                    <strong className="text-[var(--devora-ink)]">noise</strong> of
                    imposter syndrome.
                  </>
                }
              />
              <EditableText
                as="p"
                id="v4.about.story.p4"
                label="About Story · Paragraph 4"
                route="/v4/about"
                defaultText="A couple years later, I enrolled in another master’s program — this time in counseling psychology — and here I am. The noise of my own imposter syndrome hasn’t gone away; it probably never will. But in my own journey, I’ve chosen to focus on growing and amplifying that signal of belief."
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <figure
              data-blur-reveal=""
              className="overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-white)]"
            >
              <img
                src={assetUrl('media/jonathan-glasses.jpg')}
                alt="Jonathan Farr portrait in April 2026 wearing clear-frame glasses and patterned shirt"
                width={1064}
                height={1600}
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <EditableText
                as="figcaption"
                id="v4.about.photo.glasses.caption"
                label="About Portrait · Caption"
                route="/v4/about"
                singleLine
                className="px-4 py-2.5 text-xs text-[var(--devora-ink-muted)]"
                defaultText="April 2026"
              />
            </figure>

            <figure
              data-image-reveal=""
              className="sm:w-4/5 sm:ml-auto overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-white)]"
            >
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
                id="v4.about.photo.1997.caption"
                label="About 1997 Photo · Caption"
                route="/v4/about"
                singleLine
                className="px-4 py-2.5 text-xs text-[var(--devora-ink-muted)]"
                defaultText="Me in 1997, trying to find my “vision”"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* SECTION 2 — White Clinical Philosophy Split */}
      <section className="devora-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-5">
            <figure
              data-image-reveal=""
              className="overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-linen)]"
            >
              <img
                src={assetUrl('media/jonathan-seated.jpg')}
                alt="Jonathan Farr seated casually on a chair with boots and plaid shirt"
                width={1066}
                height={1600}
                loading="lazy"
                className="w-full h-auto object-cover object-top aspect-[4/5]"
              />
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div data-scroll-reveal="">
              <DevoraLabel
                text="Clinical Voice & Integrative Approach"
                copyId="v4.about.voice.eyebrow"
                copyLabel="Clinical Voice · Eyebrow"
                copyRoute="/v4/about"
              />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Clarity on what the hell you want out of life."
              className="devora-h2"
              animStyle={animStyle}
              copyId="v4.about.voice.heading"
              copyLabel="Clinical Voice · Heading"
              copyRoute="/v4/about"
            />
            <EditableText
              as="p"
              id="v4.about.voice.p1"
              label="Clinical Voice · Paragraph 1"
              route="/v4/about"
              dataScrollReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="I combine evidence-based modalities—including Acceptance and Commitment Therapy (ACT), Internal Family Systems (IFS), CBT, and Person-Centered therapy—to help you connect daily behaviors back to your real values rather than chasing external approval."
            />
            <EditableText
              as="p"
              id="v4.about.voice.p2"
              label="Clinical Voice · Paragraph 2"
              route="/v4/about"
              dataScrollReveal
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="Therapy with me is rich, colorful, often entertaining, and sometimes even fun. I don’t just nod silently—I reflect what you’re navigating in vivid comparisons and metaphors that dial down anxiety and help you see who you actually are."
            />
            <div data-scroll-reveal="" className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-primary"
              >
                <EditableText
                  id="v4.about.voice.cta"
                  label="Clinical Voice · CTA"
                  route="/v4/about"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Midnight Navy Mutual Fit Matrix */}
      <section className="devora-band-navy ds-section">
        <div className="ds-container space-y-12">
          <div data-scroll-reveal="" className="max-w-2xl space-y-4">
            <DevoraLabel
              text="Mutual Fit · No Surprises"
              tone="dark"
              copyId="v4.about.fit.eyebrow"
              copyLabel="Mutual Fit · Eyebrow"
              copyRoute="/v4/about"
            />
            <EditableText
              as="h2"
              id="v4.about.fit.heading"
              label="Mutual Fit · Heading"
              route="/v4/about"
              className="devora-h2 text-[var(--devora-on-navy)]"
              defaultText="Right fit matters."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article
              data-scroll-reveal=""
              className="devora-gradient-card p-7 sm:p-10 space-y-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <EditableText
                as="h3"
                id="v4.about.fit.best.heading"
                label="Fit · Best With Heading"
                route="/v4/about"
                className="devora-h4 text-white"
                defaultText="I work best with clients who…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-white/90">
                {FIT_CRITERIA.bestWith.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 shrink-0 text-white mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v4.about.fit.best.${idx}`}
                      label={`Fit · Best With #${idx + 1}`}
                      route="/v4/about"
                      defaultText={item}
                    />
                  </li>
                ))}
              </ul>
            </article>

            <article
              data-scroll-reveal=""
              className="ds-card border-[var(--devora-border-dark)] bg-[var(--devora-navy-deep)]/60 p-7 sm:p-10 space-y-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <EditableText
                as="h3"
                id="v4.about.fit.notfor.heading"
                label="Fit · Not For You Heading"
                route="/v4/about"
                className="devora-h4 text-[var(--devora-on-navy)]"
                defaultText="I’m probably not the therapist for you if…"
              />
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-[var(--devora-on-navy-muted)]">
                {FIT_CRITERIA.notForYouIf.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Minus
                      className="w-5 h-5 shrink-0 text-[var(--devora-on-navy)] mt-0.5"
                      aria-hidden="true"
                    />
                    <EditableText
                      id={`v4.about.fit.notfor.${idx}`}
                      label={`Fit · Not For You #${idx + 1}`}
                      route="/v4/about"
                      defaultText={item}
                    />
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4 — White Education & Licensure Progressive Milestone Track */}
      <section className="devora-band-white ds-section">
        <div className="ds-container space-y-10">
          <div
            data-scroll-reveal=""
            className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--devora-border)] pb-6"
          >
            <div className="space-y-3">
              <DevoraLabel
                text="Credentials & Licensure"
                copyId="v4.about.edu.eyebrow"
                copyLabel="Education · Eyebrow"
                copyRoute="/v4/about"
              />
              <EditableText
                as="h2"
                id="v4.about.edu.heading"
                label="Education · Heading"
                route="/v4/about"
                className="devora-h2 text-[var(--devora-ink)]"
                defaultText="Education & Qualifications"
              />
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="devora-btn-outline-dark"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v4.about.edu.verify"
                label="Education · Verify License Button"
                route="/v4/about"
                singleLine
                interactive
                defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber}`}
              />
            </a>
          </div>

          <DevoraMilestoneTrack
            items={EDUCATION_CREDENTIALS}
            animStyle={animStyle}
            scope="edu"
            route="/v4/about"
          />

          <EditableText
            as="p"
            id="v4.about.edu.note"
            label="Education · Verification Note"
            route="/v4/about"
            dataScrollReveal
            className="text-xs text-[var(--devora-ink-muted)]"
            defaultText="To verify on Mass.gov: under “License Board,” choose “Board of Registration of Allied Mental Health and Human Services Professions,” enter “Jonathan Farr,” and click Search."
          />
        </div>
      </section>
    </div>
  );
}
