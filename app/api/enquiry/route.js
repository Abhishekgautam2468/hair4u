import { choices } from '@/lib/site';
import { problems } from '@/lib/enquiry';

/*
  Passes an enquiry to the Google Form, which adds it to the linked Google Sheet with the date and time.
  The entry numbers belong to the form's questions: if a question is deleted and made again,
  its number changes and must be updated here.
*/
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf5WSHOfiMykXAScaq2Jm7e_k3ag4kkUbIMIJZ2Nd5VJGhNuQ/formResponse';
const ENTRY = {
  name: 'entry.1782847571', mobile: 'entry.637102170', location: 'entry.991215674',
  treatment: 'entry.825643070', message: 'entry.1234088902', form: 'entry.677813423',
};
const allowed = [...choices.map((c) => c.name), 'Other'];
const text = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request) {
  let sent;
  try { sent = await request.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  if (!sent || typeof sent !== 'object') return Response.json({ ok: false }, { status: 400 });
  /* A box people never see. Only spam bots fill it in, so pretend all is well and stop. */
  if (sent.website) return Response.json({ ok: true });

  const d = {
    name: text(sent.name), mobile: text(sent.mobile, 20), location: text(sent.location), message: text(sent.message, 1000),
    treatments: (Array.isArray(sent.treatments) ? sent.treatments : []).filter((t) => allowed.includes(t)),
    consent: sent.consent === true,
  };
  if (Object.keys(problems(d)).length) return Response.json({ ok: false }, { status: 400 });

  const other = text(sent.other);
  const body = new URLSearchParams({
    [ENTRY.name]: d.name,
    [ENTRY.mobile]: d.mobile,
    [ENTRY.location]: d.location,
    [ENTRY.treatment]: d.treatments.map((t) => (t === 'Other' && other ? `Other: ${other}` : t)).join(', '),
    [ENTRY.message]: d.message,
    [ENTRY.form]: sent.from === 'Book page' ? 'Book page' : 'Pop-up',
  });
  try {
    const answer = await fetch(FORM, { method: 'POST', body, redirect: 'manual', signal: AbortSignal.timeout(9000) });
    /* Google answers 200 only when the entry is saved; a sign-in rule or a changed question gives an error */
    if (answer.status !== 200) throw new Error(`Google Form answered ${answer.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Enquiry not saved:', error.message);
    return Response.json({ ok: false }, { status: 502 });
  }
}
