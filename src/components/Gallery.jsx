import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { gallery } from '../data/hotel';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const open = index !== null;
  const go = (d) => setIndex((i) => (i + d + gallery.length) % gallery.length);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('menu-open');
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="A Glimpse Inside" />
        <div className="gallery-grid">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 4) * 80} className={`g-item g-${i}`}>
              <button onClick={() => setIndex(i)} aria-label={`Open photo ${i + 1}`}>
                <img src={src.replace('w=1200', 'w=700')} alt="" loading="lazy" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <div className="lightbox" onClick={() => setIndex(null)} data-lenis-prevent>
          <button className="lb-close" aria-label="Close"><X size={28} /></button>
          <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous"><ChevronLeft size={32} /></button>
          <img src={gallery[index]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next"><ChevronRight size={32} /></button>
        </div>
      )}
    </section>
  );
}
