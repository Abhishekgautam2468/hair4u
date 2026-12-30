'use client';
import { useRef, useState } from 'react';
import { onlyDigits, problems } from '@/lib/enquiry';

const read = (form) => {
  const d = new FormData(form);
  const get = (k) => String(d.get(k) || '').trim();
  return {
    name: get('Name'), mobile: get('Mobile'), location: get('Location'), message: get('Message'),
    treatments: d.getAll('Treatment'), other: get('Other treatment'), consent: d.get('Consent') !== null, website: get('website'),
  };
};

/* What the pop-up and the Book page form share: checking, sending and error messages */
export default function useEnquiry(from, onResult) {
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const onInput = (e) => {
    const box = e.target;
    if (box.name === 'Mobile') {
      const digits = onlyDigits(box.value);
      if (digits !== box.value) {
        const after = box.value.slice(box.selectionEnd).replace(/\D/g, '').length;
        const at = Math.max(0, digits.length - after);
        box.value = digits;
        if (document.activeElement === box) box.setSelectionRange(at, at);
      }
    }
    /* Writing in the Other box ticks Other; unticking it clears the box */
    const other = form.current.querySelector('[name=Treatment][value=Other]');
    const words = form.current.elements['Other treatment'];
    if (box === words && words.value.trim()) other.checked = true;
    if (box === other && !other.checked) words.value = '';
    /* An error already on show goes away, or changes, as it is fixed */
    setErrors((shown) => {
      if (!Object.keys(shown).length) return shown;
      const now = problems(read(form.current));
      return Object.fromEntries(Object.keys(shown).filter((k) => now[k]).map((k) => [k, now[k]]));
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const data = read(form.current);
    const found = problems(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { form.current.querySelector(`[name="${first}"]`).focus(); return; }
    setBusy(true);
    let ok = false;
    try {
      const answer = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, from }) });
      ok = answer.ok && (await answer.json()).ok;
    } catch { /* no connection */ }
    setBusy(false);
    if (ok) form.current?.reset();
    onResult(ok);
  };

  return { errors, busy, props: { ref: form, onInput, onSubmit, noValidate: true } };
}
