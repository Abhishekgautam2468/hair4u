'use client';
import { useEffect, useRef } from 'react';
import { calm, onArrival } from './motion';

/* Plays its CSS animation once on arrival. Only things below the fold are held back. */
export default function PlayOnce({ as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (calm()) return undefined;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.classList.add('will-play');
    const stop = onArrival(el, () => el.classList.remove('will-play'));
    return () => { stop?.(); el.classList.remove('will-play'); };
  }, []);
  return <Tag ref={ref} {...rest} />;
}
