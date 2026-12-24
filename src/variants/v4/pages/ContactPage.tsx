import { useEffect, useRef, useState, type FormEvent } from 'react';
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
import { PRACTICE_CONFIG } from '../data/siteContent';
import { DevoraLabel } from '../components/DevoraLabel';
import { assetUrl } from '../../../lib/assetUrl';
import { EditableText } from '../../../copy-editor/EditableText';

interface ContactDraft {
  name: string;
  email: string;
  topic: string;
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
  const [preferredWindow, setPreferredWindow] = useState('');
  const [message, setMessage] = useState('');
  const [ackPrivacy, setAckPrivacy] = useState(false);
  const [draft, setDraft] = useState<ContactDraft | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  // Sync aria-invalid, dynamic aria-describedby, polite live announcements, and
  // :user-invalid fallback for browsers lacking native :user-invalid support.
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
    <div className="overflow-x-clip">
      {/* SECTION 1 — White Linen Contact Split (Devora contact-v1.html rhythm) */}
      <section className="devora-band-linen ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-start">
          {/* Left Column: Headline, Direct Scheduling & Contact Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div data-blur-reveal="">
                <DevoraLabel
                  text={`Accepting New Clients · ${PRACTICE_CONFIG.availability}`}
                  copyId="v4.contact.hero.eyebrow"
                  copyLabel="Contact Hero · Eyebrow"
                  copyRoute="/v4/contact"
                />
              </div>
              <EditableText
                as="h1"
                id="v4.contact.hero.title"
                label="Contact Hero · Headline"
                route="/v4/contact"
                dataBlurReveal
                className="devora-h1 text-[var(--devora-ink)]"
                defaultText="Let’s talk."
              />
              <EditableText
                as="p"
                id="v4.contact.hero.body"
                label="Contact Hero · Body"
                route="/v4/contact"
                dataBlurReveal
                className="text-base sm:text-lg text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="Schedule a free, 15-minute consultation to talk through what brought you here and make sure we’re the right fit."
              />
            </div>

            <div
              data-blur-reveal=""
              className="ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-6 space-y-4"
            >
              <div className="flex items-center gap-2 devora-meta text-xs uppercase font-semibold text-[var(--devora-umber)]">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <EditableText id="v4.contact.direct.eyebrow" label="Contact Direct · Eyebrow" route="/v4/contact" singleLine defaultText="Direct Scheduling Paths" />
              </div>
              <EditableText
                as="p"
                id="v4.contact.direct.body"
                label="Contact Direct · Body"
                route="/v4/contact"
                className="text-sm text-[var(--devora-ink-muted)] leading-relaxed"
                defaultText="Visit my TherapyFinder profile and click “Request Intro Call” to grab a 15-minute slot directly on my calendar, or use SimplePractice for alternate Monday–Thursday availability."
                richFallback={
                  <>
                    Visit my TherapyFinder profile and click{' '}
                    <strong className="text-[var(--devora-ink)]">
                      “Request Intro Call”
                    </strong>{' '}
                    to grab a 15-minute slot directly on my calendar, or use
                    SimplePractice for alternate Monday–Thursday availability.
                  </>
                }
              />
              <div className="flex flex-wrap gap-3">
                <a
                  href={PRACTICE_CONFIG.introCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="devora-btn-primary"
                >
                  <EditableText id="v4.contact.direct.cta-primary" label="Contact Direct · Calendar Button" route="/v4/contact" singleLine interactive defaultText="TherapyFinder Calendar" />
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PRACTICE_CONFIG.contactWidgetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="devora-btn-outline-dark"
                >
                  <EditableText id="v4.contact.direct.cta-alt" label="Contact Direct · Alternate Time Button" route="/v4/contact" singleLine interactive defaultText="Alternate Time" />
                </a>
                <a
                  href={PRACTICE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="devora-btn-outline-dark"
                >
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <EditableText id="v4.contact.direct.cta-portal" label="Contact Direct · Portal Button" route="/v4/contact" singleLine interactive defaultText="Client Portal" />
                </a>
              </div>
            </div>

            <div
              data-blur-reveal=""
              className="ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-6 space-y-4"
            >
              <EditableText
                as="p"
                id="v4.contact.phone-email.heading"
                label="Contact · Phone & Email Heading"
                route="/v4/contact"
                singleLine
                className="devora-meta text-xs uppercase font-semibold text-[var(--devora-umber)]"
                defaultText="Phone & Email"
              />
              <div className="space-y-2.5 text-base text-[var(--devora-ink)]">
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[var(--devora-umber)]" aria-hidden="true" />
                  <a
                    href={PRACTICE_CONFIG.phoneHref}
                    className="font-medium underline underline-offset-4 hover:text-[var(--devora-umber)]"
                  >
                    <EditableText id="v4.contact.phone" label="Contact · Phone" route="/v4/contact" singleLine interactive defaultText={PRACTICE_CONFIG.phone} />
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 shrink-0 text-[var(--devora-umber)]" aria-hidden="true" />
                  <a
                    href={`mailto:${PRACTICE_CONFIG.email}`}
                    className="font-medium underline underline-offset-4 hover:text-[var(--devora-umber)] break-words"
                  >
                    <EditableText
                      id="v4.contact.email"
                      label="Contact · Email"
                      route="/v4/contact"
                      singleLine
                      interactive
                      defaultText={PRACTICE_CONFIG.email}
                      richFallback={<>jonathan@<wbr />jonathanfarrtherapy.com</>}
                    />
                  </a>
                </p>
              </div>
              <EditableText
                as="p"
                id="v4.contact.hipaa"
                label="Contact · HIPAA Notice"
                route="/v4/contact"
                className="text-xs text-[var(--devora-ink-muted)] border border-[var(--devora-border)] bg-[var(--devora-linen)] p-3.5 rounded-lg leading-relaxed"
                defaultText="Note: When texting or emailing me, be sure to leave out sensitive information or clinical details. Standard texting and email aren’t secure to HIPAA standards."
                richFallback={
                  <>
                    <strong className="text-[var(--devora-ink)]">Note:</strong>{' '}
                    When texting or emailing me, be sure to leave out sensitive
                    information or clinical details. Standard texting and email
                    aren’t secure to HIPAA standards.
                  </>
                }
              />
            </div>
          </div>

          {/* Right Column: Accessible .ds-form Non-Clinical Inquiry Card */}
          <div
            data-blur-reveal=""
            className="lg:col-span-7 ds-card border-[var(--devora-border)] bg-[var(--devora-white)] p-6 sm:p-10 space-y-6"
          >
            <div className="space-y-2">
              <EditableText
                as="p"
                id="v4.contact.form.eyebrow"
                label="Contact Form · Eyebrow"
                route="/v4/contact"
                singleLine
                className="devora-meta text-xs uppercase font-semibold text-[var(--devora-umber)]"
                defaultText="Non-Clinical Consultation Draft"
              />
              <EditableText
                as="h2"
                id="v4.contact.form.heading"
                label="Contact Form · Heading"
                route="/v4/contact"
                className="devora-h3 text-[var(--devora-ink)]"
                defaultText="Send an Availability Note"
              />
              <EditableText
                as="p"
                id="v4.contact.form.intro"
                label="Contact Form · Intro"
                route="/v4/contact"
                className="text-sm text-[var(--devora-ink-muted)]"
                defaultText="Prepare a brief scheduling message (kept local until you choose to open your email app)."
              />
            </div>

