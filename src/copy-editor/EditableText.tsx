import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ClipboardEvent,
  type DragEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Pencil } from 'lucide-react';
import { useCopyEditor } from './context';

export type EditableTag =
  | 'span'
  | 'p'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'dt'
  | 'dd'
  | 'div'
  | 'li'
  | 'blockquote'
  | 'figcaption';

export interface EditableTextProps {
  id: string;
  defaultText: string;
  label: string;
  route?: string;
  as?: EditableTag;
  className?: string;
  style?: CSSProperties;
  singleLine?: boolean;
  interactive?: boolean;
  richFallback?: ReactNode;
  htmlId?: string;
  dataHeroEnter?: boolean;
  dataScrollReveal?: boolean;
  dataBlurReveal?: boolean;
}

function detectPlaintextOnlySupport(): boolean {
  if (typeof document === 'undefined') return false;
  const probe = document.createElement('div');
  probe.setAttribute('contenteditable', 'plaintext-only');
  return probe.contentEditable === 'plaintext-only';
}

let cachedPlaintextSupport: boolean | undefined;

function getEditableAttrValue(): 'plaintext-only' | 'true' {
  if (cachedPlaintextSupport === undefined) {
    cachedPlaintextSupport = detectPlaintextOnlySupport();
  }
  return cachedPlaintextSupport ? 'plaintext-only' : 'true';
}

function insertPlainTextAtSelection(text: string): void {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;
  const range = selection.getRangeAt(0);
  range.deleteContents();
  const node = document.createTextNode(text);
  range.insertNode(node);
  range.setStartAfter(node);
  range.collapse(true);
  selection.removeAllRanges();
  selection.addRange(range);
}

