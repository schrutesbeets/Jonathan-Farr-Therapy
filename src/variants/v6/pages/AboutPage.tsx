import { useState, type CSSProperties } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  CLINICAL_FINGERPRINT,
  EDUCATION_CREDENTIALS,
  PRACTICE_CONFIG,
  V6_MEDIA,
} from '../data/siteContent';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { V6FitChecker } from '../components/V6FitChecker';
import { EditableText } from '../../../copy-editor/EditableText';
import { buildPersonSchema, useV6RouteHead } from '../hooks/useV6RouteHead';

export function AboutPage() {
  const timelineSteps = [...EDUCATION_CREDENTIALS].reverse();
  const [selectedStepIdx, setSelectedStepIdx] = useState(timelineSteps.length - 1);
  const activeStep = timelineSteps[selectedStepIdx];

  useV6RouteHead({
    title: 'About Jonathan Farr, LMHC — Imposter Syndrome & Aviation Therapist',
    description:
      'Film-school grad turned RA, residence hall director, and Massachusetts LMHC (#10134). Learn why I work best with curious, candid high-achievers—and who I’m not the right fit for.',
    canonicalPath: '/about',
    schemas: [buildPersonSchema()],
  });

  return (
    <div>
      {/* Hero / Story Lead + Archival Portraits */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full">
              <EditableText
                id="v6.about.hero.eyebrow"
                label="About Hero · Eyebrow"
                route="/v6/about"
                singleLine
                defaultText={`ABOUT JONATHAN FARR, LMHC #${PRACTICE_CONFIG.licenseNumber} // 100% TELEHEALTH`}
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v6.about.hero.lead"
                label="About Hero · Headline Lead"
                route="/v6/about"
                singleLine
                defaultText="I was an imposter,"
              />{' '}
              <EditableText
                id="v6.about.hero.accent"
                label="About Hero · Headline Accent"
                route="/v6/about"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="too."
              />
            </h1>

            <div className="space-y-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              <EditableText
                as="p"
                id="v6.about.story.p1"
                label="About Story · Paragraph 1"
                route="/v6/about"
                defaultText="I have a bachelor’s degree in film production, but that was the beginning of my own imposter syndrome. Directors had “vision,” I thought, of the grand movies they made. The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with nothing but a two-way radio… and no health insurance."
              />
              <EditableText
                as="p"
                id="v6.about.story.p2"
                label="About Story · Paragraph 2"
                route="/v6/about"
                defaultText="I was a resident assistant in college, though, and I really loved that role — building community and, especially, talking with students one on one about their problems and lives. When a supervisor told me about getting a master’s degree in higher education, I went for it."
              />
              <p>
                <EditableText
                  id="v6.about.story.p3.a"
                  label="About Story · Paragraph 3 (Opening)"
                  route="/v6/about"
                  defaultText="Four years later, I was the director of a residence hall, and a student approached me in the cafeteria. "
                />
                <EditableText
                  id="v6.about.story.p3.quote"
                  label="About Story · Paragraph 3 (Quote)"
                  route="/v6/about"
                  singleLine
                  className="italic text-[var(--ink-primary)] font-medium"
                  defaultText="“Can we just… talk?”"
                />
                <EditableText
                  id="v6.about.story.p3.b"
                  label="About Story · Paragraph 3 (Middle)"
                  route="/v6/about"
                  defaultText=" he asked. After making sure he was aware of the university’s counseling center, he still chose me. It was the moment in my life when the "
                />
                <EditableText
                  id="v6.about.story.p3.signal"
                  label="About Story · Paragraph 3 (Signal)"
                  route="/v6/about"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="signal of belief"
                />
                <EditableText
                  id="v6.about.story.p3.c"
                  label="About Story · Paragraph 3 (Bridge)"
                  route="/v6/about"
                  defaultText=" — in my own abilities — finally began to drown out the "
                />
                <EditableText
                  id="v6.about.story.p3.noise"
                  label="About Story · Paragraph 3 (Noise)"
                  route="/v6/about"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="noise of imposter syndrome"
                />
                .
              </p>
              <EditableText
                as="p"
                id="v6.about.story.p4"
                label="About Story · Paragraph 4"
                route="/v6/about"
                defaultText="A couple years later, I enrolled in another master’s program — this time in counseling psychology — and here I am. Today I offer 100% online therapy in Massachusetts, Colorado, and Florida (with New Hampshire coming soon). The noise of my own imposter syndrome hasn’t gone away; it probably never will. But in my own journey, I’ve chosen to focus on growing and amplifying that signal of belief."
              />
            </div>
          </div>

          <aside
            aria-label="Portraits of Jonathan Farr"
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5 space-y-5"
          >
            <V6MediaFigure
              media={V6_MEDIA.jonathanGlasses}
              priority="high"
              aspectClassName="aspect-[4/5]"
              route="/v6/about"
            />
            <V6MediaFigure
              media={V6_MEDIA.jonathan1997}
              aspectClassName="aspect-[4/3]"
              route="/v6/about"
            />
          </aside>
        </div>
      </section>

      {/* Interactive Career Signal Timeline */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="space-y-3">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                EDUCATION &amp; LICENSURE // SIGNAL TIMELINE
              </p>
              <h2 className="heading-section font-bold">
                From film-set PA to multi-state telehealth clinician.
              </h2>
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-technical uppercase tracking-wider text-[var(--ink-primary)] hover:text-[var(--accent-signal)] underline underline-offset-4"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Verify MA License #{PRACTICE_CONFIG.licenseNumber} on Mass.gov</span>
            </a>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 reveal-on-scroll"
            role="group"
            aria-label="Select career milestone year"
          >
            {timelineSteps.map((step, idx) => {
              const isSelected = idx === selectedStepIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStepIdx(idx)}
                  className={`ds-card p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[var(--surface-dark)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)]'
                      : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] text-[var(--ink-primary)] hover:border-[var(--accent-signal)]'
                  }`}
                >
                  <span
                    className={`font-technical text-xs block font-semibold ${
                      isSelected ? 'text-[#34d399]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {step.year}
                  </span>
                  <span className="font-semibold text-sm block mt-1 leading-snug">
                    {step.credential}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll"
          >
            <div className="lg:col-span-5 space-y-2 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] pb-4 lg:pb-0 lg:pr-6">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                {activeStep.stageLabel} · {activeStep.year}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold">{activeStep.credential}</h3>
              <p className="text-sm font-medium text-[var(--ink-secondary)]">
                {activeStep.institution}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <p className="text-base text-[var(--ink-primary)] leading-relaxed">
                {activeStep.signalBeat}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                Currently licensed in Massachusetts (#{PRACTICE_CONFIG.licenseNumber}), Colorado, and Florida — with New Hampshire coming soon. All sessions are 100% telehealth only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Voice & What Most Therapists Miss */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-5 reveal-on-scroll">
            <V6MediaFigure
              media={V6_MEDIA.jonathanSeated}
              aspectClassName="aspect-[4/5]"
              route="/v6/about"
            />
          </div>

          <div className="lg:col-span-7 space-y-6 reveal-on-scroll">
            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 sm:p-8 space-y-4">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]">
                CLINICAL FINGERPRINT // WHAT I NOTICE
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Colorful, direct, and grounded in what you actually believe.
              </h2>
              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed">
                {CLINICAL_FINGERPRINT.noticeMostMiss}
              </p>
              <p className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed">
                Validating your experience with colorful comparisons that make you laugh takes the edge off anxiety and depression. Life isn’t so scary, bleak, or complicated when someone reads it back to you in a way you never thought about—always anchored in clinical work drawn from ACT, CBT, IFS, and real human candor.
              </p>
            </div>

            <V6MediaFigure
              media={V6_MEDIA.obanSunset}
              aspectClassName="aspect-[16/9]"
              route="/v6/about"
            />
          </div>
        </div>
      </section>

      {/* Interactive Mutual Fit Diagnostic */}
      <section className="ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-2xl space-y-3 reveal-on-scroll">
            <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
              WHO I WORK BEST WITH // MUTUAL FIT
            </p>
            <h2 className="heading-section font-bold">
              Is this the right room for you?
            </h2>
            <p className="text-[var(--ink-secondary)]">
              Private-pay therapy works best when neither of us is pretending to be someone we’re not. Check what sounds true for you before booking.
            </p>
          </div>

          <V6FitChecker />
        </div>
      </section>
    </div>
  );
}