            <div
              ref={announcerRef}
              aria-live="polite"
              className="devora-visually-hidden"
            />

            <form
              ref={formRef}
              className="ds-form"
              onSubmit={handleSubmit}
              onReset={() => {
                setName('');
                setEmail('');
                setTopic('');
                setPreferredWindow('');
                setMessage('');
                setAckPrivacy(false);
                setDraft(null);
                setCopiedDraft(false);
              }}
            >
              <div className="ds-field-group">
                <label htmlFor="v4-contact-name" className="ds-field-label">
                  <EditableText id="v4.contact.form.name.label" label="Form · Name Label" route="/v4/contact" singleLine interactive defaultText="Your Name" />
                </label>
                <EditableText id="v4.contact.form.name.hint" label="Form · Name Hint" route="/v4/contact" singleLine htmlId="v4-name-hint" className="devora-field-hint" defaultText="First name or initials are completely fine." />
                <input
                  id="v4-contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Rivera"
                  aria-describedby="v4-name-hint"
                  data-error="v4-name-error"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="ds-field-input"
                />
                <div id="v4-name-error" className="devora-error-msg">
                  <span className="devora-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText id="v4.contact.form.name.error" label="Form · Name Error" route="/v4/contact" singleLine defaultText="Please enter your name or preferred initials." />
                </div>
              </div>