export function EditableText({
  id,
  defaultText,
  label,
  route,
  as: Tag = 'span',
  className,
  style,
  singleLine = false,
  interactive = false,
  richFallback,
  htmlId,
  dataHeroEnter = false,
  dataScrollReveal = false,
  dataBlurReveal = false,
}: EditableTextProps) {
  const {
    variantId,
    isEditMode,
    activeSession,
    registerNode,
    getValue,
    startEditing,
    updateDraft,
    commitEdit,
    cancelActiveEdit,
    undo,
    redo,
  } = useCopyEditor();

  const resolvedRoute = route ?? `/${variantId}`;
  const instanceId = useId();
  const textRef = useRef<HTMLSpanElement>(null);
  const wasEditingRef = useRef(false);

  useEffect(() => {
    registerNode({ id, label, route: resolvedRoute, defaultText });
  }, [id, label, resolvedRoute, defaultText, registerNode]);

  const value = getValue(id, defaultText);
  const modified = value !== defaultText;
  const isThisEditing = activeSession?.instanceId === instanceId;

  // Imperatively manage textContent + focus when entering edit mode to prevent caret resets
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;

    if (isThisEditing && !wasEditingRef.current) {
      el.textContent = activeSession.valueAtFocus;
      el.focus({ preventScroll: true });
      try {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(el);
          range.collapse(false);
          selection.removeAllRanges();
          selection.addRange(range);
        }
      } catch {
        // Ignore selection errors
      }
    }
    wasEditingRef.current = isThisEditing;
  }, [isThisEditing, activeSession?.valueAtFocus]);

  const activateEditor = (event?: MouseEvent | KeyboardEvent) => {
    if (!isEditMode) return;
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const el = textRef.current;
    if (!el) return;
    const currentText = getValue(id, defaultText);
    startEditing({
      id,
      instanceId,
      label,
      route: resolvedRoute,
      original: defaultText,
      valueAtFocus: currentText,
      element: el,
      singleLine,
    });
  };

  const handleTextClick = (event: MouseEvent<HTMLSpanElement>) => {
    if (!isEditMode) return;
    if (isThisEditing) {
      if (interactive) {
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }
    if (!interactive) {
      activateEditor(event);
    }
  };

  const handlePencilMouseDown = (event: MouseEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handlePencilClick = (event: MouseEvent<HTMLSpanElement>) => {
    activateEditor(event);
  };

  const handlePencilKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      activateEditor(event);
    }
  };

  const handleInput = () => {
    const el = textRef.current;
    if (!el) return;
    const raw = el.textContent ?? '';
    const next = singleLine ? raw.replace(/[\r\n]+/g, ' ') : raw;
    updateDraft(id, next);
  };

  const handlePaste = (event: ClipboardEvent<HTMLSpanElement>) => {
    event.preventDefault();
    const raw = event.clipboardData.getData('text/plain');
    const clean = singleLine ? raw.replace(/[\r\n]+/g, ' ') : raw;
    insertPlainTextAtSelection(clean);
    handleInput();
  };

  const handleDrop = (event: DragEvent<HTMLSpanElement>) => {
    event.preventDefault();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (!isThisEditing) return;

    const isMod = event.metaKey || event.ctrlKey;
    const lowerKey = event.key.toLowerCase();

    if (isMod && (lowerKey === 'b' || lowerKey === 'i' || lowerKey === 'u')) {
      event.preventDefault();
      return;
    }

    if (isMod && lowerKey === 'z') {
      event.preventDefault();
      event.stopPropagation();
      if (event.shiftKey) redo(id);
      else undo(id);
      return;
    }

    if (isMod && lowerKey === 'y') {
      event.preventDefault();
      event.stopPropagation();
      redo(id);
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      cancelActiveEdit();
      return;
    }

    if (event.key === 'Enter' && (singleLine || isMod)) {
      event.preventDefault();
      event.stopPropagation();
      textRef.current?.blur();
      return;
    }

    if (interactive && event.key === ' ') {
      event.stopPropagation();
    }
  };

  const handleBlur = (event: FocusEvent<HTMLSpanElement>) => {
    if (!isThisEditing) return;
    const related = event.relatedTarget as HTMLElement | null;
    if (related?.closest?.('[data-copy-toolbar]')) {
      return;
    }
    const raw = event.currentTarget.textContent ?? '';
    const finalText = singleLine ? raw.replace(/[\r\n]+/g, ' ') : raw;
    commitEdit(id, finalText, { id, label, route: resolvedRoute, defaultText }, instanceId);
  };

  const motionAttrs: Record<string, string> = {};
  if (dataHeroEnter) motionAttrs['data-hero-enter'] = '';
  if (dataScrollReveal) motionAttrs['data-scroll-reveal'] = '';
  if (dataBlurReveal) motionAttrs['data-blur-reveal'] = '';

  if (!isEditMode) {
    return (
      <Tag id={htmlId} className={className} style={style} {...motionAttrs}>
        {!modified && richFallback !== undefined ? richFallback : value}
      </Tag>
    );
  }

  return (
    <Tag
      id={htmlId}
      className={className}
      style={style}
      {...motionAttrs}
      data-copy-id={id}
      data-copy-editable=""
      data-copy-modified={modified ? 'true' : undefined}
      data-copy-editing={isThisEditing ? 'true' : undefined}
      data-copy-interactive={interactive ? 'true' : undefined}
    >
      <span
        ref={textRef}
        className="copy-text"
        contentEditable={isThisEditing ? getEditableAttrValue() : undefined}
        suppressContentEditableWarning
        spellCheck={isThisEditing}
        onClick={handleTextClick}
        onInput={isThisEditing ? handleInput : undefined}
        onPaste={isThisEditing ? handlePaste : undefined}
        onDrop={isThisEditing ? handleDrop : undefined}
        onKeyDown={isThisEditing ? handleKeyDown : undefined}
        onBlur={isThisEditing ? handleBlur : undefined}
      >
        {isThisEditing ? null : value}
      </span>
      {!isThisEditing && (
        <span
          role="button"
          tabIndex={0}
          aria-label={`Edit ${label}`}
          title={`Edit ${label}`}
          className="copy-pencil"
          onMouseDown={handlePencilMouseDown}
          onClick={handlePencilClick}
          onKeyDown={handlePencilKeyDown}
        >
          <Pencil className="copy-pencil-icon" aria-hidden="true" />
        </span>
      )}
    </Tag>
  );
}
