'use client';
import { useEffect, useRef, useState } from 'react';
import { stories } from '@/lib/stories';
import Icon from './Icon';
import { calm } from './motion';

/* Patient stories: in a new order on each visit, sliding sideways */
export default function Stories() {
  const list = useRef(null);
  const [order, setOrder] = useState(stories);
  const [ends, setEnds] = useState({ start: true, end: false });

  const check = () => {
    const el = list.current;
    setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
  };
  useEffect(() => {
    const mixed = [...stories];
    for (let i = mixed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }
    setOrder(mixed);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  /* The browser follows the card it was showing; after the shuffle, start from the first one */
  useEffect(() => {
    list.current.scrollLeft = 0;
    check();
  }, [order]);
  const slide = (way) => {
    const el = list.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const many = Math.max(1, Math.floor(el.clientWidth / step));
    el.scrollBy({ left: way * many * step, behavior: calm() ? 'auto' : 'smooth' });
  };

  return (
    <section className="voices">
      <div className="wrap">
        <div className="voices-head">
          <h2>In their own words</h2>
          {stories.length > 1 && (
            <div className="voices-move">
              <button type="button" aria-label="Previous stories" disabled={ends.start} onClick={() => slide(-1)}><Icon name="back" /></button>
              <button type="button" aria-label="More stories" disabled={ends.end} onClick={() => slide(1)}><Icon name="next" /></button>
            </div>
          )}
        </div>
        <ul id="stories" ref={list} tabIndex={0} aria-label="Patient stories" onScroll={check}>
          {order.map((s) => (
            <li className="voice" key={s.title}>
              <Icon name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className="by"><strong>{s.name || s.treatment}</strong><span>{s.city}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
