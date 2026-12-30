import Image from 'next/image';
import Link from 'next/link';
import BookBar from '@/components/BookBar';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  path: '/contact',
  title: 'Book a Free Hair Consultation Near You | Hair4you Clinic',
  description: 'Book a free hair consultation and scalp analysis with a partner doctor in the city nearest to you. Send your details, call or WhatsApp +91 92431 27133.',
});

export default function Contact() {
  return (
    <>
      <section className="book">
        <BookBar />
        <div className="book-side">
          <Image className="book-photo" src="/img/hero-doctor.jpg" width={1536} height={2288} alt="" sizes="(max-width: 60rem) 64vw, 50vw" preload />
          <div className="book-words">
            <h1><span>Book your</span> <span>free consultation</span></h1>
            <p className="lead">Send your details. We will call you back and book a doctor near you.</p>
            <div className="book-offer"><strong>₹1</strong> <p><b>down payment for your hair transplant</b> The rest in easy monthly EMIs. <Link href="/terms#offer" target="_blank">Terms apply</Link>.</p></div>
          </div>
        </div>
        <ContactForm />
      </section>
      <JsonLd data={crumbs('Contact', '/contact')} />
    </>
  );
}
