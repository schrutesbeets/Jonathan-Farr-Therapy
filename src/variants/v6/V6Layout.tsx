import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { PRACTICE_CONFIG, SPECIALTY_NAV_ITEMS } from './data/siteContent';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useDesignSystem } from '../../design-system/useDesignSystem';
import { DesignSystemPanel } from '../../design-system/DesignSystemPanel';
import { BrandLogoMark } from '../../components/BrandLogoMark';
import { CopyEditorProvider } from '../../copy-editor/CopyEditorProvider';
import { useCopyEditor } from '../../copy-editor/context';
import { EditableText } from '../../copy-editor/EditableText';

export interface V6OutletContext {
  ambientMotion: boolean;
}

const CORE_NAV_ITEMS = [
  { id: 'practice', to: '/v6', label: 'Practice' },
  { id: 'about', to: '/v6/about', label: 'About' },
  { id: 'services', to: '/v6/services', label: 'Rates & OON' },
  { id: 'blog', to: '/v6/blog', label: 'Writing' },
  { id: 'contact', to: '/v6/contact', label: 'Contact' },
] as const;

const SPECIALTY_ROUTES = new Set(SPECIALTY_NAV_ITEMS.map((item) => item.to));

function positionFallbackPopover(trigger: HTMLElement, menu: HTMLElement) {
  const triggerRect = trigger.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  let top = triggerRect.bottom + 8;
  if (top + menuRect.height > window.innerHeight - 16) {
    top = Math.max(16, triggerRect.top - menuRect.height - 8);
  }
  const maxLeft = Math.max(16, window.innerWidth - menuRect.width - 16);
  const left = Math.min(Math.max(16, triggerRect.left), maxLeft);
  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
}

