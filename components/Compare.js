'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { pairs } from '@/lib/pairs';
import { onArrival } from './motion';

/* Before and after: drag, tap or use the arrow keys */
export default function Compare({ id, caption = false, sizes = '(max-width: 45rem) 46vw, 23rem' }) {
  const { size: [width, height], alt, caption: words } = pairs[id];
  const stage = useRef(null);
  const range = useRef(null);
  const dragging = useRef(false);

  const slide = (v) => {
    const el = stage.current;
    if (!el) return;
    el.style.setProperty('--at', `${v}%`);
    el.classList.toggle('is-all-after', v < 38);
    el.classList.toggle('is-all-before', v > 66);
  };
  /* Follow a finger directly, so sideways drags feel immediate */
  const drag = (e) => {
    const box = stage.current.getBoundingClientRect();
    range.current.value = Math.max(0, Math.min(100, ((e.clientX - box.left) / box.width) * 100));
    slide(Number(range.current.value));
  };

  /* One small sweep on arrival shows that it moves */
  useEffect(() => {
    let frame;
    const stop = onArrival(stage.current, () => {
      const from = performance.now();
      const sweep = (now) => {
        const t = Math.min(1, (now - from) / 1300);
        if (Number(range.current?.value) !== 50) return; /* the visitor has taken over */
        slide(t < 1 ? 50 + Math.sin(t * Math.PI * 2) * 28 * (1 - t * 0.3) : 50);
        if (t < 1) frame = requestAnimationFrame(sweep);
      };
      frame = requestAnimationFrame(sweep);
    });
    return () => { stop?.(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <figure className="compare">
      <div className="compare-stage" ref={stage}>
        <Image src={`/img/result-${id}-after.jpg`} width={width} height={height} sizes={sizes} alt={alt} />
        <Image className="compare-before" src={`/img/result-${id}-before.jpg`} width={width} height={height} sizes={sizes} alt="" />
        <span className="tag tag-before">Before</span><span className="tag tag-after">After</span>
        <span className="handle" aria-hidden="true" />
        <input
          type="range" min="0" max="100" defaultValue="50" ref={range}
          aria-label={`Slide to compare before and after: ${alt.toLowerCase()}`}
          onInput={(e) => slide(Number(e.currentTarget.value))}
          onPointerDown={(e) => { dragging.current = true; drag(e); }}
          onPointerMove={(e) => { if (dragging.current) drag(e); }}
          onPointerUp={() => { dragging.current = false; }}
          onPointerCancel={() => { dragging.current = false; }}
        />
      </div>
      {caption && <figcaption>{words}</figcaption>}
    </figure>
  );
}
