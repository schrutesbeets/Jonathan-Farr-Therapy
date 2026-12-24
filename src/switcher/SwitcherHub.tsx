import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { hasCustomSettings } from '../design-system/storage';
import { SETTINGS_COUNT } from '../design-system/schema';

export function SwitcherHub() {
  const [v1Custom, setV1Custom] = useState(false);
  const [v2Custom, setV2Custom] = useState(false);
  const [v3Custom, setV3Custom] = useState(false);
  const [v4Custom, setV4Custom] = useState(false);
  const [v5Custom, setV5Custom] = useState(false);
  const [v6Custom, setV6Custom] = useState(false);

  useEffect(() => {
    setV1Custom(hasCustomSettings('v1'));
    setV2Custom(hasCustomSettings('v2'));
    setV3Custom(hasCustomSettings('v3'));
    setV4Custom(hasCustomSettings('v4'));
    setV5Custom(hasCustomSettings('v5'));
    setV6Custom(hasCustomSettings('v6'));
  }, []);

  return (
    <div className="switcher-shell">
      <header>
        <div className="switcher-container">
          <p className="switcher-overline">Preview Environment · Consolidated Variations</p>
          <h1>Design Variations</h1>
          <p className="switcher-subtitle">
            Select a design variation below to explore its layout and live-customize its{' '}
            {SETTINGS_COUNT} Squarespace-style design system tokens via the bottom-right settings
            button.
          </p>
        </div>
      </header>

      <main>
        <div className="switcher-container switcher-grid">
          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 06 · Voice &amp; 2027 Strategy</span>
                <span className={`switcher-chip ${v6Custom ? 'is-custom' : ''}`}>
                  {v6Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Minimal Grid with Tone of Voice Updates</h2>
              <p className="switcher-card-desc">
                Built on V5&rsquo;s Farr Minimal &amp; Navy layout with the full Tone of Voice
                guide (Clinical Fingerprint, plain-English ACT, premium-fee trust, AEO copy) and
                2027 architecture: 4 dedicated specialty/micro-niche routes, per-route head &amp;
                JSON-LD schema, and HIPAA-safe inquiry attribution.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v6">
                <span>Launch Variation 06</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v6 · Independent Design System</span>
            </div>
          </article>

          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 05 · Farr Minimal &amp; Navy</span>
                <span className={`switcher-chip ${v5Custom ? 'is-custom' : ''}`}>
                  {v5Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Minimal Grid + Devora Navy &amp; Fletcher Serif</h2>
              <p className="switcher-card-desc">
                Stakeholder-refined mashup of V1 &amp; V4 with Fletcher Atelier typography,
                V3 edge-to-edge media, Gray→Green→Yellow→Red Grip-O-Meter, multi-state
                telehealth-only copy, and Writing &amp; Contact routes.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v5">
                <span>Launch Variation 05</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v5 · Independent Design System</span>
            </div>
          </article>

          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 01 · Braun Minimal</span>
                <span className={`switcher-chip ${v1Custom ? 'is-custom' : ''}`}>
                  {v1Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Editorial &amp; Minimal Grid</h2>
              <p className="switcher-card-desc">
                High-restraint monochrome layout with structured cards, clear
                hierarchy, and a four-page core flow.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v1">
                <span>Launch Variation 01</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v1 · Independent Design System</span>
            </div>
          </article>

          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 02 · Meriden Bold</span>
                <span className={`switcher-chip ${v2Custom ? 'is-custom' : ''}`}>
                  {v2Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Bold &amp; Dynamic Editorial</h2>
              <p className="switcher-card-desc">
                Expressive full-bleed color blocking, geometric emblems,
                interactive showcase sections, and expanded long-form views.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v2">
                <span>Launch Variation 02</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v2 · Independent Design System</span>
            </div>
          </article>

          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 03 · Fletcher</span>
                <span className={`switcher-chip ${v3Custom ? 'is-custom' : ''}`}>
                  {v3Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Atmospheric Dark &amp; Celadon</h2>
              <p className="switcher-card-desc">
                High-contrast Unna serif display, deep pine-slate and celadon
                mist color blocking, edge-to-edge editorial photography, and
                pill-shaped burnished rust accents.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v3">
                <span>Launch Variation 03</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v3 · Independent Design System</span>
            </div>
          </article>

          <article className="switcher-card">
            <div>
              <div className="switcher-chip-row">
                <span className="switcher-chip">Variation 04 · Devora</span>
                <span className={`switcher-chip ${v4Custom ? 'is-custom' : ''}`}>
                  {v4Custom ? 'Customized' : 'Default Theme'}
                </span>
              </div>
              <h2>Warm Linen, Deep Navy &amp; Burnt Umber</h2>
              <p className="switcher-card-desc">
                Architectural Onest typography, crisp white and warm linen
                alternating bands, midnight navy interactive tabs, burnt umber
                accents, and an inset atmospheric footer banner.
              </p>
            </div>
            <div className="switcher-card-footer">
              <Link className="switcher-button" to="/v4">
                <span>Launch Variation 04</span>
                <span aria-hidden="true">→</span>
              </Link>
              <span className="switcher-path-meta">Route: /v4 · Independent Design System</span>
            </div>
          </article>
        </div>
      </main>

      <footer>
        <div className="switcher-container">
          Jonathan Farr Therapy · Consolidated Design System Hub · JSON Import &amp; Export Enabled
        </div>
      </footer>
    </div>
  );
}
