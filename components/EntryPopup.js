'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { choices, entryForm } from '@/lib/site';
import { Consent, Field, mobileBox, Problem } from './Fields';
import Icon from './Icon';
import { LogoInside } from './Logo';
import useEnquiry from './useEnquiry';

const NOTE = 'hair4you-entered';
const services = ['Hair transplant', 'Beard transplant', 'PRP', 'GFC', 'Hair regrowth', 'Hair fall treatment'];
const photoOf = Object.fromEntries(choices.map((c) => [c.name, c.photo]));

/* Sent once: never again. Closed with the cross: not again on this visit. */
const isDone = () => { try { return localStorage.getItem(NOTE) === '1' || sessionStorage.getItem(NOTE) === 'closed'; } catch { return false; } };
const remember = (sent) => { try { if (sent) localStorage.setItem(NOTE, '1'); else sessionStorage.setItem(NOTE, 'closed'); } catch { /* private browsing */ } };

/* The page's hair behind the photo, growing from the photo's bottom edge */
function drawHair(side) {
  const face = side.querySelector('.entry-face');
  const w = side.clientWidth, h = face.offsetTop + face.offsetHeight;
  if (!w || !h) return;
  let seed = 11, out = '';
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const f = (v) => v.toFixed(1);
  for (let x = w * 0.03; x < w + 14; x += Math.max(9, w * 0.075 * (1 - 0.72 * Math.pow(Math.min(1, x / w), 0.8))) * (0.75 + rnd() * 0.5)) {
    const k = Math.min(1, x / w);
    const full = Math.pow(k, 1.25);
    const len = h * (0.16 + 0.66 * full) * (0.82 + rnd() * 0.3);
    const lean = Math.min(len * (0.34 + rnd() * 0.16), w * 0.34);
    const r = 1.5 + 1.6 * full;
    out += `<g transform="translate(${f(x)} ${f(h - 14)})"><path style="animation-delay:${Math.round(200 + k * 700)}ms" d="M0 ${f(r * 2)}` +
      `C${f(-r * 1.8)} ${f(r * 2)} ${f(-r * 1.6)} ${f(-r)} ${f(-r * 0.6)} ${f(-r * 2.5)}` +
      `C${f(-r * 0.2)} ${f(-len * 0.5)} ${f(lean * 0.35)} ${f(-len * 0.82)} ${f(lean)} ${f(-len)}` +
      `C${f(lean * 0.42)} ${f(-len * 0.78)} ${f(r * 1.3)} ${f(-len * 0.45)} ${f(r * 0.8)} ${f(-r * 2.5)}` +
      `C${f(r * 1.8)} ${f(-r)} ${f(r * 1.8)} ${f(r * 2)} 0 ${f(r * 2)}Z"/></g>`;
  }
  const svg = side.querySelector('.tuft');
  svg.style.height = `${h}px`;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = out;
}

