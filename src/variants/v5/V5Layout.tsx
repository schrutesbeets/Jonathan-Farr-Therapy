import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Radio, ShieldCheck } from 'lucide-react';
import { PRACTICE_CONFIG } from './data/siteContent';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useDesignSystem } from '../../design-system/useDesignSystem';
import { DesignSystemPanel } from '../../design-system/DesignSystemPanel';
import { BrandLogoMark } from '../../components/BrandLogoMark';

export interface V5OutletContext {
  ambientMotion: boolean;
}

const NAV_ITEMS = [
  { to: '/v5', label: 'Practice' },
  { to: '/v5/about', label: 'About' },
  { to: '/v5/aviation-professionals', label: 'Aviation' },
  { to: '/v5/services', label: 'Rates & OON' },
  { to: '/v5/blog', label: 'Writing' },
  { to: '/v5/contact', label: 'Contact' },
];

export function V5Layout() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const ds = useDesignSystem('v5', rootRef);

  useScrollReveal(
    location.pathname,
    ds.settings.animations.style,
    ds.replayNonce,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const outletContext: V5OutletContext = {
    ambientMotion: ds.settings.animations.ambientMotion,
  };

  return (
    <div
      ref={rootRef}
      data-variant="v5"
      className="min-h-screen flex flex-col bg-[var(--surface-bg)] text-[var(--ink-primary)]"
    >
      {/* Top Technical Telemetry Bar */}
      <div
        className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] py-2 text-xs font-technical text-[var(--ink-secondary)]"
        style={{ paddingInline: 'clamp(1rem, 4vw, var(--ds-site-margin, 2rem))' }}
      >
        <div className="ds-container flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[var(--accent-signal)]"
              aria-hidden="true"
            />
            <span>STATUS: {PRACTICE_CONFIG.availability.toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>100% TELEHEALTH ONLY</span>
            <span className="hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline">
              LICENSED IN {PRACTICE_CONFIG.licenseStatesShort} · NH COMING SOON
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header
        className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--surface-bg)]/95 backdrop-blur-sm py-3.5"
        style={{ paddingInline: 'clamp(1rem, 4vw, var(--ds-site-margin, 2rem))' }}
      >
        <div className="ds-container flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/v5"
            className="group inline-flex items-center gap-3 text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-signal)] focus-visible:ring-offset-2 rounded-md"
          >
            <BrandLogoMark className="w-8 h-8 transition-opacity group-hover:opacity-80" />
            <span className="inline-flex items-baseline gap-2.5">
              <span className="font-editorial font-bold tracking-tight text-xl sm:text-2xl">
                Jonathan Farr
              </span>
              <span className="font-technical text-[11px] uppercase tracking-widest text-[var(--ink-muted)] border border-[var(--border-hairline)] px-2 py-0.5 rounded-md">
                LMHC
              </span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/v5'}
                    className={({ isActive }) =>
                      `transition-colors py-1 border-b-2 ${
                        isActive
                          ? 'border-[var(--accent-signal)] text-[var(--ink-primary)] font-semibold'
                          : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={PRACTICE_CONFIG.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="v5-btn-header"
          >
            <span>Free 15-Min Consult</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="v5-scroll-progress" aria-hidden="true" />
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet context={outletContext} />
      </main>

      {/* Midnight Navy Footer */}
      <footer
        className="border-t border-[var(--border-hairline)] bg-[var(--surface-dark)] text-[var(--surface-dark-ink)] py-14"
        style={{ paddingInline: 'clamp(1rem, 4vw, var(--ds-site-margin, 2rem))' }}
      >
        <div className="ds-container grid grid-cols-1 md:grid-cols-12 ds-grid-gap">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)]">
              <Radio
                className="w-4 h-4 text-[#34d399]"
                aria-hidden="true"
              />
              <span>100% Telehealth Only · Boutique Private-Pay Practice</span>
            </div>
            <p className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight max-w-md text-white">
              Helping high-achievers stop cycles of people-pleasing and emerge
              into a life that truly belongs to them.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v5-btn-light"
              >
                <span>Schedule Free 15-Minute Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs text-[var(--surface-dark-muted)] hover:text-white underline underline-offset-4 px-2 py-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All Design Variations</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <h2 className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3">
              Navigation
            </h2>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--surface-dark-muted)] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <h2 className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3">
              Practice &amp; Credentials
            </h2>
            <p className="text-white font-medium">{PRACTICE_CONFIG.clinician}</p>
            <p className="text-[var(--surface-dark-muted)] text-xs leading-relaxed">
              Licensed in {PRACTICE_CONFIG.licenseStates} (MA #{PRACTICE_CONFIG.licenseNumber}).{' '}
              {PRACTICE_CONFIG.comingSoonState}.
            </p>
            <p className="text-[var(--surface-dark-muted)] text-xs">
              100% Telehealth Only · No In-Person Office
            </p>
            <p className="pt-2">
              <a
                href={PRACTICE_CONFIG.phoneHref}
                className="text-[var(--surface-dark-muted)] hover:text-white transition-colors block"
              >
                {PRACTICE_CONFIG.phone}
              </a>
              <a
                href={`mailto:${PRACTICE_CONFIG.email}`}
                className="text-[var(--surface-dark-muted)] hover:text-white transition-colors block break-words"
              >
                {PRACTICE_CONFIG.email}
              </a>
            </p>
            <p className="pt-2">
              <a
                href={PRACTICE_CONFIG.licenseVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-technical text-[var(--surface-dark-muted)] hover:text-white underline underline-offset-4"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verify MA License #{PRACTICE_CONFIG.licenseNumber}</span>
              </a>
            </p>
          </div>
        </div>

        <div className="ds-container mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--surface-dark-muted)] opacity-85 font-technical">
          <p>© {new Date().getFullYear()} Jonathan Farr, {PRACTICE_CONFIG.credentials}. All rights reserved.</p>
          <p>
            Standard email and SMS are not HIPAA-encrypted. Use the secure
            client portal for clinical details.
          </p>
          <p>All words written by a human.</p>
        </div>
      </footer>

      <DesignSystemPanel
        variantId="v5"
        settings={ds.settings}
        isCustomized={ds.isCustomized}
        statusMessage={ds.statusMessage}
        onUpdateSection={ds.updateSection}
        onApplyFontPack={ds.applyFontPack}
        onApplyColorPalette={ds.applyColorPalette}
        onApplyFormPack={ds.applyFormPack}
        onReset={ds.resetToDefaults}
        onExport={ds.exportToFile}
        onImport={ds.importFromFile}
        onCopyCss={ds.copyCss}
        onReplayAnimations={ds.triggerReplayAnimations}
        onClearStatus={ds.clearStatus}
      />
    </div>
  );
}
