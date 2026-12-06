interface DevoraLabelProps {
  text: string;
  tone?: 'light' | 'dark';
  align?: 'start' | 'center';
}

export function DevoraLabel({
  text,
  tone = 'light',
  align = 'start',
}: DevoraLabelProps) {
  return (
    <div
      className={`devora-label ${tone === 'dark' ? 'is-dark' : ''} ${
        align === 'center' ? 'justify-center' : ''
      }`}
    >
      <span className="devora-label-dot" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