              <div className="ds-field-group">
                <label htmlFor="v4-contact-email" className="ds-field-label">
                  <EditableText id="v4.contact.form.email.label" label="Form · Email Label" route="/v4/contact" singleLine interactive defaultText="Email Address" />
                </label>
                <EditableText id="v4.contact.form.email.hint" label="Form · Email Hint" route="/v4/contact" singleLine htmlId="v4-email-hint" className="devora-field-hint" defaultText="Format: you@example.com" />
                <input
                  id="v4-contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-describedby="v4-email-hint"
                  data-error="v4-email-error"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ds-field-input"
                />
                <div id="v4-email-error" className="devora-error-msg">
                  <span className="devora-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText id="v4.contact.form.email.error" label="Form · Email Error" route="/v4/contact" singleLine defaultText="Enter an email address in the format you@example.com." />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="ds-field-group">
                  <label htmlFor="v4-contact-topic" className="ds-field-label">
                    <EditableText id="v4.contact.form.topic.label" label="Form · Topic Label" route="/v4/contact" singleLine interactive defaultText="What Brings You Here" />
                  </label>
                  <EditableText id="v4.contact.form.topic.hint" label="Form · Topic Hint" route="/v4/contact" singleLine htmlId="v4-topic-hint" className="devora-field-hint" defaultText="Choose the closest fit." />
                  <select
                    id="v4-contact-topic"
                    name="topic"
                    required
                    aria-describedby="v4-topic-hint"
                    data-error="v4-topic-error"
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
                  <div id="v4-topic-error" className="devora-error-msg">
                    <span className="devora-error-badge" role="img" aria-label="Error">
                      !
                    </span>
                    <EditableText id="v4.contact.form.topic.error" label="Form · Topic Error" route="/v4/contact" singleLine defaultText="Please select a focus area from the list." />
                  </div>
                </div>

                <div className="ds-field-group">
                  <label htmlFor="v4-contact-window" className="ds-field-label">
                    <EditableText id="v4.contact.form.window.label" label="Form · Window Label" route="/v4/contact" singleLine interactive defaultText="Preferred Mon–Thu Window" />
                  </label>
                  <EditableText id="v4.contact.form.window.hint" label="Form · Window Hint" route="/v4/contact" singleLine htmlId="v4-window-hint" className="devora-field-hint" defaultText="Optional Eastern Time preference." />
                  <input
                    id="v4-contact-window"
                    name="preferredWindow"
                    type="text"
                    placeholder="e.g., Tue or Thu mornings"
                    aria-describedby="v4-window-hint"
                    value={preferredWindow}
                    onChange={(e) => setPreferredWindow(e.target.value)}
                    className="ds-field-input"
                  />
                </div>
              </div>

              <div className="ds-field-group">
                <label htmlFor="v4-contact-message" className="ds-field-label">
                  <EditableText id="v4.contact.form.message.label" label="Form · Message Label" route="/v4/contact" singleLine interactive defaultText="Brief Logistics Note (Optional)" />
                </label>
                <EditableText id="v4.contact.form.message.hint" label="Form · Message Hint" route="/v4/contact" htmlId="v4-message-hint" className="devora-field-hint" defaultText="Keep this high-level—avoid medical, diagnostic, or personal clinical details." />
                <textarea
                  id="v4-contact-message"
                  name="message"
                  rows={3}
                  placeholder="Best days/times for a 15-minute intro call..."
                  aria-describedby="v4-message-hint"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="ds-field-input"
                />
              </div>

