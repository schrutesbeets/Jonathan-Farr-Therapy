import { useId, useState, type CSSProperties } from 'react';
import { ChevronDown, Gauge } from 'lucide-react';
import {
  AUTOCROSS_ZONES,
  BOUNDARY_QUESTIONS,
  V1_MEDIA,
} from '../data/siteContent';
import { V1MediaFigure } from './V1MediaLightbox';
import { EditableText } from '../../../copy-editor/EditableText';

export function V1AutocrossConsole() {
  const sliderId = useId();
  const [gripLevel, setGripLevel] = useState(82);
  const [photoView, setPhotoView] = useState<'car' | 'track'>('car');
  const [activeBoundaryIdx, setActiveBoundaryIdx] = useState(0);

  const currentZone =
    AUTOCROSS_ZONES.find(
      (zone) => gripLevel >= zone.min && gripLevel <= zone.max,
    ) ?? AUTOCROSS_ZONES[1];

  const activePhoto =
    photoView === 'car' ? V1_MEDIA.autocrossCar : V1_MEDIA.autocrossTrack;

  // Map 0..100 to semicircular gauge arc (-90deg to +90deg)
  const clamped = Math.max(0, Math.min(100, gripLevel));
  const needleAngle = -90 + (clamped / 100) * 180;
  const arcTotal = 219.91; // pi * 70
  const arcFill = (clamped / 100) * arcTotal;

  const zoneAccent =
    currentZone.tone === 'signal'
      ? 'var(--accent-signal)'
      : currentZone.tone === 'critical'
        ? '#f07152'
        : currentZone.tone === 'warning'
          ? '#eab308'
          : 'var(--surface-dark-muted)';

  return (
    <div className="space-y-10">
      {/* Upper Split: Narrative + Grip Telemetry Dial vs. Dual Photo Switcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
        <div
          style={{ '--scroll-stagger': 0 } as CSSProperties}
          className="lg:col-span-7 space-y-5 reveal-on-scroll"
        >
          <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
            <Gauge className="w-4 h-4" aria-hidden="true" />
            <EditableText
              id="v1.autocross.eyebrow"
              label="Autocross · Eyebrow"
              route="/v1"
              singleLine
              defaultText="02 // THE AUTOCROSS PRINCIPLE: GRIP VS. SPINOUT"
            />
          </div>

          <EditableText
            as="h2"
            id="v1.autocross.heading"
            label="Autocross · Heading"
            route="/v1"
            className="heading-section font-bold"
            defaultText="What if you could live life at or near the limit—instead of constantly trying to push past it?"
            richFallback={
              <>
                What if you could live life <em className="font-editorial">at</em> or{' '}
                <em className="font-editorial">near</em> the limit—instead of
                constantly trying to push past it?
              </>
            }
          />

          <EditableText
            as="p"
            id="v1.autocross.body1"
            label="Autocross · Paragraph 1"
            route="/v1"
            className="text-[var(--surface-dark-muted)] leading-relaxed"
            defaultText="The tires on a race car only have so much grip. Just before they lose that grip, they tell you—you’ll hear them start to chirp. Chances are, that’s where you are right now, and it’s a frightening place. You’re afraid you’re going to lose grip completely and spin out."
            richFallback={
              <>
                The tires on a race car only have so much grip. Just before they lose
                that grip, they tell you—you’ll hear them start to{' '}
                <strong className="text-[var(--surface-dark-ink)]">chirp</strong>.
                Chances are, that’s where you are right now, and it’s a frightening
                place. You’re afraid you’re going to lose grip completely and spin out.
              </>
            }
          />

          <EditableText
            as="p"
            id="v1.autocross.body2"
            label="Autocross · Paragraph 2"
            route="/v1"
            className="text-[var(--surface-dark-muted)] leading-relaxed"
            defaultText="Does that mean settling for limitations? Absolutely not. It’s that very chirping of the tires that tells an autocross driver where the limit is—and knowing that limit is what gets them around the track faster. Developing that awareness so you can set real boundaries without burning out is what we do together."
            richFallback={
              <>
                Does that mean settling for limitations?{' '}
                <strong className="text-[var(--surface-dark-ink)]">
                  Absolutely not.
                </strong>{' '}
                It’s that very chirping of the tires that tells an autocross driver
                where the limit is—and knowing that limit is what gets them around
                the track <em>faster</em>. Developing that awareness so you can set
                real boundaries without burning out is what we do together.
              </>
            }
          />

          {/* Interactive Braun Grip Telemetry Console */}
          <div className="ds-card border-[var(--surface-dark-ink)]/18 bg-[var(--surface-dark-ink)]/5 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--surface-dark-ink)]/15 pb-3">
              <div>
                <EditableText
                  as="p"
                  id="v1.autocross.dial.eyebrow"
                  label="Autocross Dial · Eyebrow"
                  route="/v1"
                  singleLine
                  className="font-technical text-[11px] uppercase tracking-widest text-[var(--surface-dark-muted)]"
                  defaultText="INTERACTIVE DIAGNOSTIC // TRACTION DIAL"
                />
                <label
                  htmlFor={sliderId}
                  className="text-sm font-semibold text-[var(--surface-dark-ink)]"
                >
                  <EditableText
                    id="v1.autocross.dial.label"
                    label="Autocross Dial · Question Label"
                    route="/v1"
                    singleLine
                    interactive
                    defaultText="Where are your tires right now?"
                  />
                </label>
              </div>
              <span
                className="font-technical text-xs uppercase tracking-widest px-2.5 py-1 border"
                style={{
                  borderColor: zoneAccent,
                  color: zoneAccent,
                }}
              >
                {clamped}% GRIP LOAD
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              {/* Precision Semicircular SVG Gauge */}
              <div className="sm:col-span-5 flex flex-col items-center">
                <svg
                  viewBox="0 0 180 108"
                  className="w-full max-w-[13rem]"
                  aria-hidden="true"
                >
                  <path
                    d="M 20 92 A 70 70 0 0 1 160 92"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeWidth="10"
                    strokeLinecap="butt"
                  />
                  <path
                    d="M 20 92 A 70 70 0 0 1 160 92"
                    fill="none"
                    stroke={zoneAccent}
                    strokeWidth="10"
                    strokeDasharray={`${arcFill} ${arcTotal}`}
                    strokeLinecap="butt"
                    style={{ transition: 'stroke-dasharray 180ms ease, stroke 180ms ease' }}
                  />
                  {/* Chirp zone calibration ticks */}
                  <g transform={`translate(90, 92) rotate(${needleAngle})`}>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-58"
                      stroke="var(--surface-dark-ink)"
                      strokeWidth="2.5"
                    />
                    <circle cx="0" cy="0" r="5" fill={zoneAccent} />
                  </g>
                  <text
                    x="20"
                    y="106"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    0%
                  </text>
                  <text
                    x="80"
                    y="14"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    CHIRP
                  </text>
                  <text
                    x="140"
                    y="106"
                    fill="currentColor"
                    fillOpacity="0.6"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    100%
                  </text>
                </svg>

                <input
                  id={sliderId}
                  type="range"
                  min={0}
                  max={100}
                  value={clamped}
                  onChange={(e) => setGripLevel(Number(e.target.value))}
                  aria-valuetext={`${clamped}% — ${currentZone.badge}`}
                  className="v1-range w-full mt-1"
                />

                <div className="flex flex-wrap justify-center gap-1.5 mt-3 w-full">
                  {AUTOCROSS_ZONES.map((zone) => {
                    const isCurrent = zone.id === currentZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setGripLevel(zone.detent)}
                        aria-pressed={isCurrent}
                        className={`v1-segment-btn ${isCurrent ? 'is-active' : ''}`}
                      >
                        {zone.detent}%
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Telemetry Readout */}
              <div className="sm:col-span-7 space-y-2.5" aria-live="polite">
                <EditableText
                  as="p"
                  id={`v1.autocross.zone.${currentZone.id}.badge`}
                  label={`Autocross Zone (${currentZone.id}) · Badge`}
                  route="/v1"
                  singleLine
                  className="font-technical text-xs uppercase tracking-widest"
                  style={{ color: zoneAccent }}
                  defaultText={currentZone.badge}
                />
                <EditableText
                  as="h3"
                  id={`v1.autocross.zone.${currentZone.id}.headline`}
                  label={`Autocross Zone (${currentZone.id}) · Headline`}
                  route="/v1"
                  className="text-lg font-bold text-[var(--surface-dark-ink)] leading-snug"
                  defaultText={currentZone.headline}
                />
                <p className="font-technical text-[11px] uppercase tracking-wider text-[var(--surface-dark-muted)] border-y border-[var(--surface-dark-ink)]/15 py-1.5">
                  <EditableText
                    id={`v1.autocross.zone.${currentZone.id}.tireState`}
                    label={`Autocross Zone (${currentZone.id}) · Tire State`}
                    route="/v1"
                    singleLine
                    defaultText={`TIRE TELEMETRY: ${currentZone.tireState}`}
                  />
                </p>
                <EditableText
                  as="p"
                  id={`v1.autocross.zone.${currentZone.id}.reflection`}
                  label={`Autocross Zone (${currentZone.id}) · Reflection`}
                  route="/v1"
                  className="text-sm text-[var(--surface-dark-muted)] leading-relaxed"
                  defaultText={currentZone.reflection}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Dual Photo Switcher (Car #99 vs. Moore AAF Course) */}
        <div
          style={{ '--scroll-stagger': 1 } as CSSProperties}
          className="lg:col-span-5 space-y-4 reveal-on-scroll v1-scroll-media"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <EditableText
              id="v1.autocross.media.eyebrow"
              label="Autocross Media · Label"
              route="/v1"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)]"
              defaultText="AUTOCROSS // AT THE LIMIT"
            />
            <div
              className="inline-flex border border-[var(--surface-dark-ink)]/25 p-0.5 bg-[var(--surface-dark-ink)]/5"
              role="group"
              aria-label="Switch autocross photo"
            >
              <button
                type="button"
                onClick={() => setPhotoView('car')}
                aria-pressed={photoView === 'car'}
                className={`v1-segment-btn ${photoView === 'car' ? 'is-active' : ''}`}
              >
                <EditableText
                  id="v1.autocross.media.tab-car"
                  label="Autocross Media · Car Button"
                  route="/v1"
                  singleLine
                  interactive
                  defaultText="CAR #99"
                />
              </button>
              <button
                type="button"
                onClick={() => setPhotoView('track')}
                aria-pressed={photoView === 'track'}
                className={`v1-segment-btn ${photoView === 'track' ? 'is-active' : ''}`}
              >
                <EditableText
                  id="v1.autocross.media.tab-track"
                  label="Autocross Media · Track Button"
                  route="/v1"
                  singleLine
                  interactive
                  defaultText="MOORE AAF LINE"
                />
              </button>
            </div>
          </div>

          <V1MediaFigure
            media={activePhoto}
            gallery={[V1_MEDIA.autocrossCar, V1_MEDIA.autocrossTrack]}
            tone="dark"
            aspectClassName="aspect-[4/3]"
            route="/v1"
          />
        </div>
      </div>

      {/* Bottom Interactive Boundary Telemetry (3 Expandable Questions) */}
      <div className="ds-card border-[var(--surface-dark-ink)]/15 bg-[var(--surface-dark-ink)]/5 p-6 sm:p-8 space-y-5 reveal-on-scroll">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--surface-dark-ink)]/15 pb-3">
          <EditableText
            as="p"
            id="v1.autocross.boundaries.eyebrow"
            label="Boundaries · Eyebrow"
            route="/v1"
            singleLine
            className="font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]"
            defaultText="BOUNDARY TELEMETRY // 3 QUESTIONS TO TEST RIGHT NOW"
          />
          <EditableText
            as="p"
            id="v1.autocross.boundaries.hint"
            label="Boundaries · Helper Hint"
            route="/v1"
            singleLine
            className="text-xs text-[var(--surface-dark-muted)]"
            defaultText="Select a question to see what changes when a boundary holds."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap">
          {BOUNDARY_QUESTIONS.map((item, idx) => {
            const isOpen = idx === activeBoundaryIdx;
            return (
              <div
                key={item.index}
                className={`border transition-colors ${
                  isOpen
                    ? 'border-[var(--accent-signal)] bg-[var(--surface-dark-ink)]/8'
                    : 'border-[var(--surface-dark-ink)]/15 bg-transparent'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveBoundaryIdx(idx)}
                  className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <span className="font-technical text-xs text-[var(--accent-signal)] block">
                      QUESTION {item.index}
                    </span>
                    <EditableText
                      id={`v1.autocross.boundary.${idx}.question`}
                      label={`Boundary Question ${item.index}`}
                      route="/v1"
                      interactive
                      className="text-sm sm:text-base font-semibold text-[var(--surface-dark-ink)] block leading-snug"
                      defaultText={item.question}
                    />
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 mt-1 text-[var(--accent-signal)] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[var(--surface-dark-ink)]/12 text-xs sm:text-sm text-[var(--surface-dark-muted)] leading-relaxed">
                    <EditableText
                      id={`v1.autocross.boundary.${idx}.reflection`}
                      label={`Boundary Reflection ${item.index}`}
                      route="/v1"
                      defaultText={item.reflection}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