function V6LayoutShell() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const dropdownLiRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const hoverPreviewRef = useRef(false);
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);

  const copy = useCopyEditor();
  const ds = useDesignSystem('v6', rootRef, {
    getCopyEdits: copy.getCopyEditsBundle,
    onImportCopyEdits: copy.importCopyEdits,
  });

  useScrollReveal(
    location.pathname,
    ds.settings.animations.style,
    ds.replayNonce,
  );

  // Conditionally load popover polyfill only when native support is missing
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      !Object.hasOwn(HTMLElement.prototype, 'popover')
    ) {
      void import('@oddbird/popover-polyfill');
    }
  }, []);

  // Ensure popover attribute uses setAttribute (safe with polyfill) and sync aria-expanded via toggle
  useEffect(() => {
    const menu = menuRef.current;
    const trigger = triggerRef.current;
    if (!menu || !trigger) return;

    menu.setAttribute('popover', 'auto');

    const handleToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: string };
      const isOpen = toggleEvent.newState === 'open';
      setSpecialtiesOpen(isOpen);
      if (!isOpen) {
        hoverPreviewRef.current = false;
      } else if (
        typeof CSS === 'undefined' ||
        !CSS.supports('position-area', 'block-end')
      ) {
        positionFallbackPopover(trigger, menu);
      }
    };

    menu.addEventListener('toggle', handleToggle);
    return () => {
      menu.removeEventListener('toggle', handleToggle);
    };
  }, []);

  // Close popover & scroll to top on route navigation
  useEffect(() => {
    const menu = menuRef.current;
    if (menu) {
      try {
        if (menu.matches(':popover-open')) {
          (menu as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
        }
      } catch {
        // Ignore if popover API is still initializing
      }
    }
    setSpecialtiesOpen(false);
    hoverPreviewRef.current = false;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handlePointerEnter = (event: React.PointerEvent<HTMLLIElement>) => {
    if (
      event.pointerType === 'touch' ||
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    const menu = menuRef.current;
    const trigger = triggerRef.current;
    if (!menu || !trigger) return;
    try {
      if (!menu.matches(':popover-open')) {
        (
          menu as HTMLElement & {
            showPopover?: (opts?: { source?: HTMLElement }) => void;
          }
        ).showPopover?.({ source: trigger });
        hoverPreviewRef.current = true;
      }
    } catch {
      // Fallback gracefully when polyfill is not ready
    }
  };

  const handlePointerLeave = () => {
    if (!hoverPreviewRef.current) return;
    const menu = menuRef.current;
    if (!menu) return;
    try {
      if (menu.matches(':popover-open')) {
        (menu as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
      }
    } catch {
      // Ignore
    }
    hoverPreviewRef.current = false;
  };

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (hoverPreviewRef.current) {
      // Pin open instead of toggling closed when clicking a hover-previewed menu
      event.preventDefault();
      hoverPreviewRef.current = false;
    }
  };

  const handleDropdownFocusOut = (event: React.FocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (next && dropdownLiRef.current && !dropdownLiRef.current.contains(next)) {
      const menu = menuRef.current;
      try {
        if (menu?.matches(':popover-open')) {
          (menu as HTMLElement & { hidePopover?: () => void }).hidePopover?.();
        }
      } catch {
        // Ignore
      }
      hoverPreviewRef.current = false;
    }
  };

  const isSpecialtyActive = SPECIALTY_ROUTES.has(location.pathname);

  const outletContext: V6OutletContext = {
    ambientMotion: ds.settings.animations.ambientMotion,
  };

  return (
    <div
      ref={rootRef}
      data-variant="v6"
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
              id="v6.layout.telemetry.status"
              label="Telemetry Bar · Status"
              route="global"
              singleLine
              defaultText={`STATUS: ${PRACTICE_CONFIG.availability.toUpperCase()}`}
            />
          </div>
          <div className="flex items-center gap-4">
            <EditableText
              id="v6.layout.telemetry.telehealth"
              label="Telemetry Bar · Format"
              route="global"
              singleLine
              defaultText="100% TELEHEALTH ONLY"
            />
            <span className="hidden sm:inline" aria-hidden="true">
              |
            </span>
            <EditableText
              id="v6.layout.telemetry.licensed"
              label="Telemetry Bar · States"
              route="global"
              singleLine
              className="hidden sm:inline"
              defaultText={`MA LMHC #${PRACTICE_CONFIG.licenseNumber} · CO & FL · NH COMING SOON`}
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
            to="/v6"
            className="group inline-flex items-center gap-3 text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-signal)] focus-visible:ring-offset-2 rounded-md"
          >
            <BrandLogoMark className="w-8 h-8 transition-opacity group-hover:opacity-80" />
            <span className="inline-flex items-baseline gap-2.5">
              <EditableText
                id="v6.layout.brand.name"
                label="Header · Brand Name"
                route="global"
                singleLine
                interactive
                className="font-editorial font-bold tracking-tight text-xl sm:text-2xl"
                defaultText="Jonathan Farr"
              />
              <EditableText
                id="v6.layout.brand.credentials"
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
              {CORE_NAV_ITEMS.slice(0, 2).map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/v6'}
                    className={({ isActive }) =>
                      `transition-colors py-1 border-b-2 ${
                        isActive
                          ? 'border-[var(--accent-signal)] text-[var(--ink-primary)] font-semibold'
                          : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`
                    }
                  >
                    <EditableText
                      id={`v6.nav.${item.id}`}
                      label={`Nav · ${item.label}`}
                      route="global"
                      singleLine
                      interactive
                      defaultText={item.label}
                    />
                  </NavLink>
                </li>
              ))}

              {/* Accessible Native Popover Specialties Dropdown */}
              <li
                ref={dropdownLiRef}
                className="v6-nav-dropdown"
                onPointerEnter={handlePointerEnter}
                onPointerLeave={handlePointerLeave}
                onBlur={handleDropdownFocusOut}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={specialtiesOpen}
                  aria-controls="v6-specialties-menu"
                  onClick={handleTriggerClick}
                  {...({
                    popovertarget: 'v6-specialties-menu',
                  } as Record<string, string>)}
                  className={`v6-nav-dropdown-trigger ${isSpecialtyActive ? 'is-active' : ''}`}
                >
                  <EditableText
                    id="v6.nav.specialties"
                    label="Nav · Specialties Dropdown"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Specialties"
                  />
                  <ChevronDown
                    className="v6-nav-chevron w-3.5 h-3.5"
                    aria-hidden="true"
                  />
                </button>
                <ul
                  ref={menuRef}
                  id="v6-specialties-menu"
                  className="v6-nav-dropdown-list"
                  aria-label="Specialty therapy pages"
                >
                  {SPECIALTY_NAV_ITEMS.map((spec) => {
                    const active = location.pathname === spec.to;
                    return (
                      <li key={spec.id}>
                        <Link
                          to={spec.to}
                          aria-current={active ? 'page' : undefined}
                          className="v6-nav-dropdown-link"
                        >
                          <span className="v6-nav-dropdown-title flex items-center justify-between gap-3 text-sm font-semibold text-[var(--ink-primary)]">
                            <span>{spec.label}</span>
                            {active && (
                              <span
                                className="inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-[var(--accent-signal)]"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="block text-xs text-[var(--ink-secondary)] mt-0.5">
                            {spec.subtitle}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>

              {CORE_NAV_ITEMS.slice(2).map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `transition-colors py-1 border-b-2 ${
                        isActive
                          ? 'border-[var(--accent-signal)] text-[var(--ink-primary)] font-semibold'
                          : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`
                    }
                  >
                    <EditableText
                      id={`v6.nav.${item.id}`}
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
            className="v6-btn-header"
          >
            <EditableText
              id="v6.layout.header.cta"
              label="Header · Primary CTA"
              route="global"
              singleLine
              interactive
              defaultText="Free 15-Min Consult"
            />
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="v6-scroll-progress" aria-hidden="true" />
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
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)]">
              <Radio
                className="w-4 h-4 text-[#34d399]"
                aria-hidden="true"
              />
              <EditableText
                id="v6.footer.overline"
                label="Footer · Overline"
                route="global"
                singleLine
                defaultText="100% Telehealth Only · Private-Pay Practice"
              />
            </div>
            <EditableText
              as="p"
              id="v6.footer.headline"
              label="Footer · Headline"
              route="global"
              className="text-2xl sm:text-3xl font-editorial font-bold tracking-tight max-w-md text-white"
              defaultText="Your inner voice sucks. Let’s build a life that actually belongs to you."
            />
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PRACTICE_CONFIG.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v6-btn-light"
              >
                <EditableText
                  id="v6.footer.cta"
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
                  id="v6.footer.all-variants"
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
              id="v6.footer.specialties.heading"
              label="Footer · Specialties Heading"
              route="global"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3"
              defaultText="Specialties"
            />
            <ul className="space-y-2">
              {SPECIALTY_NAV_ITEMS.map((spec) => (
                <li key={spec.id}>
                  <Link
                    to={spec.to}
                    className="text-[var(--surface-dark-muted)] hover:text-white transition-colors"
                  >
                    {spec.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <EditableText
              as="h2"
              id="v6.footer.nav.heading"
              label="Footer · Navigation Heading"
              route="global"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3"
              defaultText="Practice"
            />
            <ul className="space-y-2">
              {CORE_NAV_ITEMS.map((item) => (
                <li key={item.id}>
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
            <EditableText
              as="h2"
              id="v6.footer.credentials.heading"
              label="Footer · Credentials Heading"
              route="global"
              singleLine
              className="font-technical text-xs uppercase tracking-widest text-[var(--surface-dark-muted)] mb-3"
              defaultText="Credentials"
            />
            <EditableText
              as="p"
              id="v6.footer.clinician"
              label="Footer · Clinician Name"
              route="global"
              singleLine
              className="text-white font-medium"
              defaultText={PRACTICE_CONFIG.clinician}
            />
            <EditableText
              as="p"
              id="v6.footer.license"
              label="Footer · Licensure Line"
              route="global"
              className="text-[var(--surface-dark-muted)] text-xs leading-relaxed"
              defaultText={`Licensed in ${PRACTICE_CONFIG.licenseStates} (MA #${PRACTICE_CONFIG.licenseNumber}). ${PRACTICE_CONFIG.comingSoonState}.`}
            />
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
          <EditableText
            as="p"
            id="v6.footer.copyright"
            label="Footer · Copyright"
            route="global"
            singleLine
            defaultText={`© ${new Date().getFullYear()} Jonathan Farr, ${PRACTICE_CONFIG.credentials}. All rights reserved.`}
          />
          <EditableText
            as="p"
            id="v6.footer.hipaa"
            label="Footer · HIPAA Notice"
            route="global"
            defaultText="Standard texting and email aren’t HIPAA-secure—leave out sensitive clinical details."
          />
          <EditableText
            as="p"
            id="v6.footer.human-voice"
            label="Footer · Human Voice Note"
            route="global"
            singleLine
            defaultText="This is my real voice—zero AI in session."
          />
        </div>
      </footer>

      <DesignSystemPanel
        variantId="v6"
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

export function V6Layout() {
  return (
    <CopyEditorProvider variantId="v6">
      <V6LayoutShell />
    </CopyEditorProvider>
  );
}
