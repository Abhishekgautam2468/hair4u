import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import LegalPage, { Email, Part, Phone } from '@/components/LegalPage';
import { crumbs, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMeta({
  path: '/terms',
  title: 'Terms & Conditions | Hair4you Clinic',
  description: 'The terms for using the Hair4you Clinic website, booking a free consultation and the ₹1 down payment offer.',
});

export default function Terms() {
  return (
    <LegalPage title="Terms &amp; Conditions" lead="The terms for using this website and booking a consultation through us." updated="30 December 2026">
        <Part id="about" title="What we do">
          <p>Hair4you Clinic connects you with partner hair doctors and clinics in major cities across India and books your consultation. By using this website or sending us an enquiry, you agree to these terms.</p>
          <p>The doctor or clinic you visit is responsible for your examination, medical advice and treatment.</p>
        </Part>
        <Part id="advice" title="Information, not medical advice">
          <p>This website explains treatments in general terms. It cannot tell you what is right for you. Decide on a treatment only after a doctor has examined you, and tell the doctor about your health conditions, allergies and medicines.</p>
        </Part>
        <Part id="booking" title="Enquiries and bookings">
          <p>Sending an enquiry is a request, not a confirmed appointment. Your booking is confirmed when we contact you with the doctor, place and time.</p>
          <p>We look for a partner doctor in the city nearest to you. This depends on who is available, so the nearest city may not be your own.</p>
          <p>Please give correct details. To change or cancel a visit, call <Phone /> as early as you can.</p>
        </Part>
        <Part id="consultation" title="Free first consultation">
          <p>Your first consultation, including the scalp analysis, is free. You do not have to go ahead with any treatment.</p>
          <p>Tests, medicines and treatment are charged separately. You will be told the cost before you agree to them.</p>
        </Part>
        <Part id="offer" title="₹1 down payment offer">
          <ul>
          <li>The offer is for hair transplants only.</li>
          <li>₹1 is the down payment, not the price of the transplant. The rest is paid in monthly EMIs.</li>
          <li>A doctor must first find that a transplant is suitable for you.</li>
          <li>EMIs depend on approval. You may be asked for identity or income documents.</li>
          <li>The total cost, EMI amount, number of months and any interest or charges will be given to you in writing before you agree.</li>
          <li>We may change or end the offer. This will not affect a plan you have already agreed in writing.</li>
          </ul>
        </Part>
        <Part id="payments" title="Payments and refunds">
          <p>This website does not take payments. The clinic will give you its payment, cancellation and refund terms before you pay for treatment, so please read them first.</p>
          <p>Never share a card PIN, password or OTP with anyone who calls about your enquiry.</p>
        </Part>
        <Part id="results" title="Results">
          <p>Results differ from person to person. They depend on the cause of hair loss, your donor hair, your health and your aftercare. The pictures and stories on this website are examples and do not promise the same result for you.</p>
          <p>Every treatment has some risk. Ask your doctor to explain the risks before you decide.</p>
        </Part>
        <Part id="content" title="Website content">
          <p>Please do not copy or reuse the text, pictures or logo from this website without our written permission. We are not responsible for other websites we link to.</p>
        </Part>
        <Part id="law" title="Law and changes">
          <p>These terms follow the laws of India, and nothing in them takes away your rights as a consumer. We may update them, and the date at the top shows the latest version.</p>
        </Part>
        <Part id="contact" title="Contact us">
          <p>Email <Email /> or call <Phone />, {site.hours}.</p>
          <p>See also our <Link href="/privacy">Privacy Policy</Link>.</p>
        </Part>
      <JsonLd data={crumbs('Terms & Conditions', '/terms')} />
    </LegalPage>
  );
}
