import JsonLd from '@/components/JsonLd';
import LegalPage, { Address, Email, Part, Phone } from '@/components/LegalPage';
import { crumbs, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  path: '/privacy',
  title: 'Privacy Policy | Hair4you Clinic',
  description: 'How Hair4you Clinic collects, uses, shares and protects the details you give when you book a consultation.',
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" lead="What we ask for, why we need it and who sees it." updated="30 December 2026">
        <Part id="who" title="Who we are">
          <p>Hair4you Clinic books hair consultations with partner doctors and clinics in major cities across India. In this policy, “we” and “us” mean Hair4you Clinic.</p>
          <p>Our address is <Address />.</p>
        </Part>
        <Part id="collect" title="What we collect">
          <p>We collect only what you choose to send us through a form, on WhatsApp, by phone or by email:</p>
          <ul>
          <li>your name and mobile number</li>
          <li>your city or area</li>
          <li>the treatments you are interested in</li>
          <li>anything you write in your message, which may include details about your hair or health</li>
          </ul>
          <p>Please do not send bank details, passwords or OTPs. We never need them to book a consultation.</p>
        </Part>
        <Part id="forms" title="How the forms work">
          <p>When you press “Submit enquiry”, your details are sent to us through Google Forms and saved in a private Google Sheet with the date and time. The website itself does not keep a copy. Google handles this information under its own privacy policy.</p>
          <p>If you use the WhatsApp button instead, your message goes to us through WhatsApp under its privacy policy.</p>
        </Part>
        <Part id="use" title="Why we use it">
          <ul>
          <li>To call or message you about your enquiry</li>
          <li>To book your consultation with a doctor in the city nearest to you</li>
          <li>To answer your questions before and after the visit</li>
          <li>To meet our legal duties</li>
          </ul>
          <p>We do not sell your details.</p>
        </Part>
        <Part id="share" title="Who we share it with">
          <p>We share your details with the partner doctor or clinic we book for you, so they can prepare for your visit. They keep their own medical records and are responsible for them.</p>
          <p>We may also share details when the law requires it.</p>
        </Part>
        <Part id="browser" title="What stays in your browser">
          <p>This website sets no advertising or tracking cookies. It keeps one small note in your own browser, to remember that you have already seen the enquiry form. It does not contain your name or number, and you can remove it by clearing your browser data.</p>
          <p>The company that hosts this website may keep standard technical logs, such as IP addresses, to keep it running and secure. Links to WhatsApp, Instagram and Google Maps take you to services with their own privacy policies.</p>
        </Part>
        <Part id="keep" title="How long we keep it">
          <p>We keep your details for as long as we need them to arrange and follow up your consultation, or for as long as the law requires. After that we delete them.</p>
        </Part>
        <Part id="choices" title="Your choices">
          <p>You can ask us to:</p>
          <ul>
          <li>show you the details we hold about you</li>
          <li>correct or update them</li>
          <li>delete them</li>
          <li>stop contacting you</li>
          </ul>
          <p>You can withdraw your consent at any time. Email <Email /> or call <Phone />, and tell us the mobile number you used so we can find your enquiry.</p>
        </Part>
        <Part id="children" title="If you are under 18">
          <p>Please ask a parent or guardian to send the enquiry for you.</p>
        </Part>
        <Part id="contact" title="Questions and complaints">
          <p>Write to <Email /> or call <Phone />, {site.hours}. If we change this policy, we will update this page and the date at the top.</p>
        </Part>
      <JsonLd data={crumbs('Privacy Policy', '/privacy')} />
    </LegalPage>
  );
}
