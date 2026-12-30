import Image from 'next/image';
import Link from 'next/link';
import Count from '@/components/Count';
import Desk from '@/components/Desk';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import PlayOnce from '@/components/PlayOnce';
import { crumbs, pageMeta } from '@/lib/seo';
import { treatments } from '@/lib/treatments';

export const metadata = pageMeta({
  path: '/about',
  title: 'About Us: Partner Hair Doctors Across India | Hair4you Clinic',
  description: 'Hair4you Clinic works with partner hair doctors and clinics in major cities across India and books your free hair consultation in the city nearest to you.',
});

const Tiles = ({ kind }) => (
  <ul className="tiles">
    {treatments.filter((t) => t.kind === kind).map((t) => <li key={t.id}><Link href={`/treatments#${t.id}`}><Icon name={t.id} /><span>{t.short}</span></Link></li>)}
  </ul>
);

/* Waiting for the doctors' details */
const Doctor = () => (
  <li className="doctor">
    <div className="doctor-photo"><Icon name="doctor" /><span className="tbc">Photo</span></div>
    <h3><span className="tbc">Doctor’s name</span></h3>
    <ul className="reach">
      <li><Icon name="school" /><span className="tbc">Qualification</span></li>
      <li><Icon name="id" /><span className="tbc">Registration number</span></li>
      <li><Icon name="heart" /><span className="tbc">Speciality</span></li>
      <li><Icon name="pin" /><span className="tbc">City</span></li>
    </ul>
  </li>
);

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="wrap">
          <div className="about-top">
            <div className="stack">
              <h1>Hair doctors across India, one place to book</h1>
              <p className="lead">We work with doctors and clinics in major cities across India. Tell us about your hair fall, thinning or baldness and we schedule your consultation in the city nearest to you.</p>
              <div className="actions"><Link className="button" href="/contact"><Icon name="calendar" />Book free consultation</Link></div>
            </div>
            <div className="about-photo"><Image src="/img/team.jpg" width={1280} height={824} alt="Five doctors in white coats" sizes="(max-width: 60rem) 92vw, 38rem" preload /></div>
          </div>
          <dl className="claims">
            <div><Icon name="award" /><dt><span className="big"><Count to={25} />+</span> years of experience</dt><dd>In hair transplant and restoration</dd></div>
            <div><Icon name="users" /><dt><span className="big"><Count to={50000} />+</span> happy patients</dt><dd>From cities across India</dd></div>
            <div><Icon name="star" /><dt><span className="big"><Count to={4.9} /></span> out of 5</dt><dd>Rated by patients across India</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>How we work</h2>
          <p className="lead under">Hair loss is personal, so understanding it comes before suggesting anything.</p>
          <ul className="principles two">
            <li><Icon name="cause" /><h3>Cause first</h3><p>Hair fall can come from genes, hormones, illness, diet or stress. The doctor looks for the reason first.</p></li>
            <li><Icon name="talk" /><h3>Plain answers</h3><p>You will hear what a treatment can do, what it can’t, how long it takes and what it costs.</p></li>
            <li><Icon name="shield" /><h3>No surgery unless it fits</h3><p>If a non-surgical treatment suits you better, the doctor will tell you so.</p></li>
            <li><Icon name="lock" /><h3>Private</h3><p>We share your details only with the doctor or clinic we book for you.</p></li>
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split center">
          <PlayOnce className="unveil"><Image src="/img/prp-room.jpg" width={1050} height={840} alt="A doctor and nurse treating a patient’s scalp" sizes="(max-width: 60rem) 92vw, 38rem" /></PlayOnce>
          <div>
            <h2>Treatments our partners offer</h2>
            <h3 className="kind-title">Surgical</h3>
            <Tiles kind="Surgical" />
            <h3 className="kind-title">Non-surgical</h3>
            <Tiles kind="Non-surgical" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Our partner doctors</h2>
          <ul className="people"><Doctor /><Doctor /><Doctor /></ul>
        </div>
      </section>

      <Desk title="Meet a doctor near you">The first consultation is free, and there is no obligation to go ahead.</Desk>
      <JsonLd data={crumbs('About', '/about')} />
    </>
  );
}
