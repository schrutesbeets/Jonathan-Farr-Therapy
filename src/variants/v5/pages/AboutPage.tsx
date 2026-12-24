import { useState, type CSSProperties } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  EDUCATION_CREDENTIALS,
  PRACTICE_CONFIG,
  V5_MEDIA,
} from '../data/siteContent';
import { V5MediaFigure } from '../components/V5MediaFigure';
import { V5FitChecker } from '../components/V5FitChecker';
import { EditableText } from '../../../copy-editor/EditableText';

export function AboutPage() {
  const timelineSteps = [...EDUCATION_CREDENTIALS].reverse();
  const [selectedStepIdx, setSelectedStepIdx] = useState(timelineSteps.length - 1);
  const activeStep = timelineSteps[selectedStepIdx];

  return (
    <div>
      {/* Hero / Story Lead + Dual Archival Photos (Non-Clickable) */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-1.5 rounded-full">
              <EditableText
                id="v5.about.hero.eyebrow"
                label="About Hero · Eyebrow"
                route="/v5/about"
                singleLine
                defaultText="ABOUT JONATHAN FARR, LMHC // 100% TELEHEALTH"
              />
            </div>

            <h1 className="heading-display font-bold tracking-tight">
              <EditableText
                id="v5.about.hero.lead"
                label="About Hero · Headline Lead"
                route="/v5/about"
                singleLine
                defaultText="I was an imposter,"
              />{' '}
              <EditableText
                id="v5.about.hero.accent"
                label="About Hero · Headline Accent"
                route="/v5/about"
                singleLine
                className="font-editorial italic font-normal text-[var(--accent-signal)]"
                defaultText="too."
              />
            </h1>

            <div className="space-y-4 text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
              <EditableText
                as="p"
                id="v5.about.story.p1"
                label="About Story · Paragraph 1"
                route="/v5/about"
                defaultText="I have a bachelor’s degree in film production, and that was the beginning of my own imposter syndrome. Directors had “vision,” I thought, of the grand movies they made. The only vision I had was being a production assistant standing at 28th and Broadway trying to stop traffic with nothing but a two-way radio… and no health insurance."
              />
              <EditableText
                as="p"
                id="v5.about.story.p2"
                label="About Story · Paragraph 2"
                route="/v5/about"
                defaultText="I was a resident assistant in college, though, and I really loved that role—building community and, especially, talking with students one-on-one about their problems and lives. When a supervisor told me about getting a master’s degree in higher education, I went for it."
              />
              <p>
                <EditableText
                  id="v5.about.story.p3.a"
                  label="About Story · Paragraph 3 (Opening)"
                  route="/v5/about"
                  defaultText="Four years later, I was the director of a residence hall when a student approached me in the cafeteria. "
                />
                <EditableText
                  id="v5.about.story.p3.quote"
                  label="About Story · Paragraph 3 (Quote)"
                  route="/v5/about"
                  singleLine
                  className="italic text-[var(--ink-primary)] font-medium"
                  defaultText="“Can we just… talk?”"
                />
                <EditableText
                  id="v5.about.story.p3.b"
                  label="About Story · Paragraph 3 (Middle)"
                  route="/v5/about"
                  defaultText=" he asked. After making sure he was aware of the university’s counseling center, he still chose me. It was the moment in my life when the "
                />
                <EditableText
                  id="v5.about.story.p3.signal"
                  label="About Story · Paragraph 3 (Signal)"
                  route="/v5/about"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="signal of belief"
                />
                <EditableText
                  id="v5.about.story.p3.c"
                  label="About Story · Paragraph 3 (Bridge)"
                  route="/v5/about"
                  defaultText="—in my own abilities—finally began to drown out the "
                />
                <EditableText
                  id="v5.about.story.p3.noise"
                  label="About Story · Paragraph 3 (Noise)"
                  route="/v5/about"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="noise of imposter syndrome"
                />
                .
              </p>
              <EditableText
                as="p"
                id="v5.about.story.p4"
                label="About Story · Paragraph 4"
                route="/v5/about"
                defaultText="A couple years later, I enrolled in another master’s program—this time in counseling psychology—and here I am. Today I practice 100% via telehealth across Massachusetts, Colorado, and Florida (with New Hampshire coming soon). The noise of my own imposter syndrome hasn’t gone away; it probably never will. But in my own journey, I’ve chosen to focus on growing and amplifying that signal of belief."
              />
            </div>
          </div>

          <aside
            aria-label="Portraits of Jonathan Farr"
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-5 space-y-5"
          >
            <V5MediaFigure
              media={V5_MEDIA.jonathanGlasses}
              priority="high"
              aspectClassName="aspect-[4/5]"
              route="/v5/about"
            />

            <V5MediaFigure
              media={V5_MEDIA.jonathan1997}
              aspectClassName="aspect-[4/3]"
              route="/v5/about"
            />
          </aside>
        </div>
      </section>

      {/* Interactive Career Signal Timeline */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 reveal-on-scroll">
            <div className="space-y-3">
              <EditableText
                as="p"
                id="v5.about.timeline.eyebrow"
                label="Timeline · Eyebrow"
                route="/v5/about"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
                defaultText="EDUCATION & LICENSURE // SIGNAL TIMELINE"
              />
              <EditableText
                as="h2"
                id="v5.about.timeline.heading"
                label="Timeline · Heading"
                route="/v5/about"
                className="heading-section font-bold"
                defaultText="From film set PA to multi-state telehealth clinician."
              />
            </div>

            <a
              href={PRACTICE_CONFIG.licenseVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-technical uppercase tracking-wider text-[var(--ink-primary)] hover:text-[var(--accent-signal)] underline underline-offset-4"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v5.about.timeline.verify"
                label="Timeline · Verify License Link"
                route="/v5/about"
                singleLine
                interactive
                defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber} on Mass.gov`}
              />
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
                  <EditableText
                    id={`v5.about.timeline.${step.id}.year`}
                    label={`Timeline (${step.id}) · Year`}
                    route="/v5/about"
                    singleLine
                    interactive
                    className={`font-technical text-xs block font-semibold ${
                      isSelected
                        ? 'text-[#34d399]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                    defaultText={step.year}
                  />
                  <EditableText
                    id={`v5.about.timeline.${step.id}.credential`}
                    label={`Timeline (${step.id}) · Credential`}
                    route="/v5/about"
                    interactive
                    className="font-semibold text-sm block mt-1 leading-snug"
                    defaultText={step.credential}
                  />
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center reveal-on-scroll"
          >
            <div className="lg:col-span-5 space-y-2 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] pb-4 lg:pb-0 lg:pr-6">
              <p className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]">
                <EditableText
                  id={`v5.about.timeline.${activeStep.id}.stage`}
                  label={`Timeline (${activeStep.id}) · Stage Label`}
                  route="/v5/about"
                  singleLine
                  defaultText={activeStep.stageLabel}
                />{' '}
                · {activeStep.year}
              </p>
              <EditableText
                as="h3"
                id={`v5.about.timeline.${activeStep.id}.credential`}
                label={`Timeline (${activeStep.id}) · Credential`}
                route="/v5/about"
                className="text-xl sm:text-2xl font-bold"
                defaultText={activeStep.credential}
              />
              <EditableText
                as="p"
                id={`v5.about.timeline.${activeStep.id}.institution`}
                label={`Timeline (${activeStep.id}) · Institution`}
                route="/v5/about"
                singleLine
                className="text-sm font-medium text-[var(--ink-secondary)]"
                defaultText={activeStep.institution}
              />
            </div>

            <div className="lg:col-span-7 space-y-3">
              <EditableText
                as="p"
                id={`v5.about.timeline.${activeStep.id}.beat`}
                label={`Timeline (${activeStep.id}) · Detail`}
                route="/v5/about"
                className="text-base text-[var(--ink-primary)] leading-relaxed"
                defaultText={activeStep.signalBeat}
              />
              <EditableText
                as="p"
                id="v5.about.timeline.footnote"
                label="Timeline · Licensure Footnote"
                route="/v5/about"
                className="text-xs text-[var(--ink-muted)]"
                defaultText={`Currently licensed in Massachusetts (#${PRACTICE_CONFIG.licenseNumber}), Colorado, and Florida — with New Hampshire coming soon. All sessions are 100% telehealth only.`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Voice Split */}
      <section className="border-b border-[var(--border-hairline)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div
            style={{ '--scroll-stagger': 0 } as CSSProperties}
            className="lg:col-span-5 reveal-on-scroll"
          >
            <V5MediaFigure
              media={V5_MEDIA.jonathanSeated}
              aspectClassName="aspect-[4/5]"
              route="/v5/about"
            />
          </div>

          <div
            style={{ '--scroll-stagger': 1 } as CSSProperties}
            className="lg:col-span-7 space-y-6 reveal-on-scroll"
          >
            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 sm:p-8 space-y-4">
              <EditableText
                as="p"
                id="v5.about.voice.eyebrow"
                label="Clinical Voice · Eyebrow"
                route="/v5/about"
                singleLine
                className="font-technical text-xs uppercase tracking-widest font-semibold text-[#34d399]"
                defaultText="HOW I WORK // WHY CLIENTS STAY"
              />
              <EditableText
                as="h2"
                id="v5.about.voice.heading"
                label="Clinical Voice · Heading"
                route="/v5/about"
                className="text-2xl sm:text-3xl font-bold text-white"
                defaultText="Colorful, direct, and grounded in what you actually value."
              />
              <EditableText
                as="p"
                id="v5.about.voice.body"
                label="Clinical Voice · Body"
                route="/v5/about"
                className="text-sm sm:text-base text-[var(--surface-dark-muted)] leading-relaxed"
                defaultText="Therapy with me isn’t passive nodding. I reflect your story back to you in my own words and colorful illustrations—comparisons that often make clients laugh and immediately dial down anxiety. Life isn’t so bleak or complicated when someone reads it back to you in a way you’ve never considered before, connecting your daily behaviors back to the values that actually sustain you."
              />
            </div>

            <V5MediaFigure
              media={V5_MEDIA.obanSunset}
              aspectClassName="aspect-[16/9]"
              route="/v5/about"
            />
          </div>
        </div>
      </section>

      {/* Interactive Mutual Fit Diagnostic */}
      <section className="ds-section">
        <div className="ds-container space-y-10">
          <div className="max-w-2xl space-y-3 reveal-on-scroll">
            <EditableText
              as="p"
              id="v5.about.fit.eyebrow"
              label="Mutual Fit · Eyebrow"
              route="/v5/about"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="INTERACTIVE MUTUAL FIT DIAGNOSTIC"
            />
            <EditableText
              as="h2"
              id="v5.about.fit.heading"
              label="Mutual Fit · Heading"
              route="/v5/about"
              className="heading-section font-bold"
              defaultText="Is this the right room for you?"
            />
            <EditableText
              as="p"
              id="v5.about.fit.intro"
              label="Mutual Fit · Intro"
              route="/v5/about"
              className="text-[var(--ink-secondary)]"
              defaultText="Check what sounds true for you to see how our working style lines up before booking."
            />
          </div>

          <V5FitChecker />
        </div>
      </section>
    </div>
  );
}
