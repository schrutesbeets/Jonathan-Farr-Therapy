import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { PRACTICE_CONFIG } from './data/siteContent';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { BrandLogoMark } from '../../components/BrandLogoMark';
import { useDesignSystem } from '../../design-system/useDesignSystem';
import { DesignSystemPanel } from '../../design-system/DesignSystemPanel';
import { CopyEditorProvider } from '../../copy-editor/CopyEditorProvider';
import { useCopyEditor } from '../../copy-editor/context';
import { EditableText } from '../../copy-editor/EditableText';

const HEADER_NAV = [
  { id: 'about', to: '/v2/about', label: 'About' },
  { id: 'services', to: '/v2/services', label: 'Services' },
  { id: 'aviation', to: '/v2/aviation-professionals', label: 'Aviation' },
  { id: 'blog', to: '/v2/blog', label: 'Writing' },
  { id: 'contact', to: '/v2/contact', label: 'Contact' },
] as const;

function V2LayoutShell() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastCollapsedWidthRef = useRef<number>(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const copy = useCopyEditor();
  const ds = useDesignSystem('v2', rootRef, {
    getCopyEdits: copy.getCopyEditsBundle,
    onImportCopyEdits: copy.importCopyEdits,
  });

  useScrollReveal(
    location.pathname,
    ds.settings.animations.style,
    ds.replayNonce,
  );

  // Scroll to top & close popover menu on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
    const menu = menuRef.current as
      | (HTMLUListElement & { hidePopover?: () => void })
      | null;
    if (menu && menu.hasAttribute('popover') && menu.matches(':popover-open')) {
      try {
        menu.hidePopover?.();
      } catch {
        // Ignore if not open
      }
    }
  }, [location.pathname]);

  // Ensure anchor jumps clear sticky header (WCAG 2.4.11)
  useEffect(() => {
    const prevScrollPadding = document.documentElement.style.scrollPaddingTop;
    document.documentElement.style.scrollPaddingTop = '5.25rem';
    return () => {
      document.documentElement.style.scrollPaddingTop = prevScrollPadding;
    };
  }, []);

  // Subtle shadow on scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Conditional Popover API polyfill + ResizeObserver measurement for responsive navbar
  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      void import('@oddbird/popover-polyfill');
    }

    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current as
      | (HTMLUListElement & { showPopover?: () => void })
      | null;
    if (!header || !inner || !menu) return;

    lastCollapsedWidthRef.current = 0;
    let rafId = 0;

    const measureLayout = () => {
      const wasWide = header.classList.contains('is-wide');
      const currentWidth = header.clientWidth;

      if (!wasWide && currentWidth <= lastCollapsedWidthRef.current) {
        return;
      }

      const wasOpen =
        menu.hasAttribute('popover') &&
        (menu.matches(':popover-open') || menu.classList.contains(':popover-open'));

      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
        lastCollapsedWidthRef.current = 0;
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastCollapsedWidthRef.current = currentWidth;
        if (wasOpen) {
          try {
            menu.showPopover?.();
          } catch {
            // Ignore polyfill timing if needed
          }
        }
      }

      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measureLayout();

    const observer = new ResizeObserver(() => {
      measureLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [copy.isEditMode]);

  return (
    <div
      ref={rootRef}
      data-variant="v2"
      data-copy-edit-mode={copy.isEditMode ? 'on' : undefined}
      className="min-h-screen flex flex-col bg-[var(--meriden-cream)] text-[var(--meriden-espresso)]"
    >
      <header
        ref={headerRef}
        className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}
        style={{ paddingInline: 'clamp(1.25rem, 4vw, var(--ds-site-margin, 2.5rem))' }}
      >
        <div ref={innerRef} className="header-inner ds-container">
          <Link
            to="/v2"
            className="flex items-center gap-3 text-[var(--ds-on-accent,var(--meriden-white))] no-underline group"
          >
            <BrandLogoMark className="w-8 h-8 v2-brand-mark" />
            <EditableText
              id="v2.layout.brand.name"
              label="Header · Brand Name"
              route="global"
              singleLine
              interactive
              className="font-display text-lg sm:text-xl tracking-tight"
              defaultText="Jonathan Farr Therapy"
            />
          </Link>

          <nav aria-label="Primary">
            <button
              type="button"
              className="menu-button"
              aria-controls="site-menu"
              {...({
                popovertarget: 'site-menu',
                popovertargetaction: 'toggle',
              } as Record<string, string>)}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v2.layout.menu.button"
                label="Header · Menu Button"
                route="global"
                singleLine
                interactive
                defaultText="Menu"
              />
            </button>

            <ul ref={menuRef} id="site-menu" className="site-menu">
              {HEADER_NAV.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    aria-current={location.pathname === item.to ? 'page' : undefined}
                    className="nav-link hover:opacity-80 transition-opacity"
                  >
                    <EditableText
                      id={`v2.nav.${item.id}`}
                      label={`Nav · ${item.label}`}
                      route="global"
                      singleLine
                      interactive
                      defaultText={item.label}
                    />
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href={PRACTICE_CONFIG.introCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-header-cta"
                >
                  <EditableText
                    id="v2.layout.header.cta"
                    label="Header · Primary CTA"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Free Consult"
                  />
                  <ArrowUpRight className="w-3.5 h-3.5 v2-icon-ur" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Meriden-Styled Warm Cream Editorial Footer */}
      <footer
        className="bg-[var(--meriden-cream)] text-[var(--meriden-terracotta)] border-t-2 border-[var(--meriden-vermilion)]/20 py-14 sm:py-16"
        style={{ paddingInline: 'clamp(1.25rem, 4vw, var(--ds-site-margin, 2.5rem))' }}
      >
        <div className="ds-container grid grid-cols-1 md:grid-cols-12 ds-grid-gap items-start">
          <div className="md:col-span-5 space-y-3">
            <EditableText
              as="p"
              id="v2.footer.brand"
              label="Footer · Brand Title"
              route="global"
              singleLine
              className="font-display text-2xl sm:text-3xl text-[var(--meriden-vermilion)]"
              defaultText="Jonathan Farr, LMHC"
            />
            <EditableText
              as="p"
              id="v2.footer.subline"
              label="Footer · Format & Availability"
              route="global"
              singleLine
              className="font-condensed text-sm uppercase tracking-widest text-[var(--meriden-terracotta)]"
              defaultText={`${PRACTICE_CONFIG.format} · ${PRACTICE_CONFIG.availability}`}
            />
            <EditableText
              as="p"
              id="v2.footer.credentials"
              label="Footer · Credentials & Fee"
              route="global"
              className="text-sm text-[var(--meriden-espresso)] max-w-md pt-1"
              defaultText={`Massachusetts Licensed Mental Health Counselor #${PRACTICE_CONFIG.licenseNumber} · $${PRACTICE_CONFIG.sessionFee} per ${PRACTICE_CONFIG.sessionMinutes}-minute online session · Out-of-Network Superbills & Mentaya`}
            />
            <p className="pt-2">
              <a
                href={PRACTICE_CONFIG.licenseVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-link-interactive inline-flex items-center gap-1.5 font-condensed text-xs uppercase tracking-widest text-[var(--meriden-vermilion)] hover:text-[var(--meriden-terracotta)] underline underline-offset-4 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v2.footer.verify-license"
                  label="Footer · Verify License Link"
                  route="global"
                  singleLine
                  interactive
                  defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber}`}
                />
              </a>
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-6 font-condensed uppercase tracking-widest text-sm text-[var(--meriden-vermilion)]">
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link to="/v2/about" className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors">
                  <EditableText id="v2.nav.about" label="Nav · About" route="global" singleLine interactive defaultText="About" />
                </Link>
              </li>
              <li>
                <Link to="/v2/services" className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors">
                  <EditableText id="v2.nav.services" label="Nav · Services" route="global" singleLine interactive defaultText="Services" />
                </Link>
              </li>
              <li>
                <Link
                  to="/v2/aviation-professionals"
                  className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors"
                >
                  <EditableText id="v2.nav.aviation" label="Nav · Aviation" route="global" singleLine interactive defaultText="Aviation" />
                </Link>
              </li>
            </ul>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link to="/v2/blog" className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors">
                  <EditableText id="v2.nav.blog" label="Nav · Writing" route="global" singleLine interactive defaultText="Writing" />
                </Link>
              </li>
              <li>
                <Link to="/v2/contact" className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors">
                  <EditableText id="v2.nav.contact" label="Nav · Contact" route="global" singleLine interactive defaultText="Contact" />
                </Link>
              </li>
              <li>
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-link-interactive hover:text-[var(--meriden-terracotta)] underline-offset-4 hover:underline transition-colors"
                >
                  <EditableText id="v2.footer.portal" label="Footer · Client Portal Link" route="global" singleLine interactive defaultText="Client Portal" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm text-[var(--meriden-espresso)]">
            <EditableText
              as="p"
              id="v2.footer.contact.heading"
              label="Footer · Contact Heading"
              route="global"
              singleLine
              className="font-condensed uppercase tracking-widest text-xs text-[var(--meriden-vermilion)]"
              defaultText="Direct Contact"
            />
            <p>
              <a
                href={PRACTICE_CONFIG.phoneHref}
                className="font-medium hover:text-[var(--meriden-vermilion)] transition-colors"
              >
                <EditableText
                  id="v2.footer.phone"
                  label="Footer · Phone"
                  route="global"
                  singleLine
                  interactive
                  defaultText={PRACTICE_CONFIG.phone}
                />
              </a>
            </p>
            <p>
              <a
                href={`mailto:${PRACTICE_CONFIG.email}`}
                className="font-medium hover:text-[var(--meriden-vermilion)] transition-colors break-all"
              >
                <EditableText
                  id="v2.footer.email"
                  label="Footer · Email"
                  route="global"
                  singleLine
                  interactive
                  defaultText={PRACTICE_CONFIG.email}
                />
              </a>
            </p>
            <EditableText
              as="p"
              id="v2.footer.hipaa"
              label="Footer · HIPAA Notice"
              route="global"
              className="text-xs text-[var(--meriden-terracotta)] pt-2"
              defaultText="Note: Standard email and texting are not HIPAA-encrypted. Leave out sensitive clinical details when reaching out."
            />
          </div>
        </div>

        <div className="ds-container mt-12 pt-6 border-t border-[var(--meriden-vermilion)]/20 flex flex-wrap items-center justify-between gap-4 font-condensed text-xs uppercase tracking-widest text-[var(--meriden-terracotta)]">
          <EditableText
            as="p"
            id="v2.footer.copyright"
            label="Footer · Copyright"
            route="global"
            singleLine
            defaultText={`© ${new Date().getFullYear()} Jonathan Farr, LMHC`}
          />
          <EditableText
            as="p"
            id="v2.footer.tagline"
            label="Footer · Bottom Tagline"
            route="global"
            singleLine
            defaultText="Massachusetts Online Telehealth · All Words Written By A Human"
          />
        </div>
      </footer>

      <DesignSystemPanel
        variantId="v2"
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

export function V2Layout() {
  return (
    <CopyEditorProvider variantId="v2">
      <V2LayoutShell />
    </CopyEditorProvider>
  );
}
