import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Radio, ShieldCheck } from 'lucide-react';
import { PRACTICE_CONFIG } from './data/siteContent';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useDesignSystem } from '../../design-system/useDesignSystem';
import { DesignSystemPanel } from '../../design-system/DesignSystemPanel';
import { BrandLogoMark } from '../../components/BrandLogoMark';
import { CopyEditorProvider } from '../../copy-editor/CopyEditorProvider';
import { useCopyEditor } from '../../copy-editor/context';
import { EditableText } from '../../copy-editor/EditableText';

export interface V5OutletContext {
  ambientMotion: boolean;
}

const NAV_ITEMS = [
  { id: 'practice', to: '/v5', label: 'Practice' },
  { id: 'about', to: '/v5/about', label: 'About' },
  { id: 'aviation', to: '/v5/aviation-professionals', label: 'Aviation' },
  { id: 'services', to: '/v5/services', label: 'Rates & OON' },
  { id: 'blog', to: '/v5/blog', label: 'Writing' },
  { id: 'contact', to: '/v5/contact', label: 'Contact' },
] as const;

function V5LayoutShell() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const copy = useCopyEditor();
  const ds = useDesignSystem('v5', rootRef, {
    getCopyEdits: copy.getCopyEditsBundle,
    onImportCopyEdits: copy.importCopyEdits,
  });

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
      data-copy-edit-mode={copy.isEditMode ? 'on' : undefined}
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
            <EditableText
              id="v5.layout.telemetry.status"
              label="Telemetry Bar · Status"
              route="global"
              singleLine
              defaultText={`STATUS: ${PRACTICE_CONFIG.availability.toUpperCase()}`}
            />
          </div>
          <div className="flex items-center gap-4">
            <EditableText
              id="v5.layout.telemetry.telehealth"
              label="Telemetry Bar · Format"
              route="global"
              singleLine
              defaultText="100% TELEHEALTH ONLY"
            />
            <span className="hidden sm:inline" aria-hidden="true">
              |
            </span>
            <EditableText
              id="v5.layout.telemetry.licensed"
              label="Telemetry Bar · States"
              route="global"
              singleLine
              className="hidden sm:inline"
              defaultText={`LICENSED IN ${PRACTICE_CONFIG.licenseStatesShort} · NH COMING SOON`}
            />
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
              <EditableText
                id="v5.layout.brand.name"
                label="Header · Brand Name"
                route="global"
                singleLine
                interactive
                className="font-editorial font-bold tracking-tight text-xl sm:text-2xl"
                defaultText="Jonathan Farr"
              />
              <EditableText
                id="v5.layout.brand.credentials"
                label="Header · Credentials Badge"
                route="global"
                singleLine
                interactive
                className="font-technical text-[11px] uppercase tracking-widest text-[var(--ink-muted)] border border-[var(--border-hairline)] px-2 py-0.5 rounded-md"
                defaultText="LMHC"
              />
            </span>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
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
                    <EditableText
                      id={`v5.nav.${item.id}`}
                      label={`Nav · ${item.label}`}
                      route="global"
                      singleLine
                      interactive
                      defaultText={item.label}
                    />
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
            <EditableText
              id="v5.layout.header.cta"
              label="Header · Primary CTA"
              route="global"
              singleLine
              interactive
              defaultText="Free 15-Min Consult"
            />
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
              <EditableText
                id="v5.footer.overline"
                label="Footer · Overline"
                route="global"
                singleLine
                defaultText="100% Telehealth Only · Boutique Private-Pay Practice"
              />
            </div>
            <EditableText
              as="p"
              id="v5.footer.headline"
              label="Footer · Headline"
              route="global"
              className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight max-w-md text-white"
              defaultText="Helping high-achievers stop cycles of people-pleasing and emerge into a life that truly belongs to them."
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v5-btn-light"
              >
                <EditableText
                  id="v5.footer.cta"
                  label="Footer · Consult CTA"
                  route="global"
                  singleLine
                  interactive
                  defaultText="Schedule Free 15-Minute Consultation"
                />
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs text-[var(--surface-dark-muted)] hover:text-white underline underline-offset-4 px-2 py-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <EditableText
                  id="v5.footer.all-variants"
                  label="Footer · All Designs Link"
                  route="global"
                  singleLine
                  interactive
                  defaultText="All Design Variations"
                />
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <EditableText
              as="h2"
              id="v5.footer.nav.heading"
              label="Footer · Navigation Heading"
              route="global"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3"
              defaultText="Navigation"
            />
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="text-[var(--surface-dark-muted)] hover:text-white transition-colors"
                  >
                    <EditableText
                      id={`v5.nav.${item.id}`}
                      label={`Nav · ${item.label}`}
                      route="global"
                      singleLine
                      interactive
                      defaultText={item.label}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <EditableText
              as="h2"
              id="v5.footer.credentials.heading"
              label="Footer · Credentials Heading"
              route="global"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3"
              defaultText="Practice & Credentials"
            />
            <EditableText
              as="p"
              id="v5.footer.clinician"
              label="Footer · Clinician Name"
              route="global"
              singleLine
              className="text-white font-medium"
              defaultText={PRACTICE_CONFIG.clinician}
            />
            <EditableText
              as="p"
              id="v5.footer.license"
              label="Footer · Licensure Line"
              route="global"
              className="text-[var(--surface-dark-muted)] text-xs leading-relaxed"
              defaultText={`Licensed in ${PRACTICE_CONFIG.licenseStates} (MA #${PRACTICE_CONFIG.licenseNumber}). ${PRACTICE_CONFIG.comingSoonState}.`}
            />
            <EditableText
              as="p"
              id="v5.footer.telehealth"
              label="Footer · Telehealth Line"
              route="global"
              singleLine
              className="text-[var(--surface-dark-muted)] text-xs"
              defaultText="100% Telehealth Only · No In-Person Office"
            />
            <p className="pt-2">
              <a
                href={PRACTICE_CONFIG.phoneHref}
                className="text-[var(--surface-dark-muted)] hover:text-white transition-colors block"
              >
                <EditableText
                  id="v5.footer.phone"
                  label="Footer · Phone"
                  route="global"
                  singleLine
                  interactive
                  defaultText={PRACTICE_CONFIG.phone}
                />
              </a>
              <a
                href={`mailto:${PRACTICE_CONFIG.email}`}
                className="text-[var(--surface-dark-muted)] hover:text-white transition-colors block break-words"
              >
                <EditableText
                  id="v5.footer.email"
                  label="Footer · Email"
                  route="global"
                  singleLine
                  interactive
                  defaultText={PRACTICE_CONFIG.email}
                />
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
                <EditableText
                  id="v5.footer.verify-license"
                  label="Footer · Verify License Link"
                  route="global"
                  singleLine
                  interactive
                  defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber}`}
                />
              </a>
            </p>
          </div>
        </div>

        <div className="ds-container mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--surface-dark-muted)] opacity-85 font-technical">
          <EditableText
            as="p"
            id="v5.footer.copyright"
            label="Footer · Copyright"
            route="global"
            singleLine
            defaultText={`© ${new Date().getFullYear()} Jonathan Farr, ${PRACTICE_CONFIG.credentials}. All rights reserved.`}
          />
          <EditableText
            as="p"
            id="v5.footer.hipaa"
            label="Footer · HIPAA Notice"
            route="global"
            defaultText="Standard email and SMS are not HIPAA-encrypted. Use the secure client portal for clinical details."
          />
          <EditableText
            as="p"
            id="v5.footer.human-voice"
            label="Footer · Human Voice Note"
            route="global"
            singleLine
            defaultText="All words written by a human."
          />
        </div>
      </footer>

      <DesignSystemPanel
        variantId="v5"
        settings={ds.settings}
        isCustomized={ds.isCustomized}
        statusMessage={ds.statusMessage}
        copyEditor={copy.panelAdapter}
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

export function V5Layout() {
  return (
    <CopyEditorProvider variantId="v5">
      <V5LayoutShell />
    </CopyEditorProvider>
  );
}
