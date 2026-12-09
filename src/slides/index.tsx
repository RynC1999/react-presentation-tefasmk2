import type { ReactNode } from 'react';
import { slides } from '../content/slides';
import { prompts } from '../content/prompts';
import { speaker } from '../content/speaker';
import { sectionLabels, type Slide } from '../content/types';
import { Bullets, CardGrid, NoteBoxes, Comparison, FlowDiagram, StackLayers, Timeline } from '../components/layouts';
import { DemoBadge, InteractiveBadge, PromptBox, RichText } from '../components/ui';

const Message = ({ s, idx, still }: { s: Slide; idx?: number; still?: boolean }) =>
  s.message ? (
    <div className={'message' + (still ? '' : ' fragment')} data-fragment-index={idx}><RichText text={s.message} /></div>
  ) : null;
const Ask = ({ s }: { s: Slide }) => (s.ask ? <div className="ask fragment">{s.ask}</div> : null);

function Top({ s }: { s: Slide }) {
  return (
    <div className="slide-top">
      <span className="section-label">{sectionLabels[s.section]}</span>
      <span className="badges">
        {s.flags?.includes('demo') && <DemoBadge />}
        {s.flags?.includes('interactive') && <InteractiveBadge />}
      </span>
    </div>
  );
}

const Title = ({ s, sm }: { s: Slide; sm?: boolean }) => (
  <div>
    <h2 className={'slide-title' + (sm ? ' sm' : '')}>{s.title}</h2>
    {s.subtitle && <div className="subtitle">{s.subtitle}</div>}
  </div>
);

function Body({ s }: { s: Slide }): ReactNode {
  switch (s.type) {
    case 'timeline':
      return (
        <>
          <Title s={s} sm />
          <div className={'body' + (s.compact ? ' compact' : '')}>
            <Timeline items={s.timeline!} />
            {s.concept && <div className="note-box fragment" data-fragment-index={s.timeline!.length}><b>Konsep dasar AI</b>{s.concept}</div>}
          </div>
          <Message s={s} idx={s.timeline!.length + 1} />
        </>
      );
    case 'questions':
      return (
        <>
          <Title s={s} sm />
          <div className="q-list">
            {s.questions!.map((q, i) => (
              <div key={q} className="big-q fragment"><span className="num">{i + 1}</span><span>{q}</span></div>
            ))}
          </div>
        </>
      );
    case 'split':
      return (
        <>
          <Title s={s} sm />
          <div className="row">
            <div className="col"><Bullets items={s.points!} fragment /></div>
            <div className="col"><FlowDiagram steps={s.flow!} vertical /></div>
          </div>
          <Message s={s} />
        </>
      );
    case 'cards':
      return <><Title s={s} sm /><CardGrid cards={s.cards!} cols={s.cols} boxed={s.logoBox} compact={s.compact} still={s.still} group={s.cardGroup} />{s.flow && <FlowDiagram steps={s.flow} compact group={s.flowGroup} />}{s.example && <div className="note-box fragment"><b>{s.exampleLabel ?? 'Contoh'}</b>{s.example}</div>}<Ask s={s} /><Message s={s} /></>;
    case 'comparison':
      return (
        <>
          <Title s={s} sm />
          <div className={'body' + (s.compact ? ' compact' : '')}><Comparison data={s.comparison!} />{s.flow && <FlowDiagram steps={s.flow} compact group={s.flowGroup} />}{s.example && <div className="note-box fragment"><b>{s.exampleLabel ?? 'Contoh'}</b>{s.example}</div>}</div>
          <Ask s={s} /><Message s={s} />
        </>
      );
    case 'flowlist':
      return (
        <>
          <Title s={s} sm />
          <FlowDiagram steps={s.flow!} />
          <div className="body"><CardGrid cards={s.points!.map((p) => ({ title: p }))} cols={3} compact group />{s.example && <div className="note-box fragment"><b>{s.exampleLabel ?? 'Contoh'}</b>{s.example}</div>}</div>
          <Message s={s} />
        </>
      );
    case 'flow':
      return (
        <>
          <Title s={s} sm />
          <div className={'body' + (s.compact ? ' compact' : '')}>
            <FlowDiagram steps={s.flow!} compact={s.compact} group={s.flowGroup} />
            {s.cards && <CardGrid cards={s.cards} cols={s.cols ?? 3} compact={s.compact} group={s.cardGroup} />}
            {s.boxes && <NoteBoxes boxes={s.boxes} group={s.boxGroup} />}
          </div>
          <Message s={s} />
        </>
      );
    case 'stack':
      return <><Title s={s} sm /><StackLayers rows={s.stack!} compact={s.compact} />{s.boxes && <NoteBoxes boxes={s.boxes} />}<Message s={s} /></>;
    case 'demo':
      return (
        <>
          <Title s={s} sm />
          <div className="row demo">
            <div className="col">
              {s.points && <Bullets items={s.points} />}
              <PromptBox text={prompts[s.promptKey!]} />
            </div>
            <div className="col">
              <div className="result-box">{s.resultImg ? <img src={s.resultImg} alt="" /> : s.resultHint}</div>
              <ol className="steps">{s.steps!.map((x) => <li key={x} className="fragment">{x}</li>)}</ol>
            </div>
          </div>
          <Message s={s} still />
        </>
      );
    case 'quote':
      return (
        <>
          <Title s={s} sm />
          <div className="body">
            <div className="hero"><span className="hl">Human + AI</span> = Greater Possibilities</div>
            <Bullets items={s.points!} fragment />
          </div>
          <Message s={s} />
        </>
      );
    case 'closing':
      return (
        <div className="closing" style={{ display: 'flex', flexDirection: 'column', gap: 28, flex: 1 }}>
          <h2 className="slide-title">
            {s.headline!.split('|').map((l, i) => <span key={i} className={i ? 'hl' : ''} style={{ display: 'block' }}>{l}</span>)}
          </h2>
          <Bullets items={s.points!} fragment />
          <Ask s={s} />
          <div className="statement fragment">&ldquo;{s.statement}&rdquo;</div>
          <div className="thanks fragment">{s.closingLine}</div>
          {s.finale && <div className="statement fragment">{s.finale}</div>}
        </div>
      );
    default:
      return null;
  }
}