function Popup({ onClosed }) {
  const dialog = useRef(null);
  const side = useRef(null);
  const title = useRef(null);
  const [leaving, setLeaving] = useState(false);
  const closable = entryForm !== 'required';

  const leave = (sent, message) => {
    if (leaving) return;
    if (sent !== null) remember(sent);
    setLeaving(true);
    document.documentElement.classList.remove('is-gated');
    setTimeout(() => document.dispatchEvent(new CustomEvent('h4y:entered')), 250);
    setTimeout(() => { dialog.current?.close(); onClosed(message); }, 600);
  };
  const [failed, setFailed] = useState(false);
  const { errors, busy, props } = useEnquiry('Pop-up', (ok) => {
    setFailed(!ok);
    if (ok) leave(true, 'Thank you. We have your details and will call you back.');
  });

  useEffect(() => {
    const root = document.documentElement;
    const box = dialog.current;
    root.classList.add('is-gated');
    if (!box.open) box.showModal();
    title.current.focus();
    const redraw = new ResizeObserver(() => { if (side.current) drawHair(side.current); });
    redraw.observe(side.current);
    return () => { redraw.disconnect(); root.classList.remove('is-gated'); };
  }, []);

  return (
    <dialog
      className={'entry' + (leaving ? ' is-leaving' : '')} aria-labelledby="entry-title" ref={dialog}
      onCancel={(e) => { e.preventDefault(); if (closable) leave(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape' && !closable) e.preventDefault(); }}
    >
      <div className="entry-side" ref={side}>
        <svg className="tuft" aria-hidden="true" />
        <div className="entry-brand"><div className="entry-logo" aria-hidden="true"><LogoInside /></div><p>Best experts in India</p></div>
        <div className="entry-face"><img src="/img/popup/man.webp" width="336" height="441" alt="" /><p>Healthy hair, happy you.</p></div>
        <div className="entry-services">
          <h3>Our hair services</h3>
          <ul>{services.map((name) => <li key={name}><img src={`/img/popup/${photoOf[name]}.jpg`} width="204" height="86" alt="" /><span>{name}</span></li>)}</ul>
        </div>
        <ul className="entry-perks">
          <li><Icon name="shield" />Safe and comfortable</li><li><Icon name="doctor" />Expert doctors</li><li><Icon name="award" />Natural results</li>
        </ul>
      </div>
      <form className="entry-form" {...props}>
        <div className="entry-inner">
          <div className="entry-head"><h2 id="entry-title" tabIndex={-1} ref={title}>Hair treatment enquiry</h2><p>Book your <strong>free</strong> consultation</p></div>
          <div className="entry-pair">
            <Field id="e-name" name="Name" label="Your name" icon="user" placeholder="Your name *" autoComplete="name" required error={errors.Name} />
            <Field id="e-phone" {...mobileBox} label="Mobile number" icon="phone" placeholder="Mobile number *" required error={errors.Mobile} />
            <Field id="e-city" name="Location" label="Your location" icon="pin" placeholder="Your location *" autoComplete="address-level2" required error={errors.Location} />
            <Field id="e-message" name="Message" label="Your message" optional icon="talk" placeholder="Message (optional)" />
          </div>
          <div className="field entry-treat" role="group" aria-labelledby="e-treat">
            <span className="group-label" id="e-treat">Choose your treatment *</span>
            <div className="entry-choices">
              {choices.map(({ name }) => <label key={name}><input type="checkbox" name="Treatment" value={name} /><span>{name}</span></label>)}
              <div className="entry-other">
                <label><input type="checkbox" name="Treatment" value="Other" /><span>Other</span></label>
                <div className="field"><label htmlFor="e-other">Other hair treatment</label><input id="e-other" name="Other treatment" placeholder="Please specify" /></div>
              </div>
            </div>
            <Problem id="e-treatment">{errors.Treatment}</Problem>
          </div>
          <Consent id="e-consent" error={errors.Consent} />
          <div className="actions"><button className="button" type="submit" disabled={busy}>Submit enquiry<Icon name="next" /></button></div>
          <p className={'form-status' + (failed ? ' is-bad' : '')} role="status">{failed && 'Your details didn’t reach us. Please press “Submit enquiry” again.'}</p>
        </div>
      </form>
      <div className="entry-band"><p>Take the first step towards <strong>a confident you</strong></p><div className="entry-logo" aria-hidden="true"><LogoInside /></div></div>
      {closable && (
        <button className="entry-close" type="button" aria-label="Close" onClick={() => leave(false)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      )}
    </dialog>
  );
}

/* The enquiry pop-up shown when someone first opens the site */
export default function EntryPopup() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    /* Not over the Privacy Policy and Terms, so they can be read first */
    if (entryForm !== 'off' && !['/privacy', '/terms'].includes(path) && !isDone()) setOpen(true);
  }, [path]);
  useEffect(() => {
    if (!note) return undefined;
    const t = setTimeout(() => setNote(''), 9000);
    return () => clearTimeout(t);
  }, [note]);

  return (
    <>
      {open && <Popup onClosed={(message) => { setOpen(false); setNote(message || ''); }} />}
      {note && <p className="toast" role="status">{note}</p>}
    </>
  );
}
