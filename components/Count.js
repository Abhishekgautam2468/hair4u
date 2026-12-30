'use client';
import { useEffect, useRef, useState } from 'react';
import { onArrival } from './motion';

const show = (v, digits) => v.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits });

/* A number that counts up as it comes into view. The final number is in the page from the start. */
export default function Count({ to }) {
  const digits = (String(to).split('.')[1] || '').length;
  const ref = useRef(null);
  const [value, setValue] = useState(to);
  useEffect(() => {
    let frame;
    const stop = onArrival(ref.current, () => {
      const start = performance.now();
      const count = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        setValue(t < 1 ? to * (1 - Math.pow(1 - t, 4)) : to);
        if (t < 1) frame = requestAnimationFrame(count);
      };
      frame = requestAnimationFrame(count);
    });
    return () => { stop?.(); cancelAnimationFrame(frame); };
  }, [to]);
  return <span ref={ref}>{show(value, digits)}</span>;
}
