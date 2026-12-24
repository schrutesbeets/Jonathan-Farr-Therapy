import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Menu, ShieldCheck } from 'lucide-react';
import { PRACTICE_CONFIG } from './data/siteContent';
import { useDevoraMotion } from './hooks/useDevoraMotion';
import { useDesignSystem } from '../../design-system/useDesignSystem';
import { DesignSystemPanel } from '../../design-system/DesignSystemPanel';
import type { AnimationStyle } from '../../design-system/schema';
import { assetUrl } from '../../lib/assetUrl';
import { BrandLogoMark } from '../../components/BrandLogoMark';
import { CopyEditorProvider } from '../../copy-editor/CopyEditorProvider';
import { useCopyEditor } from '../../copy-editor/context';
import { EditableText } from '../../copy-editor/EditableText';

export interface V4OutletContext {
  ambientMotion: boolean;
  animStyle: AnimationStyle;
  replayNonce: number;
}

const HEADER_NAV = [
  { id: 'about', to: '/v4/about', label: 'About' },
  { id: 'services', to: '/v4/services', label: 'Services' },
  { id: 'aviation', to: '/v4/aviation-professionals', label: 'Aviation' },
  { id: 'blog', to: '/v4/blog', label: 'Writing' },
  { id: 'contact', to: '/v4/contact', label: 'Contact' },
] as const;