function Cover({ s }: { s: Slide }) {
  return (
    <div className="slide-frame cover">
      <div className="cover-head">
        <h1 className="slide-title"><span>{s.title}</span></h1>
        <div className="subtitle">{s.subtitle}</div>
      </div>
      <div className="info">{s.info}</div>
    </div>
  );
}

function Divider({ s }: { s: Slide }) {
  return (
    <div className="slide-frame divider">
      <span className="div-label">{s.label}</span>
      <h2 className="div-title"><span>{s.title}</span></h2>
    </div>
  );
}

const icons = {
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 7 9-7" /></>,
  github: <path d="M9 19c-4.5 1.5-4.5-2-6-2.5m12 5v-3.5c0-1 .1-1.5-.5-2.200 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.300 4.300 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.300 4.300 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2.200V22" />,
};

function Speaker() {
  return (
    <div className="slide-frame speaker">
      <div className="sp-window">
        <div className="sp-bar">
          <i style={{ background: '#ff5f57' }} /><i style={{ background: '#febc2e' }} /><i style={{ background: '#28c840' }} />
          <span className="sp-file">{speaker.fileName}</span>
        </div>
        <div className="photo"><img src={speaker.photo} alt={speaker.name} /></div>
        <div className="sp-contacts">
          {speaker.contacts.map((c) => (
            <div key={c.icon}>
              <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{icons[c.icon as keyof typeof icons]}</svg></span>
              {c.value}
            </div>
          ))}
        </div>
      </div>
      <div className="sp-left">
        <span className="sp-badge">{speaker.experience}</span>
        <h2 className="sp-name">{speaker.name}</h2>
        <div className="sp-tags">{speaker.tagline.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="sp-role fragment" data-fragment-index="0">{speaker.role}</div>
        <div className="sp-stack fragment" data-fragment-index="1">
          {speaker.stack.map((g) => (
            <div key={g.cat} className="sp-group">
              <span className="sp-cat">{g.cat}</span>
              <div className="sp-logos">
                {g.items.map((c) => (
                  <span key={c.name} className="sp-icon"><img src={c.src} alt={c.name} title={c.name} /></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Chrome = ({ n, total }: { n: number; total: number }) => (
  <>
    <div className="chrome num">{n}/{total}</div>
    <div className="chrome foot-l">BEYOND AI</div>
    <div className="chrome foot-r">TEFA SMK 2 PKU - 2026</div>
  </>
);

export function renderSlides() {
  return slides.map((s, i) => {
    const notes = s.id === '01b' ? speaker.notes : s.notes;
    return (
      <section key={s.id} data-id={s.id}>
        {s.type === 'cover' ? <Cover s={s} /> : s.type === 'divider' ? <Divider s={s} /> : s.type === 'speaker' ? <Speaker /> : (
          <div className="slide-frame"><Top s={s} /><Body s={s} /></div>
        )}
        <Chrome n={i + 1} total={slides.length} />
        {notes && <aside className="notes">{notes}</aside>}
      </section>
    );
  });
}
