import type { Card, Comparison as Cmp, StackRow, TimelineItem } from '../../content/types';

export const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <div className="timeline">
    {items.map((t, i) => (
      <div key={t.label} className={'tl-item fragment' + (t.label === 'Next' ? ' next' : '')} data-fragment-index={i}>
        <div className="tl-label">{t.label}</div>
        {t.code && <div className="tl-img tl-code"><pre>{t.code}</pre></div>}
        {t.img && <div className="tl-img"><img src={t.img} alt={t.desc ?? t.label} style={{ objectPosition: t.imgPos, objectFit: t.imgFit }} /></div>}
        {t.desc && <div className="tl-desc">{t.desc}</div>}
        {t.sub && <div className="tl-sub">{t.sub}</div>}
      </div>
    ))}
  </div>
);

export const CardGrid = ({ cards, cols = 3, boxed, compact, still, group }: { cards: Card[]; cols?: 2 | 3 | 4 | 5; boxed?: boolean; compact?: boolean; still?: boolean; group?: boolean }) => (
  <div className={`cards c${cols}` + (boxed ? ' boxed' : '') + (compact ? ' compact' : '') + (group ? ' fragment' : '')}>
    {cards.map((c) => (
      <div key={c.title} className={'card' + (still || group ? '' : ' fragment')}>
        {c.logo && (boxed
          ? <div className="logo-box"><img src={c.logo} alt={c.title} /></div>
          : <img className="card-logo" src={c.logo} alt="" />)}
        {c.tag && <span className="tag">{c.tag}</span>}
        <h3>{c.title}</h3>
        {c.desc && <p>{c.desc}</p>}
        {c.items && <ul className="card-list">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>}
      </div>
    ))}
  </div>
);

export const FlowDiagram = ({ steps, compact, vertical, group }: { steps: { label: string; sub?: string }[]; compact?: boolean; vertical?: boolean; group?: boolean }) => (
  <div className={'flow' + (compact ? ' compact' : '') + (vertical ? ' vertical' : '') + (group ? ' fragment' : '')}>
    {steps.map((s, i) => (
      <div key={s.label} className={'flow-unit' + (group ? '' : ' fragment')}>
        {i > 0 && <span className="flow-arrow">{vertical ? '↓' : '→'}</span>}
        <div className="flow-step">{s.label}{s.sub && <small>{s.sub}</small>}</div>
      </div>
    ))}
  </div>
);

export const Comparison = ({ data }: { data: Cmp }) => (
  <div className="compare">
    {(['left', 'right'] as const).map((k) => (
      <div key={k} className={'cmp-col fragment ' + k}>
        <h3>{data[k].title}</h3>
        <ul className="bullets">{data[k].items.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    ))}
  </div>
);

export const StackLayers = ({ rows, compact }: { rows: StackRow[]; compact?: boolean }) => (
  <div className={'stack' + (compact ? ' compact' : '')}>
    {rows.map((r) => (
      <div key={r.category} className="stack-row fragment">
        <span className="cat">{r.category}</span>
        <span className="ex">
          {r.icons && <span className="ex-icons">{r.icons.map((ic) => <img key={ic} className="ex-icon" src={ic} alt="" />)}</span>}
          <span className="ex-text">{r.examples}</span>
        </span>
        <span className="fn">{r.fn}</span>
      </div>
    ))}
  </div>
);

export const NoteBoxes = ({ boxes, group }: { boxes: { label: string; text: string }[]; group?: boolean }) => (
  <div className={'note-row' + (group ? ' fragment' : '')}>
    {boxes.map((b) => <div key={b.label} className="note-box"><b>{b.label}</b>{b.text}</div>)}
  </div>
);

export const Bullets = ({ items, fragment }: { items: string[]; fragment?: boolean }) => (
  <ul className="bullets">
    {items.map((x) => <li key={x} className={fragment ? 'fragment' : undefined}>{x}</li>)}
  </ul>
);

export const NeuralBg = () => (
  <svg className="net" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
    {Array.from({ length: 28 }).map((_, i) => {
      const x = (i * 197) % 780 + 10, y = (i * 313) % 780 + 10;
      const x2 = ((i + 5) * 197) % 780 + 10, y2 = ((i + 5) * 313) % 780 + 10;
      return (
        <g key={i}>
          <line x1={x} y1={y} x2={x2} y2={y2} stroke="#0B1220" strokeWidth="3" />
          <circle cx={x} cy={y} r={i % 4 === 0 ? 7 : 4} fill={['#20C5D8','#FFD93D','#FF7EB6'][i % 3]} stroke="#0B1220" strokeWidth="3" />
        </g>
      );
    })}
  </svg>
);