function V4LayoutShell() {
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastCollapsedWidthRef = useRef<number>(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const copy = useCopyEditor();
  const ds = useDesignSystem('v4', rootRef, {
    getCopyEdits: copy.getCopyEditsBundle,
    onImportCopyEdits: copy.importCopyEdits,
  });

  useDevoraMotion(
    rootRef,
    location.pathname,
    ds.settings.animations.style,
    ds.replayNonce,
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    const menu = menuRef.current as
      | (HTMLUListElement & { hidePopover?: () => void })
      | null;
    if (menu && menu.hasAttribute('popover') && menu.matches(':popover-open')) {
      try {
        menu.hidePopover?.();
      } catch {
        // Ignore if already closed
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const outletContext: V4OutletContext = {
    ambientMotion: ds.settings.animations.ambientMotion,
    animStyle: ds.settings.animations.style,
    replayNonce: ds.replayNonce,
  };

  return (
    <div
      ref={rootRef}
      data-variant="v4"
      data-copy-edit-mode={copy.isEditMode ? 'on' : undefined}
      className="min-h-screen flex flex-col bg-[var(--devora-white)] text-[var(--devora-ink)]"
    >
      <a
        href="#v4-main-content"
        className="devora-visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 devora-btn-primary"
      >
        Skip to Content
      </a>

      <header
        ref={headerRef}
        className={`site-header py-4 ${isScrolled ? 'is-scrolled' : ''}`}
        style={{ paddingInline: 'clamp(1.25rem, 4vw, var(--ds-site-margin, 2rem))' }}
      >
        <div ref={innerRef} className="header-inner ds-container">
          <Link
            to="/v4"
            className="group inline-flex items-center gap-3 text-[var(--devora-ink)] no-underline hover:opacity-85 transition-opacity"
          >
            <BrandLogoMark className="w-8 h-8" />
            <span className="inline-flex items-baseline gap-2">
              <EditableText
                id="v4.layout.brand.name"
                label="Header · Brand Name"
                route="global"
                singleLine
                interactive
                className="devora-wordmark text-xl sm:text-2xl"
                defaultText="Jonathan Farr"
              />
              <EditableText
                id="v4.layout.brand.credentials"
                label="Header · Credentials Badge"
                route="global"
                singleLine
                interactive
                className="devora-meta text-xs text-[var(--devora-ink-muted)]"
                defaultText="LMHC"
              />
            </span>
          </Link>

          <nav aria-label="Primary">
            <button
              type="button"
              className="menu-button"
              aria-controls="v4-site-menu"
              {...({
                popovertarget: 'v4-site-menu',
                popovertargetaction: 'toggle',
              } as Record<string, string>)}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <EditableText
                id="v4.layout.menu.button"
                label="Header · Menu Button"
                route="global"
                singleLine
                interactive
                defaultText="Menu"
              />
            </button>

            <ul ref={menuRef} id="v4-site-menu" className="site-menu">
              {HEADER_NAV.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    aria-current={location.pathname === item.to ? 'page' : undefined}
                    className="nav-link"
                  >
                    <EditableText
                      id={`v4.nav.${item.id}`}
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
                  className="devora-btn-primary"
                >
                  <EditableText
                    id="v4.layout.header.cta"
                    label="Header · Primary CTA"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Free Consultation"
                  />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="v4-main-content" className="flex-1">
        <Outlet context={outletContext} />
      </main>

      {/* Devora Midnight Navy Footer with Inset Rounded Atmospheric CTA Banner */}
      <footer className="devora-band-navy pt-6 pb-10">
        {/* Inset Atmospheric CTA Banner */}
        <div
          className="mb-14"
          style={{ paddingInline: 'clamp(1rem, 3vw, var(--ds-site-margin, 2rem))' }}
        >
          <div className="devora-cta-banner ds-container">
            <img
              src={assetUrl('media/runway-28.jpg')}
              alt=""
              aria-hidden="true"
              loading="lazy"
              data-image-reveal=""
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(0, 19, 31, 0.86) 0%, rgba(16, 42, 58, 0.72) 55%, rgba(132, 55, 45, 0.62) 100%)',
              }}
              aria-hidden="true"
            />
            <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-24 text-center max-w-3xl mx-auto space-y-6">
              <EditableText
                as="h2"
                id="v4.footer.banner.heading"
                label="Footer Banner · Heading"
                route="global"
                dataScrollReveal
                className="devora-h2 text-white"
                defaultText="Your inner voice sucks. It’s time to change it."
              />
              <EditableText
                as="p"
                id="v4.footer.banner.body"
                label="Footer Banner · Body"
                route="global"
                dataScrollReveal
                className="text-base sm:text-lg text-white/80 max-w-xl mx-auto"
                defaultText="Schedule a free, 15-minute consultation to talk through what brought you here—no pressure, no obligation."
              />
              <div
                data-scroll-reveal=""
                className="flex flex-wrap justify-center gap-3 pt-2"
              >
                <a
                  href={PRACTICE_CONFIG.introCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="devora-btn-white"
                >
                  <EditableText
                    id="v4.footer.banner.cta-primary"
                    label="Footer Banner · Primary CTA"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Schedule Free 15-Min Consult"
                  />
                  <ArrowUpRight className="w-4 h-4 devora-icon-arrow-up-right" aria-hidden="true" />
                </a>
                <Link to="/v4/services" className="devora-btn-outline-light">
                  <EditableText
                    id="v4.footer.banner.cta-secondary"
                    label="Footer Banner · Secondary CTA"
                    route="global"
                    singleLine
                    interactive
                    defaultText="Explore Services & Rates"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline-Divided Devora Footer Grid */}
        <div
          style={{ paddingInline: 'clamp(1.25rem, 4vw, var(--ds-site-margin, 2rem))' }}
        >
          <div className="ds-container space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
              {/* Left Brand & Practice Details */}
              <div className="lg:col-span-5 lg:pr-10 space-y-5">
                <div className="space-y-2">
                  <EditableText
                    as="p"
                    id="v4.footer.wordmark"
                    label="Footer · Wordmark"
                    route="global"
                    singleLine
                    className="devora-wordmark text-3xl sm:text-4xl text-[var(--devora-on-navy)]"
                    defaultText="Jonathan Farr Therapy"
                  />
                  <EditableText
                    as="p"
                    id="v4.footer.tagline"
                    label="Footer · Tagline"
                    route="global"
                    className="text-sm sm:text-base text-[var(--devora-on-navy-muted)] max-w-sm"
                    defaultText="Online therapy in Massachusetts for high-achievers spinning on the broken record of imposter syndrome."
                  />
                </div>

                <div className="text-sm text-[var(--devora-on-navy-muted)] space-y-1">
                  <EditableText
                    as="p"
                    id="v4.footer.format"
                    label="Footer · Format"
                    route="global"
                    defaultText={PRACTICE_CONFIG.format}
                  />
                  <EditableText
                    as="p"
                    id="v4.footer.rate"
                    label="Footer · Fee & Availability"
                    route="global"
                    defaultText={`$${PRACTICE_CONFIG.sessionFee} per ${PRACTICE_CONFIG.sessionMinutes}-minute session · ${PRACTICE_CONFIG.availability}`}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                  <a
                    href={PRACTICE_CONFIG.licenseVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--devora-on-navy)] underline underline-offset-4 hover:opacity-80"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <EditableText
                      id="v4.footer.verify-license"
                      label="Footer · Verify License Link"
                      route="global"
                      singleLine
                      interactive
                      defaultText={`Verify MA License #${PRACTICE_CONFIG.licenseNumber}`}
                    />
                  </a>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--devora-on-navy-muted)] underline underline-offset-4 hover:text-[var(--devora-on-navy)]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <EditableText
                      id="v4.footer.all-variants"
                      label="Footer · All Designs Link"
                      route="global"
                      singleLine
                      interactive
                      defaultText="All Design Variations"
                    />
                  </Link>
                </div>
              </div>

              {/* Middle Navigation Column with Vertical Hairline */}
              <div className="lg:col-span-3 lg:border-l lg:border-[var(--devora-border-dark)] lg:px-8 space-y-3 text-sm">
                <EditableText
                  as="p"
                  id="v4.footer.pages.heading"
                  label="Footer · Pages Heading"
                  route="global"
                  singleLine
                  className="devora-meta text-xs uppercase text-[var(--devora-on-navy-muted)]"
                  defaultText="Pages"
                />
                <ul className="space-y-2.5 list-none p-0 m-0">
                  <li>
                    <Link
                      to="/v4"
                      className="text-[var(--devora-on-navy)] hover:opacity-80 no-underline hover:underline underline-offset-4"
                    >
                      <EditableText
                        id="v4.nav.home"
                        label="Nav · Home"
                        route="global"
                        singleLine
                        interactive
                        defaultText="Home"
                      />
                    </Link>
                  </li>
                  {HEADER_NAV.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={item.to}
                        className="text-[var(--devora-on-navy)] hover:opacity-80 no-underline hover:underline underline-offset-4"
                      >
                        <EditableText
                          id={`v4.nav.${item.id}`}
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

              {/* Right Direct Contact Column with Vertical Hairline */}
              <div className="lg:col-span-4 lg:border-l lg:border-[var(--devora-border-dark)] lg:pl-8 space-y-3 text-sm">
                <EditableText
                  as="p"
                  id="v4.footer.contact.heading"
                  label="Footer · Direct Contact Heading"
                  route="global"
                  singleLine
                  className="devora-meta text-xs uppercase text-[var(--devora-on-navy-muted)]"
                  defaultText="Direct Contact & Portal"
                />
                <div className="space-y-2 text-[var(--devora-on-navy)]">
                  <p>
                    <a
                      href={`mailto:${PRACTICE_CONFIG.email}`}
                      className="hover:opacity-80 underline underline-offset-4 break-words"
                    >
                      <EditableText
                        id="v4.footer.email"
                        label="Footer · Email"
                        route="global"
                        singleLine
                        interactive
                        defaultText={PRACTICE_CONFIG.email}
                        richFallback={<>jonathan@<wbr />jonathanfarrtherapy.com</>}
                      />
                    </a>
                  </p>
                  <p>
                    <a
                      href={PRACTICE_CONFIG.phoneHref}
                      className="hover:opacity-80 underline underline-offset-4"
                    >
                      <EditableText
                        id="v4.footer.phone"
                        label="Footer · Phone"
                        route="global"
                        singleLine
                        interactive
                        defaultText={PRACTICE_CONFIG.phone}
                      />
                    </a>
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={PRACTICE_CONFIG.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[var(--devora-on-navy)] underline underline-offset-4 hover:opacity-80"
                  >
                    <EditableText
                      id="v4.footer.portal"
                      label="Footer · Client Portal Link"
                      route="global"
                      singleLine
                      interactive
                      defaultText="Client Portal (SimplePractice)"
                    />
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--devora-border-dark)] flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--devora-on-navy-muted)]">
              <EditableText
                as="p"
                id="v4.footer.copyright"
                label="Footer · Copyright"
                route="global"
                singleLine
                defaultText={`© ${new Date().getFullYear()} Jonathan Farr, ${PRACTICE_CONFIG.credentials}`}
              />
              <EditableText
                as="p"
                id="v4.footer.hipaa"
                label="Footer · HIPAA Notice"
                route="global"
                className="max-w-xl"
                defaultText="Note: Standard email and texting are not HIPAA-encrypted. Leave out sensitive clinical details when reaching out."
              />
              <EditableText
                as="p"
                id="v4.footer.human-voice"
                label="Footer · Human Voice Note"
                route="global"
                singleLine
                defaultText="All words written by a human"
              />
            </div>
          </div>
        </div>
      </footer>

      <DesignSystemPanel
        variantId="v4"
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

export function V4Layout() {
  return (
    <CopyEditorProvider variantId="v4">
      <V4LayoutShell />
    </CopyEditorProvider>
  );
}
