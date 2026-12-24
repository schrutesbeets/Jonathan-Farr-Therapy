import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { ChevronDown, Gauge } from 'lucide-react';
import {
  AUTOCROSS_ZONES,
  BOUNDARY_QUESTIONS,
  V6_MEDIA,
  type V6MediaItem,
} from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';
import { useCopyEditor } from '../../../copy-editor/context';

const GAUGE_SEGMENTS = [
  { id: 'under-driven', color: '#94a3b8', dashArray: '44.2 100', dashOffset: '0' },
  { id: 'chirp-zone', color: '#34d399', dashArray: '29.2 100', dashOffset: '-45' },
  { id: 'redlining', color: '#facc15', dashArray: '14.2 100', dashOffset: '-75' },
  { id: 'spinout', color: '#ef4444', dashArray: '10 100', dashOffset: '-90' },
] as const;

export function V6AutocrossConsole() {
  const sliderId = useId();
  const { getValue } = useCopyEditor();
  const gripCardRef = useRef<HTMLDivElement>(null);
  const [gripCardHeight, setGripCardHeight] = useState<number | null>(null);
  const [gripLevel, setGripLevel] = useState(68);
  const [photoView, setPhotoView] = useState<'car' | 'track'>('car');
  const [activeBoundaryIdx, setActiveBoundaryIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = gripCardRef.current;
    if (!el) return;

    const updateHeight = () => {
      setGripCardHeight(Math.round(el.getBoundingClientRect().height));
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentZone =
    AUTOCROSS_ZONES.find(
      (zone) => gripLevel >= zone.min && gripLevel <= zone.max,
    ) ?? AUTOCROSS_ZONES[1];

  const activePhoto: V6MediaItem =
    photoView === 'car' ? V6_MEDIA.autocrossCar : V6_MEDIA.autocrossTrack;

  const clamped = Math.max(0, Math.min(100, gripLevel));
  const needleAngle = -90 + (clamped / 100) * 180;
  const zoneAccent = currentZone.color;

  return (
    <div className="space-y-10">
      {/* Upper Split: Website Copy + Grip-O-Meter vs. Dual Autocross Photos */}
      <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
        <div
          style={{ '--scroll-stagger': 0 } as CSSProperties}
          className="lg:col-span-7 space-y-5 reveal-on-scroll"
        >
          <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-white/75">
            <Gauge className="w-4 h-4 text-[#34d399]" aria-hidden="true" />
            <EditableText
              id="v6.autocross.eyebrow"
              label="Autocross · Eyebrow"
              route="/v6"
              singleLine
              defaultText="02 // THE AUTOCROSS LINE: GRIP VS. SPINOUT"
            />
          </div>

          <EditableText
            as="h2"
            id="v6.autocross.heading"
            label="Autocross · Heading"
            route="/v6"
            className="heading-display font-bold text-white"
            defaultText="Pressure doesn’t just make diamonds. It cracks them, too."
          />

          <EditableText
            as="p"
            id="v6.autocross.lead"
            label="Autocross · Lead Question"
            route="/v6"
            className="text-xl sm:text-2xl font-editorial text-white/90 leading-snug"
            defaultText="What if you could live life at or near the limit—instead of constantly trying to push past it?"
          />

          <p className="text-[var(--surface-dark-muted)] leading-relaxed">
            <EditableText
              id="v6.autocross.p1.lead"
              label="Autocross · Paragraph 1 (Lead)"
              route="/v6"
              defaultText="The tires on a race car only have so much grip. Just before they lose that grip, they tell you—you’ll hear them start to "
            />
            <EditableText
              id="v6.autocross.p1.chirp"
              label="Autocross · Paragraph 1 (Accent)"
              route="/v6"
              singleLine
              className="font-bold text-white"
              defaultText="chirp"
            />
            <EditableText
              id="v6.autocross.p1.tail"
              label="Autocross · Paragraph 1 (Tail)"
              route="/v6"
              defaultText=". Chances are, that’s where you are right now, and it’s a frightening place. You’re afraid you’re going to lose grip completely and spin out."
            />
          </p>

          <p className="text-[var(--surface-dark-muted)] leading-relaxed">
            <EditableText
              id="v6.autocross.p2.lead"
              label="Autocross · Paragraph 2 (Lead)"
              route="/v6"
              className="font-bold text-white"
              defaultText="Wait — so are you saying I just have to accept my limitations? "
            />
            <EditableText
              id="v6.autocross.p2.accent"
              label="Autocross · Paragraph 2 (Accent)"
              route="/v6"
              singleLine
              className="font-bold text-[#34d399]"
              defaultText="Absolutely not."
            />
            <EditableText
              id="v6.autocross.p2.tail"
              label="Autocross · Paragraph 2 (Tail)"
              route="/v6"
              defaultText=" It’s that very chirping of the tires that tells a race car driver when they’re at the limit—and knowing that limit actually gets them around the track faster. Developing that awareness is what I do."
            />
          </p>

          {/* Interactive Grip-O-Meter (Gray -> Green -> Yellow -> Red) */}
          <div
            ref={gripCardRef}
            className="ds-card border-white/18 bg-white/5 p-6 sm:p-7 space-y-6"
            style={{ '--v6-gauge-accent': zoneAccent } as CSSProperties}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
              <div className="space-y-1">
                <EditableText
                  as="p"
                  id="v6.autocross.meter.eyebrow"
                  label="Grip-O-Meter · Eyebrow"
                  route="/v6"
                  singleLine
                  className="font-technical text-[11px] uppercase tracking-widest text-[var(--surface-dark-muted)]"
                  defaultText="THE GRIP-O-METER // TRACTION DIAL"
                />
                <label
                  htmlFor={sliderId}
                  className="text-sm font-semibold text-white"
                >
                  <EditableText
                    id="v6.autocross.meter.label"
                    label="Grip-O-Meter · Label"
                    route="/v6"
                    singleLine
                    interactive
                    defaultText="Where are your tires right now?"
                  />
                </label>
              </div>
              <span
                className="font-technical text-xs uppercase tracking-widest px-3 py-1 rounded-full border tabular-nums shrink-0 min-w-[9.5rem] text-center"
                style={{
                  borderColor: zoneAccent,
                  color: zoneAccent,
                }}
              >
                {clamped}% GRIP LOAD
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 items-center">
              {/* Semicircular SVG Gauge: Gray -> Green -> Yellow -> Red */}
              <div className="sm:col-span-5 flex flex-col items-center">
                <svg
                  viewBox="0 0 180 122"
                  className="w-full max-w-[13.5rem]"
                  aria-hidden="true"
                >
                  {GAUGE_SEGMENTS.map((seg) => {
                    const isActive = seg.id === currentZone.id;
                    return (
                      <path
                        key={seg.id}
                        d="M 20 98 A 70 70 0 0 1 160 98"
                        pathLength={100}
                        fill="none"
                        stroke={seg.color}
                        strokeOpacity={isActive ? 1 : 0.42}
                        strokeWidth={isActive ? 12 : 9}
                        strokeDasharray={seg.dashArray}
                        strokeDashoffset={seg.dashOffset}
                        strokeLinecap="butt"
                        style={{
                          transition: 'stroke-opacity 180ms ease, stroke-width 180ms ease',
                        }}
                      />
                    );
                  })}

                  <g transform={`translate(90, 98) rotate(${needleAngle})`}>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-58"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="0" cy="0" r="5.5" fill={zoneAccent} stroke="#ffffff" strokeWidth="1.5" />
                  </g>

                  <text
                    x="18"
                    y="116"
                    fill="#94a3b8"
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    0%
                  </text>
                  <text
                    x="104"
                    y="14"
                    fill="#34d399"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    CHIRP
                  </text>
                  <text
                    x="140"
                    y="116"
                    fill="#ef4444"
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
                  aria-valuetext={`${clamped}% — ${getValue(`v6.autocross.zone.${currentZone.id}.badge`, currentZone.badge)}`}
                  className="v6-range w-full mt-4"
                />

                <div className="flex flex-wrap justify-center gap-1.5 mt-5 w-full">
                  {AUTOCROSS_ZONES.map((zone) => {
                    const isCurrent = zone.id === currentZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setGripLevel(zone.detent)}
                        aria-pressed={isCurrent}
                        style={
                          isCurrent
                            ? {
                                backgroundColor: zone.color,
                                borderColor: zone.color,
                                color: '#0e1d2a',
                              }
                            : undefined
                        }
                        className="v6-segment-btn"
                      >
                        {zone.detent}%
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Telemetry Readout (invisible zone sizers read live getValue without rendering edit icons) */}
              <div className="sm:col-span-7 grid items-start">
                {AUTOCROSS_ZONES.map((zone) => (
                  <div
                    key={zone.id}
                    aria-hidden="true"
                    className="col-start-1 row-start-1 space-y-3.5 invisible pointer-events-none select-none"
                  >
                    <p className="font-technical text-xs uppercase tracking-widest font-semibold">
                      {getValue(`v6.autocross.zone.${zone.id}.badge`, zone.badge)}
                    </p>
                    <p className="text-xl font-bold leading-snug">
                      {getValue(`v6.autocross.zone.${zone.id}.headline`, zone.headline)}
                    </p>
                    <p className="font-technical text-[11px] uppercase tracking-wider border-y border-white/15 py-2">
                      TIRE TELEMETRY: {getValue(`v6.autocross.zone.${zone.id}.tireState`, zone.tireState)}
                    </p>
                    <p className="text-sm leading-relaxed">
                      {getValue(`v6.autocross.zone.${zone.id}.reflection`, zone.reflection)}
                    </p>
                  </div>
                ))}

                <div
                  className="col-start-1 row-start-1 space-y-3.5"
                  aria-live="polite"
                >
                  <EditableText
                    as="p"
                    id={`v6.autocross.zone.${currentZone.id}.badge`}
                    label={`Grip Zone (${currentZone.id}) · Badge`}
                    route="/v6"
                    singleLine
                    className="font-technical text-xs uppercase tracking-widest font-semibold"
                    style={{ color: zoneAccent }}
                    defaultText={currentZone.badge}
                  />
                  <EditableText
                    as="h3"
                    id={`v6.autocross.zone.${currentZone.id}.headline`}
                    label={`Grip Zone (${currentZone.id}) · Headline`}
                    route="/v6"
                    className="text-xl font-bold text-white leading-snug"
                    defaultText={currentZone.headline}
                  />
                  <p className="font-technical text-[11px] uppercase tracking-wider text-[var(--surface-dark-muted)] border-y border-white/15 py-2">
                    TIRE TELEMETRY:{' '}
                    <EditableText
                      id={`v6.autocross.zone.${currentZone.id}.tireState`}
                      label={`Grip Zone (${currentZone.id}) · Tire State`}
                      route="/v6"
                      singleLine
                      defaultText={currentZone.tireState}
                    />
                  </p>
                  <EditableText
                    as="p"
                    id={`v6.autocross.zone.${currentZone.id}.reflection`}
                    label={`Grip Zone (${currentZone.id}) · Reflection`}
                    route="/v6"
                    className="text-sm text-[var(--surface-dark-muted)] leading-relaxed"
                    defaultText={currentZone.reflection}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Dual Photo Switcher (Car #99 vs. Moore AAF Course) synced to Grip-O-Meter height */}
        <div
          style={
            {
              '--scroll-stagger': 1,
              ...(gripCardHeight !== null
                ? { '--v6-grip-card-height': `${gripCardHeight}px` }
                : {}),
            } as CSSProperties
          }
          className="lg:col-span-5 lg:sticky lg:top-24 reveal-on-scroll"
        >
          <div className="ds-card border-white/18 bg-white/5 p-6 sm:p-7 flex flex-col gap-5 lg:h-[var(--v6-grip-card-height,auto)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4 shrink-0">
              <div className="space-y-1">
                <EditableText
                  as="p"
                  id="v6.autocross.photo.eyebrow"
                  label="Autocross Photo · Eyebrow"
                  route="/v6"
                  singleLine
                  className="font-technical text-[11px] uppercase tracking-widest text-[var(--surface-dark-muted)]"
                  defaultText="AUTOCROSS // AT THE LIMIT"
                />
                {photoView === 'car' ? (
                  <EditableText
                    as="p"
                    id="v6.autocross.photo.title.car"
                    label="Autocross Photo · Car Title"
                    route="/v6"
                    singleLine
                    className="text-sm font-semibold text-white"
                    defaultText="Car #99 on Tarmac"
                  />
                ) : (
                  <EditableText
                    as="p"
                    id="v6.autocross.photo.title.track"
                    label="Autocross Photo · Track Title"
                    route="/v6"
                    singleLine
                    className="text-sm font-semibold text-white"
                    defaultText="Moore AAF Course Line"
                  />
                )}
              </div>
              <div
                className="inline-flex rounded-lg border border-white/20 p-1 bg-white/5 gap-1 shrink-0"
                role="group"
                aria-label="Switch autocross photo"
              >
                <button
                  type="button"
                  onClick={() => setPhotoView('car')}
                  aria-pressed={photoView === 'car'}
                  className={`v6-segment-btn ${photoView === 'car' ? 'is-active' : ''}`}
                >
                  <EditableText
                    id="v6.autocross.photo.btn.car"
                    label="Autocross Photo · Car Button"
                    route="/v6"
                    singleLine
                    interactive
                    defaultText="CAR #99"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoView('track')}
                  aria-pressed={photoView === 'track'}
                  className={`v6-segment-btn ${photoView === 'track' ? 'is-active' : ''}`}
                >
                  <EditableText
                    id="v6.autocross.photo.btn.track"
                    label="Autocross Photo · Track Button"
                    route="/v6"
                    singleLine
                    interactive
                    defaultText="MOORE AAF LINE"
                  />
                </button>
              </div>
            </div>

            <figure className="flex-1 min-h-0 flex flex-col gap-3">
              <div className="relative flex-1 min-h-0 overflow-hidden rounded-lg border border-white/12 bg-[#071622] aspect-[4/3] lg:aspect-auto">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  loading="lazy"
                  style={
                    activePhoto.objectPosition
                      ? { objectPosition: activePhoto.objectPosition }
                      : undefined
                  }
                  className="w-full h-full object-cover block"
                />
              </div>

              {(activePhoto.caption || activePhoto.credit) && (
                <figcaption className="shrink-0 text-xs flex flex-wrap items-center justify-between gap-2 text-[var(--surface-dark-muted)]">
                  {activePhoto.caption && (
                    <EditableText
                      id={`v6.autocross.photo.${photoView}.caption`}
                      label={`Autocross Photo (${photoView}) · Caption`}
                      route="/v6"
                      defaultText={activePhoto.caption}
                    />
                  )}
                  {activePhoto.credit && (
                    <EditableText
                      id={`v6.autocross.photo.${photoView}.credit`}
                      label={`Autocross Photo (${photoView}) · Credit`}
                      route="/v6"
                      singleLine
                      className="font-technical text-[11px] opacity-80"
                      defaultText={activePhoto.credit}
                    />
                  )}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Boundary Telemetry (3 Test Questions Preserved) */}
      <div className="ds-card border-white/15 bg-white/5 p-6 sm:p-8 space-y-5 reveal-on-scroll">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/15 pb-3">
          <EditableText
            as="p"
            id="v6.autocross.boundary.eyebrow"
            label="Boundary Telemetry · Eyebrow"
            route="/v6"
            singleLine
            className="font-technical text-xs uppercase tracking-widest text-[#34d399] font-semibold"
            defaultText="BOUNDARY TELEMETRY // 3 QUESTIONS TO TEST RIGHT NOW"
          />
          <EditableText
            as="p"
            id="v6.autocross.boundary.subcopy"
            label="Boundary Telemetry · Hint"
            route="/v6"
            singleLine
            className="text-xs text-[var(--surface-dark-muted)]"
            defaultText="Select a question to see what changes when a boundary holds."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 ds-grid-gap items-start">
          {BOUNDARY_QUESTIONS.map((item, idx) => {
            const isOpen = idx === activeBoundaryIdx;
            return (
              <div
                key={item.index}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'border-white/55 bg-white/10'
                    : 'border-white/15 bg-transparent'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveBoundaryIdx((prev) => (prev === idx ? null : idx))}
                  className="w-full p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <span className="font-technical text-xs text-[#34d399] block font-semibold">
                      QUESTION {item.index}
                    </span>
                    <EditableText
                      id={`v6.autocross.boundary.${item.index}.question`}
                      label={`Boundary Question ${item.index}`}
                      route="/v6"
                      interactive
                      className="text-sm sm:text-base font-semibold text-white block leading-snug"
                      defaultText={item.question}
                    />
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 mt-1 text-white/80 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-white/12 text-xs sm:text-sm text-[var(--surface-dark-muted)] leading-relaxed">
                    <EditableText
                      as="p"
                      id={`v6.autocross.boundary.${item.index}.reflection`}
                      label={`Boundary Question ${item.index} · Reflection`}
                      route="/v6"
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
