import { useId, useState } from 'react';
import { ArrowDown, Calculator } from 'lucide-react';
import { PRACTICE_CONFIG } from '../data/siteContent';
import { EditableText } from '../../../copy-editor/EditableText';

const REIMBURSEMENT_PRESETS = [0, 50, 60, 70, 80] as const;

export function V1ReimbursementCalculator() {
  const sliderId = useId();
  const [reimbursementPct, setReimbursementPct] = useState(60);
  const [filingMethod, setFilingMethod] = useState<'self' | 'mentaya'>('self');
  const [cadence, setCadence] = useState<2 | 4>(4);

  const fee = PRACTICE_CONFIG.sessionFee;
  const grossReimbursement = (fee * reimbursementPct) / 100;
  const mentayaFee = filingMethod === 'mentaya' ? fee * 0.05 : 0;
  const netPerSession = Math.max(0, fee - grossReimbursement + mentayaFee);
  const netMonthly = netPerSession * cadence;
  const annualReimbursed = Math.max(0, grossReimbursement - mentayaFee) * cadence * 12;

  return (
    <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-6 reveal-on-scroll">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--accent-signal)]">
            <Calculator className="w-4 h-4" aria-hidden="true" />
            <EditableText
              id="v1.services.calc.eyebrow"
              label="OON Calculator · Eyebrow"
              route="/v1/services"
              singleLine
              defaultText={`OON REIMBURSEMENT ESTIMATOR // $${fee} BASE RATE`}
            />
          </div>
          <EditableText
            as="h2"
            id="v1.services.calc.heading"
            label="OON Calculator · Heading"
            route="/v1/services"
            className="text-xl sm:text-2xl font-bold"
            defaultText="Model your actual net cost after out-of-network benefits."
          />
        </div>

        <a
          href="#v1-mentaya-checker"
          className="inline-flex items-center gap-1.5 font-technical text-xs uppercase tracking-wider text-[var(--accent-signal)] hover:underline"
        >
          <EditableText
            id="v1.services.calc.jump"
            label="OON Calculator · Jump Link"
            route="/v1/services"
            singleLine
            interactive
            defaultText="Check Exact Plan Below"
          />
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={sliderId}
                className="font-technical text-xs uppercase tracking-wider text-[var(--ink-secondary)]"
              >
                <EditableText
                  id="v1.services.calc.coverage-label"
                  label="OON Calculator · Coverage Label"
                  route="/v1/services"
                  singleLine
                  interactive
                  defaultText="Estimated Plan OON Coverage"
                />
              </label>
              <span className="font-technical text-sm font-bold text-[var(--accent-signal)]">
                {reimbursementPct}% REIMBURSED
              </span>
            </div>

            <input
              id={sliderId}
              type="range"
              min={0}
              max={80}
              step={5}
              value={reimbursementPct}
              onChange={(e) => setReimbursementPct(Number(e.target.value))}
              aria-valuetext={`${reimbursementPct}% out-of-network reimbursement`}
              className="v1-range w-full"
            />

            <div className="flex flex-wrap gap-1.5">
              {REIMBURSEMENT_PRESETS.map((preset) => {
                const active = preset === reimbursementPct;
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setReimbursementPct(preset)}
                    className={`v1-filter-pill ${active ? 'is-active' : ''}`}
                  >
                    {preset}%
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <EditableText
                as="p"
                id="v1.services.calc.filing-label"
                label="OON Calculator · Filing Method Label"
                route="/v1/services"
                singleLine
                className="font-technical text-xs uppercase tracking-wider text-[var(--ink-secondary)]"
                defaultText="Claim Filing Method"
              />
              <div
                className="grid grid-cols-2 border border-[var(--border-hairline)] bg-[var(--surface-bg)] p-0.5"
                role="group"
                aria-label="Claim filing method"
              >
                <button
                  type="button"
                  aria-pressed={filingMethod === 'self'}
                  onClick={() => setFilingMethod('self')}
                  className={`v1-filter-pill text-center ${
                    filingMethod === 'self' ? 'is-active' : ''
                  }`}
                >
                  <EditableText
                    id="v1.services.calc.filing-self"
                    label="OON Calculator · Self-File Button"
                    route="/v1/services"
                    singleLine
                    interactive
                    defaultText="Self-File (0%)"
                  />
                </button>
                <button
                  type="button"
                  aria-pressed={filingMethod === 'mentaya'}
                  onClick={() => setFilingMethod('mentaya')}
                  className={`v1-filter-pill text-center ${
                    filingMethod === 'mentaya' ? 'is-active' : ''
                  }`}
                >
                  <EditableText
                    id="v1.services.calc.filing-mentaya"
                    label="OON Calculator · Mentaya Button"
                    route="/v1/services"
                    singleLine
                    interactive
                    defaultText="Mentaya (5%)"
                  />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <EditableText
                as="p"
                id="v1.services.calc.cadence-label"
                label="OON Calculator · Cadence Label"
                route="/v1/services"
                singleLine
                className="font-technical text-xs uppercase tracking-wider text-[var(--ink-secondary)]"
                defaultText="Session Cadence"
              />
              <div
                className="grid grid-cols-2 border border-[var(--border-hairline)] bg-[var(--surface-bg)] p-0.5"
                role="group"
                aria-label="Session cadence"
              >
                <button
                  type="button"
                  aria-pressed={cadence === 2}
                  onClick={() => setCadence(2)}
                  className={`v1-filter-pill text-center ${
                    cadence === 2 ? 'is-active' : ''
                  }`}
                >
                  <EditableText
                    id="v1.services.calc.cadence-biweekly"
                    label="OON Calculator · Biweekly Button"
                    route="/v1/services"
                    singleLine
                    interactive
                    defaultText="Biweekly (2/mo)"
                  />
                </button>
                <button
                  type="button"
                  aria-pressed={cadence === 4}
                  onClick={() => setCadence(4)}
                  className={`v1-filter-pill text-center ${
                    cadence === 4 ? 'is-active' : ''
                  }`}
                >
                  <EditableText
                    id="v1.services.calc.cadence-weekly"
                    label="OON Calculator · Weekly Button"
                    route="/v1/services"
                    singleLine
                    interactive
                    defaultText="Weekly (4/mo)"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Telemetry Readout */}
        <div
          aria-live="polite"
          className="lg:col-span-6 ds-card border-[var(--surface-dark)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[var(--surface-dark-ink)]/15 pb-3 font-technical text-xs uppercase tracking-widest">
            <EditableText
              id="v1.services.calc.readout-title"
              label="OON Calculator · Readout Title"
              route="/v1/services"
              singleLine
              className="text-[var(--surface-dark-muted)]"
              defaultText="ESTIMATED OUT-OF-POCKET"
            />
            <span className="text-[var(--accent-signal)]">
              {filingMethod === 'mentaya' ? 'AUTO-FILED' : 'SUPERBILL SELF-FILE'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <EditableText
                as="p"
                id="v1.services.calc.metric-session"
                label="OON Calculator · Net Session Label"
                route="/v1/services"
                singleLine
                className="font-technical text-[11px] uppercase text-[var(--surface-dark-muted)]"
                defaultText="Net / Session"
              />
              <p className="text-2xl sm:text-3xl font-bold text-[var(--accent-signal)] mt-1">
                ${Math.round(netPerSession)}
              </p>
            </div>
            <div>
              <EditableText
                as="p"
                id="v1.services.calc.metric-month"
                label="OON Calculator · Net Month Label"
                route="/v1/services"
                singleLine
                className="font-technical text-[11px] uppercase text-[var(--surface-dark-muted)]"
                defaultText="Net / Month"
              />
              <p className="text-2xl sm:text-3xl font-bold mt-1">
                ${Math.round(netMonthly)}
              </p>
            </div>
            <div>
              <EditableText
                as="p"
                id="v1.services.calc.metric-annual"
                label="OON Calculator · Annual Back Label"
                route="/v1/services"
                singleLine
                className="font-technical text-[11px] uppercase text-[var(--surface-dark-muted)]"
                defaultText="Est. Annual Back"
              />
              <p className="text-2xl sm:text-3xl font-bold mt-1">
                ${Math.round(annualReimbursed).toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--surface-dark-muted)] leading-relaxed border-t border-[var(--surface-dark-ink)]/15 pt-3">
            Based on a ${fee} session rate at {reimbursementPct}% reimbursement
            {filingMethod === 'mentaya'
              ? ` minus Mentaya’s $${mentayaFee.toFixed(0)} (5%) automated filing fee`
              : ' with free monthly superbills'}
            .{' '}
            <EditableText
              id="v1.services.calc.disclaimer"
              label="OON Calculator · Disclaimer"
              route="/v1/services"
              defaultText="Actual reimbursement depends on meeting your plan’s OON deductible."
            />
          </p>
        </div>
      </div>
    </div>
  );
}