              <div className="ds-field-group">
                <label className="ds-form-check-label">
                  <input
                    id="v4-contact-ack"
                    type="checkbox"
                    required
                    data-error="v4-ack-error"
                    checked={ackPrivacy}
                    onChange={(e) => setAckPrivacy(e.target.checked)}
                  />
                  <EditableText
                    id="v4.contact.form.ack.label"
                    label="Form · Privacy Consent Label"
                    route="/v4/contact"
                    interactive
                    defaultText="I understand standard email is not HIPAA-encrypted and I have left out sensitive clinical details."
                  />
                </label>
                <div id="v4-ack-error" className="devora-error-msg">
                  <span className="devora-error-badge" role="img" aria-label="Error">
                    !
                  </span>
                  <EditableText id="v4.contact.form.ack.error" label="Form · Privacy Consent Error" route="/v4/contact" singleLine defaultText="Please confirm you have omitted sensitive clinical details." />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button type="submit" className="devora-btn-primary">
                  <EditableText id="v4.contact.form.submit" label="Form · Submit Button" route="/v4/contact" singleLine interactive defaultText="Prepare Email Inquiry" />
                </button>
                <button type="reset" className="devora-btn-outline-dark">
                  <EditableText id="v4.contact.form.reset" label="Form · Clear Button" route="/v4/contact" singleLine interactive defaultText="Clear" />
                </button>
              </div>
            </form>

            {draft && (
              <div
                role="status"
                className="ds-card border-[var(--devora-border-strong)] bg-[var(--devora-linen)] p-5 space-y-4 text-[var(--devora-ink)]"
              >
                <div className="flex items-center gap-2 font-medium text-sm">
                  <CheckCircle2
                    className="w-4 h-4 text-[var(--devora-umber)]"
                    aria-hidden="true"
                  />
                  <span>Your non-clinical inquiry draft is ready.</span>
                </div>
                <div className="text-xs text-[var(--devora-ink-muted)] space-y-1">
                  <p>
                    <strong className="text-[var(--devora-ink)]">Focus:</strong>{' '}
                    {draft.topic}
                  </p>
                  <p>
                    <strong className="text-[var(--devora-ink)]">Window:</strong>{' '}
                    {draft.preferredWindow}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={draft.mailtoHref} className="devora-btn-primary">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyDraft()}
                    className="devora-btn-outline-dark"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copiedDraft ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2 — White Quick Orientation Band */}
      <section className="devora-band-white ds-section">
        <div className="ds-container grid grid-cols-1 lg:grid-cols-12 ds-grid-gap items-center">
          <div data-scroll-reveal="" className="lg:col-span-6 space-y-4">
            <DevoraLabel
              text="What Happens Next"
              copyId="v4.contact.next.eyebrow"
              copyLabel="Contact Next · Eyebrow"
              copyRoute="/v4/contact"
            />
            <EditableText
              as="h2"
              id="v4.contact.next.heading"
              label="Contact Next · Heading"
              route="/v4/contact"
              className="devora-h2 text-[var(--devora-ink)]"
              defaultText="A 15-minute conversation, zero pressure."
            />
            <EditableText
              as="p"
              id="v4.contact.next.body"
              label="Contact Next · Body"
              route="/v4/contact"
              className="text-base text-[var(--devora-ink-muted)] leading-relaxed"
              defaultText="We’ll spend 15 minutes on video or phone talking candidly about what’s bringing you in, answering any questions about fees, superbills, or FAA documentation, and deciding together whether it makes sense to schedule a first 55-minute session."
            />
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/v4/services" className="devora-btn-outline-dark">
                <EditableText id="v4.contact.next.cta-services" label="Contact Next · Services CTA" route="/v4/contact" singleLine interactive defaultText="Fees & OON Benefits" />
                <ArrowRight className="w-4 h-4 devora-icon-arrow-right" aria-hidden="true" />
              </Link>
              <Link
                to="/v4/aviation-professionals"
                className="devora-btn-outline-dark"
              >
                <EditableText id="v4.contact.next.cta-aviation" label="Contact Next · Aviation CTA" route="/v4/contact" singleLine interactive defaultText="Aviation & FAA FAQs" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure
              data-image-reveal=""
              className="overflow-hidden ds-media-frame border border-[var(--devora-border)] bg-[var(--devora-navy-deep)]"
            >
              <img
                src={assetUrl('media/runway-28.jpg')}
                alt="Runway 28 stretching toward the horizon at twilight"
                width={1600}
                height={1044}
                loading="lazy"
                className="w-full h-auto aspect-[16/10] object-cover"
              />
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
