import type { ReactNode } from 'react';

export const DemoBadge = () => <span className="badge demo">DEMO</span>;
export const InteractiveBadge = () => <span className="badge interactive">INTERACTIVE</span>;
export const LogoPlaceholder = () => <div className="logo-ph">LOGO<br />PLACEHOLDER</div>;

export function PromptBox({ label = 'PROMPT', text }: { label?: string; text: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div className="prompt-label">{label}</div>
      <div className="prompt-box">{text}</div>
    </div>
  );
}

export function RichText({ text }: { text: string }): ReactNode {
  return text.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
}
