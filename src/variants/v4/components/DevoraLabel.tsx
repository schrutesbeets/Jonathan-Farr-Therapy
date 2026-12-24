import { EditableText } from '../../../copy-editor/EditableText';

interface DevoraLabelProps {
  text: string;
  tone?: 'light' | 'dark';
  align?: 'start' | 'center';
  copyId?: string;
  copyLabel?: string;
  copyRoute?: string;
}

export function DevoraLabel({
  text,
  tone = 'light',
  align = 'start',
  copyId,
  copyLabel,
  copyRoute,
}: DevoraLabelProps) {
  return (
    <div
      className={`devora-label ${tone === 'dark' ? 'is-dark' : ''} ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      <span className="devora-label-dot" aria-hidden="true" />
      {copyId ? (
        <EditableText
          id={copyId}
          label={copyLabel ?? text}
          route={copyRoute}
          singleLine
          defaultText={text}
        />
      ) : (
        <span>{text}</span>
      )}
    </div>
  );
}
