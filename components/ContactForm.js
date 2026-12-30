'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { choices } from '@/lib/site';
import { Consent, Field, mobileBox, Problem } from './Fields';
import Icon from './Icon';
import useEnquiry from './useEnquiry';

/* The Book page form. It asks for the same things as the pop-up in EntryPopup.js: change both together. */
export default function ContactForm() {
  const [status, setStatus] = useState(null);
  const { errors, busy, props } = useEnquiry('Book page', setStatus);

  /* The WhatsApp button steps aside while the form is on screen */
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('form-on-screen'); /* the page opens on the form */
    const watch = new IntersectionObserver((entries) => {
      root.classList.toggle('form-on-screen', entries[entries.length - 1].isIntersecting);
    }, { rootMargin: '-80px 0px 0px' });
    watch.observe(document.getElementById('contact-form'));
    return () => { watch.disconnect(); root.classList.remove('form-on-screen'); };
  }, []);

  return (
    <form id="contact-form" className="contact-form" {...props} onSubmit={(e) => { setStatus(null); props.onSubmit(e); }}>
      <h2>Your details</h2>
      <div className="entry-pair">
        <Field id="c-name" name="Name" label="Your name" icon="user" placeholder="Your full name" autoComplete="name" required error={errors.Name} />
        <Field id="c-phone" {...mobileBox} label="Mobile number" icon="phone" placeholder="10-digit number" required error={errors.Mobile} />
        <Field id="c-city" name="Location" label="Your location" icon="pin" placeholder="City or area" autoComplete="address-level2" required error={errors.Location} />
        <Field id="c-message" name="Message" label="Your message" optional icon="talk" placeholder="Anything we should know" />
      </div>
      <div className="field picks" role="group" aria-labelledby="c-treat">
        <h2 id="c-treat">Choose your treatment</h2>
        <div className="pick-grid">
          {choices.map(({ name, photo }) => (
            <label className="pick" key={name}>
              <input type="checkbox" name="Treatment" value={name} />
              <Image src={`/img/popup/${photo}.jpg`} width={204} height={86} alt="" />
              <span>{name}</span>
            </label>
          ))}
          <label className="pick"><input type="checkbox" name="Treatment" value="Other" /><span>Other</span></label>
          <div className="field pick-other"><label htmlFor="c-other">Other hair treatment</label><input id="c-other" name="Other treatment" placeholder="Please specify" /></div>
        </div>
        <Problem id="c-treatment">{errors.Treatment}</Problem>
      </div>
      <Consent id="c-consent" error={errors.Consent} />
      <button className="button" type="submit" disabled={busy}>Submit enquiry<Icon name="next" /></button>
      <p className={'form-status' + (status === null ? '' : status ? ' is-good' : ' is-bad')} role="status">
        {status === true && 'Thank you. We have your details and will call you back.'}
        {status === false && 'Your details didn’t reach us. Check your connection and press “Submit enquiry” again, or call us.'}
      </p>
    </form>
  );
}
