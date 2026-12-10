'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Visual } from '../visual';

export default function Gallery({ categories, portfolio, label = 'portfolio' }) {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(0);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const entries = filter === 'All' ? portfolio : portfolio.filter((item) => item.category === filter);
  const active = entries[index];
  const move = (amount) => setIndex((current) => (current + amount + entries.length) % entries.length);

  if (!portfolio.length) {
    return <div className="gallery-grid empty-gallery">
      {categories.map((category) => <Visual key={category} label={`${category} · development placeholder`} />)}
    </div>;
  }

  return <>
    <div className="filters" role="group" aria-label={`Filter ${label}`}>
      {['All', ...categories].map((category) => <button key={category} type="button" aria-pressed={filter === category} onClick={() => {
        setIndex(0);
        setFilter(category);
      }}>{category}</button>)}
    </div>
    <div className="gallery-grid">
      {entries.map((item, position) => <button type="button" className="gallery-item" key={item.src} aria-label={`View ${item.title}`} onClick={(event) => {
        trigger.current = event.currentTarget;
        setIndex(position);
        dialog.current.showModal();
      }}><Visual photo={item} sizes="(max-width: 700px) 100vw, 33vw" /><span>{item.title}</span></button>)}
    </div>
    {!entries.length && <p role="status">No photos in this category yet.</p>}
    <dialog className="lightbox" ref={dialog} aria-label={`Photo from ${label}`} onClose={() => trigger.current?.focus()} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    }}>
      <button type="button" className="lightbox-close" aria-label="Close photo" onClick={() => dialog.current.close()}><X /></button>
      {active && <><Visual photo={active} sizes="90vw" /><p aria-live="polite">{active.title} · {index + 1} of {entries.length}{active.credit && ` · Photo by ${active.credit} on Pexels`}</p></>}
      {entries.length > 1 && <div className="lightbox-controls">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
        <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
      </div>}
    </dialog>
  </>;
}
