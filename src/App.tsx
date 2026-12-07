import { useEffect, useRef } from 'react';
import Reveal from 'reveal.js';
import RevealNotes from 'reveal.js/plugin/notes';
import { renderSlides } from './slides';

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const deck = new Reveal(ref.current!, {
      width: 1920, height: 1080, margin: 0.04,
      controls: true, progress: true, slideNumber: false,
      hash: true, transition: 'fade', backgroundTransition: 'fade',
      overview: true, keyboard: true, center: false,
      plugins: [RevealNotes],
    });
    deck.initialize();
    return () => { try { deck.destroy(); } catch { /* noop */ } };
  }, []);
  return (
    <div className="reveal" ref={ref} style={{ width: '100vw', height: '100vh' }}>
      <div className="slides">{renderSlides()}</div>
    </div>
  );
}
