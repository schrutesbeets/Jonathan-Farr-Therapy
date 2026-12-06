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

export function AboutPage() {
  const { animStyle } = useOutletContext<V4OutletContext>();

  return (
    <div className="overflow-x-clip">
      {/* SECTION 1 — White Linen Hero + Dual Portraits */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div className="lg:col-span-7 space-y-6">
            <div data-blur-reveal="">
              <DevoraLabel text="About Jonathan Farr, LMHC" />
            </div>
            <h1 data-blur-reveal="" className="devora-h1 text-[var(--devora-ink)]">
              I was an imposter, too.
            </h1>

            <div
              data-blur-reveal=""
              className="space-y-4 text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed max-w-2xl"
            >
              <p>
                I have a bachelor’s degree in film production, but that was the
                beginning of my own imposter syndrome. Directors had “vision,” I
                thought, of the grand movies they made. The only vision I had was
                being a production assistant standing at 28th and Broadway
                trying to stop traffic with nothing but a two-way radio… and no
                health insurance.
              </p>
              <p>
                I was a resident assistant in college, though, and I really loved
                that role — building community and, especially, talking with
                students one on one about their problems and lives. When a
                supervisor told me about getting a master’s degree in higher
                education, I went for it.
              </p>
              <p>
                Four years later, I was the director of a residence hall, and a
                student approached me in the cafeteria. “Can we just... talk?”
                he asked. After making sure he was aware of the university’s
                counseling center, he still chose me. It was the moment in my
                life when the{' '}
                <strong className="text-[var(--devora-ink)]">signal</strong> of
                belief — in my own abilities — finally began to drown out the{' '}
                <strong className="text-[var(--devora-ink)]">noise</strong> of
                imposter syndrome.
              </p>
              <p>
                A couple years later, I enrolled in another master’s program —
                this time in counseling psychology — and here I am. The noise
                of my own imposter syndrome hasn’t gone away; it probably never
                will. But in my own journey, I’ve chosen to focus on growing and
                amplifying that signal of belief.
              </p>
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
              <figcaption className="px-4 py-2.5 text-xs text-[var(--devora-ink-muted)]">
                April 2026
              </figcaption>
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
              <figcaption className="px-4 py-2.5 text-xs text-[var(--devora-ink-muted)]">
                Me in 1997, trying to find my “vision”
              </figcaption>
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
              <DevoraLabel text="Clinical Voice & Integrative Approach" />
            </div>
            <DevoraColorFillText
              as="h2"
              text="Clarity on what the hell you want out of life."
              className="devora-h2"
              animStyle={animStyle}
            />
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
            >
              I combine evidence-based modalities—including Acceptance and
              Commitment Therapy (ACT), Internal Family Systems (IFS), CBT, and
              Person-Centered therapy—to help you connect daily behaviors back
              to your real values rather than chasing external approval.
            </p>
            <p
              data-scroll-reveal=""
              className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
            >
              Therapy with me is rich, colorful, often entertaining, and
              sometimes even fun. I don’t just nod silently—I reflect what
              you’re navigating in vivid comparisons and metaphors that dial down
              anxiety and help you see who you actually are.
            </p>
            <div data-scroll-reveal="" className="pt-2">
              <a
                href={PRACTICE_CONFIG.introCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="devora-btn-primary"
              >
                <span>Schedule Free 15-Minute Consultation</span>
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
            <DevoraLabel text="Mutual Fit · No Surprises" tone="dark" />
            <h2 className="devora-h2 text-[var(--devora-on-navy)]">
              Right fit matters.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 ds-grid-gap">
            <article
              data-scroll-reveal=""
              className="devora-gradient-card p-7 sm:p-10 space-y-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="devora-h4 text-white">
                I work best with clients who…
              </h3>
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-white/90">
                {FIT_CRITERIA.bestWith.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 shrink-0 text-white mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article
              data-scroll-reveal=""
              className="ds-card border-[var(--devora-border-dark)] bg-[var(--devora-navy-deep)]/60 p-7 sm:p-10 space-y-5 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="devora-h4 text-[var(--devora-on-navy)]">
                I’m probably not the therapist for you if…
              </h3>
              <ul className="space-y-3.5 list-none p-0 m-0 text-base text-[var(--devora-on-navy-muted)]">
                {FIT_CRITERIA.notForYouIf.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Minus
                      className="w-5 h-5 shrink-0 text-[var(--devora-on-navy)] mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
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
              <DevoraLabel text="Credentials & Licensure" />
              <h2 className="devora-h2 text-[var(--devora-ink)]">
                Education &amp; Qualifications
              </h2>
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="devora-btn-outline-dark"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Verify MA License #{PRACTICE_CONFIG.licenseNumber}</span>
            </a>
          </div>

          <DevoraMilestoneTrack
            items={EDUCATION_CREDENTIALS}
            animStyle={animStyle}
          />

          <p data-scroll-reveal="" className="text-xs text-[var(--devora-ink-muted)]">
            To verify on Mass.gov: under “License Board,” choose “Board of
            Registration of Allied Mental Health and Human Services
            Professions,” enter “Jonathan Farr,” and click Search.
          </p>
        </div>
      </section>
    </div>
  );
}
