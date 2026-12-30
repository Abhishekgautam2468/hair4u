import Link from 'next/link';
import Icon from './Icon';

const invalid = (id, error) => (error ? { 'aria-invalid': true, 'aria-describedby': `err-${id}` } : {});
export function Problem({ id, children }) {
  return children ? <p className="error" id={`err-${id}`}>{children}</p> : null;
}

/* A labelled box with its icon */
export function Field({ id, label, optional, icon, error, ...input }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <> <span className="optional">(optional)</span></>}</label>
      <div className="has-icon"><Icon name={icon} /><input id={id} {...input} {...invalid(id, error)} /></div>
      <Problem id={id}>{error}</Problem>
    </div>
  );
}

export const mobileBox = { name: 'Mobile', type: 'tel', inputMode: 'numeric', autoComplete: 'tel-national' };

export function Consent({ id, error }) {
  return (
    <div className="field check">
      <label>
        <input type="checkbox" name="Consent" defaultChecked {...invalid(id, error)} />{' '}
        <span>Hair4you Clinic may contact me and share these details with the doctor it books for me. See the <Link href="/privacy" target="_blank">Privacy Policy</Link>.</span>
      </label>
      <Problem id={id}>{error}</Problem>
      {/* For spam bots only; see app/api/enquiry */}
      <input className="trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    </div>
  );
}
