/* The rules for an enquiry, used by the forms and checked again on the server */
export const isMobile = (v) => /^[6-9]\d{9}$/.test(String(v || ''));

export function problems(d) {
  const found = {};
  if (!d.name) found.Name = 'Enter your name.';
  if (!d.mobile) found.Mobile = 'Enter your mobile number.';
  else if (!isMobile(d.mobile)) found.Mobile = 'Enter a 10-digit Indian mobile number.';
  if (!d.location) found.Location = 'Enter your city or area.';
  if (!d.treatments?.length) found.Treatment = 'Choose at least one treatment.';
  if (!d.consent) found.Consent = 'Tick this so we can contact you.';
  return found;
}

/* Digits only, 10 at most. A +91 or 0 in front is dropped. */
export function onlyDigits(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length > 10 ? digits.replace(/^(0091|91|0)(?=[6-9]\d{8,}$)/, '').slice(0, 10) : digits;
}
