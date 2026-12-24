import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Copy,
  Lock,
  Mail,
  Phone,
} from 'lucide-react';
import { ATTRIBUTION_SOURCES, PRACTICE_CONFIG, V6_MEDIA } from '../data/siteContent';
import { V6MediaFigure } from '../components/V6MediaFigure';
import { EditableText } from '../../../copy-editor/EditableText';
import { buildPracticeSchema, useV6RouteHead } from '../hooks/useV6RouteHead';

interface ContactDraft {
  name: string;
  email: string;
  topic: string;
  source: string;
  preferredWindow: string;
  message: string;
  mailtoHref: string;
}

type ValidatableControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [source, setSource] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('');
  const [message, setMessage] = useState('');
  const [ackPrivacy, setAckPrivacy] = useState(false);
  const [draft, setDraft] = useState<ContactDraft | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useV6RouteHead({
    title: 'Contact & Free 15-Minute Consultation | Jonathan Farr, LMHC',
    description:
      'Schedule a free, 15-minute telehealth therapy consultation in Massachusetts (LMHC #10134), Colorado, or Florida. Immediate weekday openings Monday–Thursday.',
    canonicalPath: '/contact',
    schemas: [buildPracticeSchema()],
  });

  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<
      ValidatableControl,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<ValidatableControl>();
    const announced = new WeakSet<ValidatableControl>();
    let announceTimer = 0;
    let announcedField: ValidatableControl | null = null;

    const isControl = (node: EventTarget | null): node is ValidatableControl =>
      node instanceof HTMLInputElement ||
      node instanceof HTMLSelectElement ||
      node instanceof HTMLTextAreaElement;

    const spokenText = (node: Element): string => {
      const copy = node.cloneNode(true) as Element;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy
        .querySelectorAll('[role="img"][aria-label]')
        .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
      return (copy.textContent || '').replace(/\s+/g, ' ').trim();
    };

    const linkError = (el: ValidatableControl, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: ValidatableControl) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelEl = el.labels?.[0];
      const label = labelEl ? `${spokenText(labelEl)}: ` : '';
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = label + spokenText(errorEl);
      }, 500);
    };

    const syncAria = (el: ValidatableControl, announce = false) => {
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          window.clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const updateFallbackClasses = (el: ValidatableControl) => {
      const isValid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !isValid);
      el.classList.toggle('user-valid-fallback', isValid);
    };

    form
      .querySelectorAll<ValidatableControl>('input, select, textarea')
      .forEach((el) => {
        syncAria(el);
      });

    const onBlur = (e: Event) => {
      if (!isControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasBlurred = true;
        dirtyState.set(e.target, state);
        if (state.hasInteracted) updateFallbackClasses(e.target);
      }
      syncAria(e.target, true);
    };

    const onInput = (e: Event) => {
      if (!isControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
        if (state.hasBlurred) updateFallbackClasses(e.target);
      }
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    };

    const onChange = (e: Event) => {
      if (!isControl(e.target)) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(e.target) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        state.hasInteracted = true;
        dirtyState.set(e.target, state);
        if (
          state.hasBlurred ||
          e.target.type === 'checkbox' ||
          e.target.tagName === 'SELECT'
        ) {
          state.hasBlurred = true;
          updateFallbackClasses(e.target);
        }
      }
      syncAria(e.target, true);
    };

    const onInvalid = (e: Event) => {
      if (!isControl(e.target)) return;
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
        updateFallbackClasses(e.target);
      }
      announced.add(e.target);
      syncAria(e.target);
    };

    const onReset = () => {
      window.setTimeout(() => {
        form
          .querySelectorAll<ValidatableControl>('input, select, textarea')
          .forEach((el) => {
            dirtyState.delete(el);
            el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
            syncAria(el);
          });
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Intro Consult Inquiry] ${topic || 'New Client Consultation'} — ${name}`,
    );
    const bodyLines = [
      `Name: ${name}`,
      `Reply Email: ${email}`,
      `Focus Area: ${topic}`,
      source ? `How They Found Me: ${source}` : null,
      `Preferred Mon–Thu Window: ${preferredWindow || 'Flexible'}`,
      message.trim() ? `Logistics Note: ${message.trim()}` : null,
      '',
      '(Sent via Jonathan Farr Therapy consultation request — no sensitive clinical details included.)',
    ].filter((line): line is string => line !== null);

    const mailtoHref = `mailto:${PRACTICE_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;

    setDraft({
      name,
      email,
      topic,
      source: source || 'Not specified',
      preferredWindow: preferredWindow || 'Flexible',
      message: message.trim(),
      mailtoHref,
    });
    setCopiedDraft(false);
  };

  const handleCopyDraft = async () => {
    if (!draft) return;
    const text = [
      `To: ${PRACTICE_CONFIG.email}`,
      `Name: ${draft.name}`,
      `Email: ${draft.email}`,
      `Focus Area: ${draft.topic}`,
      `How Found: ${draft.source}`,
      `Preferred Window: ${draft.preferredWindow}`,
      draft.message ? `Note: ${draft.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <div>
      {/* Main Contact Split */}
      <section className="border-b border-[var(--border-hairline)] bg-[var(--surface-card)] ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          <div
            data-hero-enter=""
            style={{ '--stagger': 0 } as CSSProperties}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)] border border-[var(--border-hairline)] bg-[var(--surface-bg)] px-3.5 py-1.5 rounded-full">
                <EditableText
                  id="v6.contact.hero.eyebrow"
                  label="Contact Hero · Eyebrow"
                  route="/v6/contact"
                  singleLine
                  defaultText={`100% TELEHEALTH ONLY · ${PRACTICE_CONFIG.licenseStatesShort}`}
                />
              </div>
              <EditableText
                as="h1"
                id="v6.contact.hero.heading"
                label="Contact Hero · Heading"
                route="/v6/contact"
                singleLine
                className="heading-display font-bold"
                defaultText="Let’s talk."
              />
              <EditableText
                as="p"
                id="v6.contact.hero.body"
                label="Contact Hero · Body"
                route="/v6/contact"
                className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed"
                defaultText={`Schedule a free, 15-minute consultation to talk through what brought you here and make sure we’re the right fit. Available via telehealth across ${PRACTICE_CONFIG.licenseStates} (New Hampshire coming soon).`}
              />
            </div>

            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 space-y-4">
              <div className="flex items-center gap-2 font-technical text-xs uppercase font-semibold text-[var(--accent-signal)]">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <EditableText
                  id="v6.contact.scheduling.heading"
                  label="Scheduling Card · Heading"
                  route="/v6/contact"
                  singleLine
                  defaultText="Direct Scheduling Paths"
                />
              </div>
              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                <EditableText
                  id="v6.contact.scheduling.a"
                  label="Scheduling Card · Copy (Opening)"
                  route="/v6/contact"
                  defaultText="Visit my TherapyFinder profile and click "
                />
                <EditableText
                  id="v6.contact.scheduling.accent"
                  label="Scheduling Card · Copy (Accent)"
                  route="/v6/contact"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="“Request Intro Call”"
                />
                <EditableText
                  id="v6.contact.scheduling.b"
                  label="Scheduling Card · Copy (Closing)"
                  route="/v6/contact"
                  defaultText=" to grab a 15-minute slot directly, or use SimplePractice for alternate Monday–Thursday telehealth availability."
                />
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PRACTICE_CONFIG.introCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v6-btn-primary"
                >
                  <EditableText
                    id="v6.contact.scheduling.cta-therapyfinder"
                    label="Scheduling Card · TherapyFinder CTA"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="TherapyFinder Calendar"
                  />
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PRACTICE_CONFIG.contactWidgetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v6-btn-secondary"
                >
                  <EditableText
                    id="v6.contact.scheduling.cta-alternate"
                    label="Scheduling Card · Alternate Time CTA"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Alternate Time"
                  />
                </a>
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v6-btn-secondary"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <EditableText
                    id="v6.contact.scheduling.cta-portal"
                    label="Scheduling Card · Client Portal CTA"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Client Portal"
                  />
                </a>
              </div>
            </div>

            <div className="ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 space-y-4">
              <EditableText
                as="p"
                id="v6.contact.direct.heading"
                label="Phone & Email · Heading"
                route="/v6/contact"
                singleLine
                className="font-technical text-xs uppercase font-semibold text-[var(--accent-signal)]"
                defaultText="Phone & Email"
              />
              <div className="space-y-2.5 text-base text-[var(--ink-primary)]">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[var(--accent-signal)]" aria-hidden="true" />
                  <a
                    href={PRACTICE_CONFIG.phoneHref}
                    className="font-medium underline underline-offset-4 hover:text-[var(--accent-signal)]"
                  >
                    <EditableText
                      id="v6.contact.direct.phone"
                      label="Phone & Email · Phone"
                      route="/v6/contact"
                      singleLine
                      interactive
                      defaultText={PRACTICE_CONFIG.phone}
                    />
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 text-[var(--accent-signal)]" aria-hidden="true" />
                  <a
                    href={`mailto:${PRACTICE_CONFIG.email}`}
                    className="font-medium underline underline-offset-4 hover:text-[var(--accent-signal)] break-words"
                  >
                    <EditableText
                      id="v6.contact.direct.email"
                      label="Phone & Email · Email"
                      route="/v6/contact"
                      singleLine
                      interactive
                      defaultText={PRACTICE_CONFIG.email}
                    />
                  </a>
                </p>
              </div>
              <p className="text-xs text-[var(--ink-secondary)] border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3.5 rounded-lg leading-relaxed">
                <EditableText
                  id="v6.contact.direct.note-label"
                  label="HIPAA Note · Prefix"
                  route="/v6/contact"
                  singleLine
                  className="font-bold text-[var(--ink-primary)]"
                  defaultText="Note:"
                />{' '}
                <EditableText
                  id="v6.contact.direct.note-body"
                  label="HIPAA Note · Body"
                  route="/v6/contact"
                  defaultText="When texting or emailing me, be sure to leave out sensitive information or clinical details. Standard texting and email aren’t secure to HIPAA standards."
                />
              </p>
            </div>
          </div>

          {/* Right Column: Accessible .ds-form */}
          <div
            data-hero-enter=""
            style={{ '--stagger': 1 } as CSSProperties}
            className="lg:col-span-7 ds-card border-[var(--border-hairline)] bg-[var(--surface-bg)] p-6 sm:p-10 space-y-6"
          >
            <div className="space-y-2">
              <EditableText
                as="p"
                id="v6.contact.form.eyebrow"
                label="Contact Form · Eyebrow"
                route="/v6/contact"
                singleLine
                className="font-technical text-xs uppercase font-semibold text-[var(--accent-signal)]"
                defaultText="Non-Clinical Consultation Draft"
              />
              <EditableText
                as="h2"
                id="v6.contact.form.heading"
                label="Contact Form · Heading"
                route="/v6/contact"
                singleLine
                className="text-2xl sm:text-3xl font-bold"
                defaultText="Send an Availability Note"
              />
              <EditableText
                as="p"
                id="v6.contact.form.subtitle"
                label="Contact Form · Subtitle"
                route="/v6/contact"
                className="text-sm text-[var(--ink-secondary)]"
                defaultText="Prepare a brief scheduling message (kept local until you choose to open your email app)."
              />
            </div>

            <div
              ref={announcerRef}
              aria-live="polite"
              className="v6-visually-hidden"
            />

            <form
              ref={formRef}
              className="ds-form"
              onSubmit={handleSubmit}
              onReset={() => {
                setName('');
                setEmail('');
                setTopic('');
                setSource('');
                setPreferredWindow('');
                setMessage('');
                setAckPrivacy(false);
                setDraft(null);
                setCopiedDraft(false);
              }}
            >
              <div className="ds-field-group">
                <label htmlFor="v6-contact-name" className="ds-field-label">
                  <EditableText
                    id="v6.contact.form.name.label"
                    label="Form · Name Label"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Your Name"
                  />
                </label>
                <EditableText
                  id="v6.contact.form.name.hint"
                  label="Form · Name Hint"
                  route="/v6/contact"
                  singleLine
                  htmlId="v6-name-hint"
                  className="v6-field-hint"
                  defaultText="First name or initials are completely fine."
                />
                <input
                  id="v6-contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  aria-describedby="v6-name-hint"
                  data-error="v6-name-error"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="ds-field-input"
                />
                <div id="v6-name-error" className="v6-error-msg">
                  <span className="v6-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText
                    id="v6.contact.form.name.error"
                    label="Form · Name Error"
                    route="/v6/contact"
                    singleLine
                    defaultText="Please enter your name or preferred initials."
                  />
                </div>
              </div>

              <div className="ds-field-group">
                <label htmlFor="v6-contact-email" className="ds-field-label">
                  <EditableText
                    id="v6.contact.form.email.label"
                    label="Form · Email Label"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Email Address"
                  />
                </label>
                <EditableText
                  id="v6.contact.form.email.hint"
                  label="Form · Email Hint"
                  route="/v6/contact"
                  singleLine
                  htmlId="v6-email-hint"
                  className="v6-field-hint"
                  defaultText="Format: you@example.com"
                />
                <input
                  id="v6-contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-describedby="v6-email-hint"
                  data-error="v6-email-error"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ds-field-input"
                />
                <div id="v6-email-error" className="v6-error-msg">
                  <span className="v6-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText
                    id="v6.contact.form.email.error"
                    label="Form · Email Error"
                    route="/v6/contact"
                    singleLine
                    defaultText="Enter an email address in the format you@example.com."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ds-field-group">
                  <label htmlFor="v6-contact-topic" className="ds-field-label">
                    <EditableText
                      id="v6.contact.form.topic.label"
                      label="Form · Topic Label"
                      route="/v6/contact"
                      singleLine
                      interactive
                      defaultText="What Brings You Here"
                    />
                  </label>
                  <EditableText
                    id="v6.contact.form.topic.hint"
                    label="Form · Topic Hint"
                    route="/v6/contact"
                    singleLine
                    htmlId="v6-topic-hint"
                    className="v6-field-hint"
                    defaultText="Choose the closest fit."
                  />
                  <select
                    id="v6-contact-topic"
                    name="topic"
                    required
                    aria-describedby="v6-topic-hint"
                    data-error="v6-topic-error"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="ds-field-input"
                  >
                    <option value="">Select an area...</option>
                    <option value="Imposter Syndrome & High Achievement">
                      Imposter Syndrome &amp; High Achievement
                    </option>
                    <option value="Aviation Professionals (Pilot / ATCS / Crew)">
                      Aviation Professionals (Pilot / ATCS / Crew)
                    </option>
                    <option value="Musicians, Performers & Creatives">
                      Musicians, Performers &amp; Creatives
                    </option>
                    <option value="Graduate Students & PhD Candidates">
                      Graduate Students &amp; PhD Candidates
                    </option>
                    <option value="Narcissistic Family Cycles & Boundaries">
                      Narcissistic Family Cycles &amp; Boundaries
                    </option>
                    <option value="General 15-Minute Consultation">
                      General 15-Minute Consultation
                    </option>
                  </select>
                  <div id="v6-topic-error" className="v6-error-msg">
                    <span className="v6-error-badge" role="img" aria-label="Error">
                      !
                    </span>
                    <EditableText
                      id="v6.contact.form.topic.error"
                      label="Form · Topic Error"
                      route="/v6/contact"
                      singleLine
                      defaultText="Please select a focus area from the list."
                    />
                  </div>
                </div>

                <div className="ds-field-group">
                  <label htmlFor="v6-contact-window" className="ds-field-label">
                    <EditableText
                      id="v6.contact.form.window.label"
                      label="Form · Window Label"
                      route="/v6/contact"
                      singleLine
                      interactive
                      defaultText="Preferred Mon–Thu Window"
                    />
                  </label>
                  <EditableText
                    id="v6.contact.form.window.hint"
                    label="Form · Window Hint"
                    route="/v6/contact"
                    singleLine
                    htmlId="v6-window-hint"
                    className="v6-field-hint"
                    defaultText="Optional Eastern Time preference."
                  />
                  <input
                    id="v6-contact-window"
                    name="preferredWindow"
                    type="text"
                    placeholder="e.g., Tue or Thu mornings"
                    aria-describedby="v6-window-hint"
                    value={preferredWindow}
                    onChange={(e) => setPreferredWindow(e.target.value)}
                    className="ds-field-input"
                  />
                </div>
              </div>

              <div className="ds-field-group">
                <label htmlFor="v6-contact-source" className="ds-field-label">
                  <EditableText
                    id="v6.contact.form.source.label"
                    label="Form · Attribution Label"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="How did you find me? (Optional)"
                  />
                </label>
                <EditableText
                  id="v6.contact.form.source.hint"
                  label="Form · Attribution Hint"
                  route="/v6/contact"
                  singleLine
                  htmlId="v6-source-hint"
                  className="v6-field-hint"
                  defaultText="Helps me know whether Google, referrals, or AI tools are actually working—no personal details."
                />
                <select
                  id="v6-contact-source"
                  name="source"
                  aria-describedby="v6-source-hint"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="ds-field-input"
                >
                  <option value="">Choose one (or skip)...</option>
                  {ATTRIBUTION_SOURCES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="ds-field-group">
                <label htmlFor="v6-contact-message" className="ds-field-label">
                  <EditableText
                    id="v6.contact.form.message.label"
                    label="Form · Message Label"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Brief Logistics Note (Optional)"
                  />
                </label>
                <EditableText
                  id="v6.contact.form.message.hint"
                  label="Form · Message Hint"
                  route="/v6/contact"
                  htmlId="v6-message-hint"
                  className="v6-field-hint"
                  defaultText="Keep this high-level—avoid medical, diagnostic, or personal clinical details."
                />
                <textarea
                  id="v6-contact-message"
                  name="message"
                  rows={3}
                  placeholder="Best days/times for a 15-minute telehealth intro call..."
                  aria-describedby="v6-message-hint"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="ds-field-input"
                />
              </div>

              <div className="ds-field-group">
                <label className="ds-form-check-label">
                  <input
                    id="v6-contact-ack"
                    type="checkbox"
                    required
                    data-error="v6-ack-error"
                    checked={ackPrivacy}
                    onChange={(e) => setAckPrivacy(e.target.checked)}
                  />
                  <EditableText
                    id="v6.contact.form.ack.label"
                    label="Form · Privacy Checkbox"
                    route="/v6/contact"
                    interactive
                    defaultText="I understand standard email is not HIPAA-encrypted and I have left out sensitive clinical details."
                  />
                </label>
                <div id="v6-ack-error" className="v6-error-msg">
                  <span className="v6-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText
                    id="v6.contact.form.ack.error"
                    label="Form · Privacy Error"
                    route="/v6/contact"
                    singleLine
                    defaultText="Please confirm you have omitted sensitive clinical details."
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button type="submit" className="v6-btn-primary">
                  <EditableText
                    id="v6.contact.form.submit"
                    label="Form · Submit Button"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Prepare Email Inquiry"
                  />
                </button>
                <button type="reset" className="v6-btn-secondary">
                  <EditableText
                    id="v6.contact.form.clear"
                    label="Form · Clear Button"
                    route="/v6/contact"
                    singleLine
                    interactive
                    defaultText="Clear"
                  />
                </button>
              </div>
            </form>

            {draft && (
              <div
                role="status"
                className="ds-card border-[var(--accent-signal)] bg-[var(--surface-card)] p-5 space-y-4"
              >
                <div className="flex items-center gap-2 font-medium text-sm">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--accent-signal)]"
                    aria-hidden="true"
                  />
                  <EditableText
                    id="v6.contact.draft.ready"
                    label="Contact Draft · Ready Heading"
                    route="/v6/contact"
                    singleLine
                    defaultText="Your non-clinical inquiry draft is ready."
                  />
                </div>
                <div className="text-xs text-[var(--ink-secondary)] space-y-1">
                  <p>
                    <strong className="text-[var(--ink-primary)]">Focus:</strong>{' '}
                    {draft.topic}
                  </p>
                  <p>
                    <strong className="text-[var(--ink-primary)]">Window:</strong>{' '}
                    {draft.preferredWindow}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={draft.mailtoHref} className="v6-btn-primary">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <EditableText
                      id="v6.contact.draft.open-email"
                      label="Contact Draft · Open Email Button"
                      route="/v6/contact"
                      singleLine
                      interactive
                      defaultText="Open in Email App"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyDraft()}
                    className="v6-btn-secondary"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    {copiedDraft ? (
                      <EditableText
                        id="v6.contact.draft.copied"
                        label="Contact Draft · Copied Label"
                        route="/v6/contact"
                        singleLine
                        interactive
                        defaultText="Copied!"
                      />
                    ) : (
                      <EditableText
                        id="v6.contact.draft.copy"
                        label="Contact Draft · Copy Button"
                        route="/v6/contact"
                        singleLine
                        interactive
                        defaultText="Copy Details"
                      />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Orientation Band */}
      <section className="ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div className="lg:col-span-6 space-y-4 reveal-on-scroll">
            <EditableText
              as="p"
              id="v6.contact.next.eyebrow"
              label="What Happens Next · Eyebrow"
              route="/v6/contact"
              singleLine
              className="font-technical text-xs uppercase tracking-widest font-semibold text-[var(--accent-signal)]"
              defaultText="WHAT HAPPENS NEXT"
            />
            <EditableText
              as="h2"
              id="v6.contact.next.heading"
              label="What Happens Next · Heading"
              route="/v6/contact"
              className="heading-section font-bold"
              defaultText="A 15-minute conversation, zero pressure."
            />
            <EditableText
              as="p"
              id="v6.contact.next.body"
              label="What Happens Next · Body"
              route="/v6/contact"
              className="text-base text-[var(--ink-secondary)] leading-relaxed"
              defaultText="We’ll spend 15 minutes on secure telehealth video or phone talking candidly about what’s bringing you in, answering any questions about fees, superbills, or FAA documentation, and deciding together whether it makes sense to schedule a first 55-minute session."
            />
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/v6/services" className="v6-btn-secondary">
                <EditableText
                  id="v6.contact.next.cta-services"
                  label="What Happens Next · Services CTA"
                  route="/v6/contact"
                  singleLine
                  interactive
                  defaultText="Fees & OON Benefits"
                />
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/v6/aviation-professionals" className="v6-btn-secondary">
                <EditableText
                  id="v6.contact.next.cta-aviation"
                  label="What Happens Next · Aviation CTA"
                  route="/v6/contact"
                  singleLine
                  interactive
                  defaultText="Aviation & FAA FAQs"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 reveal-on-scroll">
            <V6MediaFigure
              media={V6_MEDIA.runway28}
              aspectClassName="aspect-[16/10]"
              showCaption={false}
              route="/v6/contact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
