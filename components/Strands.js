'use client';
import { useEffect, useRef } from 'react';
import { calm } from './motion';

const NS = 'http://www.w3.org/2000/svg';
const f = (v) => v.toFixed(1);

/* Hair growing along a scalp line, sparse on the left and full on the right */
export default function Strands() {
  const ref = useRef(null);
  useEffect(() => {
    const field = ref.current;
    const hero = field.closest('.hero, .intro');
    let hairs = [], lastWidth = 0, frame = 0;

    const draw = () => {
      const w = field.clientWidth, h = field.clientHeight;
      if (!w || w === lastWidth) return;
      lastWidth = w;
      hairs = [];
      let seed = 7;
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      const skin = (x) => h * (0.86 - 0.16 * Math.sin((x / w) * Math.PI * 0.62));
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('preserveAspectRatio', 'none'); /* always reaches both edges, even if fonts change the height */
      let line = '';
      for (let i = 0; i <= 40; i++) line += `${i ? 'L' : 'M'}${f((w * i) / 40)} ${f(skin((w * i) / 40))}`;
      const scalp = document.createElementNS(NS, 'path');
      scalp.setAttribute('d', `${line}L${w} ${h}L0 ${h}Z`);
      scalp.setAttribute('class', 'scalp');
      svg.appendChild(scalp);
      let x = w * 0.03;
      while (x < w + 30) {
        const t = Math.min(1, x / w);
        const full = Math.pow(t, 1.5);
        const len = h * (0.1 + 0.52 * full) * (0.8 + rnd() * 0.35);
        const lean = len * (0.34 + rnd() * 0.16);
        const r = 1.6 + 1.7 * full;
        const g = document.createElementNS(NS, 'g');
        const place = `translate(${f(x)} ${f(skin(x) + r * 3)})`;
        g.setAttribute('transform', place);
        hairs.push({ g, place, x: x + lean * 0.4, y: skin(x) - len * 0.5, reach: 60 + len * 0.45, a: 0, v: 0 });
        const p = document.createElementNS(NS, 'path');
        /* A bulb below the skin that tapers to a point, like the strand in the logo */
        p.setAttribute('d',
          `M0 ${f(r * 1.9)}C${f(-r * 1.7)} ${f(r * 1.9)} ${f(-r * 1.5)} ${f(-r)} ${f(-r * 0.55)} ${f(-r * 2.4)}` +
          `C${f(-r * 0.2)} ${f(-len * 0.5)} ${f(lean * 0.35)} ${f(-len * 0.82)} ${f(lean)} ${f(-len)}` +
          `C${f(lean * 0.41)} ${f(-len * 0.78)} ${f(r * 1.3)} ${f(-len * 0.45)} ${f(r * 0.8)} ${f(-r * 2.4)}` +
          `C${f(r * 1.7)} ${f(-r)} ${f(r * 1.7)} ${f(r * 1.9)} 0 ${f(r * 1.9)}Z`);
        p.setAttribute('class', 'strand');
        p.style.transitionDelay = `${Math.round(t * 1100 + rnd() * 160)}ms`;
        g.appendChild(p);
        svg.appendChild(g);
        x += (w < 700 ? 30 * (1 - 0.66 * Math.pow(t, 0.8)) : 58 * (1 - 0.8 * Math.pow(t, 0.8))) * (0.75 + rnd() * 0.5);
      }
      field.replaceChildren(svg);
    };
    draw();
    window.addEventListener('resize', draw);

    const grow = () => {
      field.getBoundingClientRect(); /* settle the starting state so the growth animates */
      field.classList.add('is-grown');
    };
    /* If the entry form is showing, the hair grows once it closes */
    const wait = setTimeout(() => {
      if (document.querySelector('dialog.entry[open]')) document.addEventListener('h4y:entered', grow, { once: true });
      else grow();
    }, 60);

    /* Moving a pointer or finger through the hair combs it; each hair springs back */
    let px = null, py = 0, push = 0;
    const tick = () => {
      let busy = false;
      hairs.forEach((s) => {
        let force = 0;
        if (px !== null) {
          const d = Math.hypot(px - s.x, (py - s.y) * 0.7);
          if (d < s.reach) force = push * (1 - d / s.reach);
        }
        s.v = (s.v + force - s.a * 0.06) * 0.88;
        s.a = Math.max(-26, Math.min(26, s.a + s.v));
        if (Math.abs(s.a) > 0.05 || Math.abs(s.v) > 0.05) busy = true;
        else s.a = s.v = 0;
        s.g.setAttribute('transform', s.place + (s.a ? ` rotate(${s.a.toFixed(2)})` : ''));
      });
      push *= 0.8;
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const comb = (e) => {
      const box = field.getBoundingClientRect();
      const x = e.clientX - box.left;
      if (px !== null) push = Math.max(-3.2, Math.min(3.2, push + (x - px) * 0.09));
      px = x;
      py = e.clientY - box.top;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => { px = null; };
    if (!calm()) {
      hero.addEventListener('pointermove', comb);
      hero.addEventListener('pointerleave', leave);
    }
    return () => {
      clearTimeout(wait);
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', draw);
      document.removeEventListener('h4y:entered', grow);
      hero.removeEventListener('pointermove', comb);
      hero.removeEventListener('pointerleave', leave);
      field.classList.remove('is-grown');
    };
  }, []);
  return <div className="strands" aria-hidden="true" ref={ref} />;
}
