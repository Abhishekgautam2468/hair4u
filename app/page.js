import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import FinderSummary from '@/components/FinderSummary';
import Icon from '@/components/Icon';
import PlayOnce from '@/components/PlayOnce';
import { Claims, HappyPatients, Principles } from '@/components/Sections';
import Stories from '@/components/Stories';
import Strands from '@/components/Strands';
import { pageMeta } from '@/lib/seo';
import { treatments } from '@/lib/treatments';

export const metadata = pageMeta({
  path: '/',
  title: 'Hair Transplant & Hair Fall Treatment in India | Hair4you Clinic',
  description: 'Book a free consultation with a hair doctor in your nearest city. FUE and DHI hair transplants, PRP, GFC and hair fall treatment from partner clinics across India.',
});

/* The phone photo: phones download it, other screens don't */
const { props: { srcSet } } = getImageProps({ src: '/img/hero-doctor.jpg', width: 1536, height: 2288, sizes: '125vw', alt: '' });
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

const Concern = ({ icon, title, open, image, children }) => (
  <details name="concern" open={open}>
    <FinderSummary><Icon name={icon} />{title}</FinderSummary>
    <p>{children}</p>
    <div className="finder-art"><Image {...image} sizes="(max-width: 45rem) 92vw, 42rem" /></div>
  </details>
);

export default function Home() {
  return (
    <>
      <section className="hero part">
        <Strands />
        <div className="wrap">
          <h1>
            <span className="on-wide">{['Hair fall', 'has a cause.', 'Let’s find', 'yours.'].flatMap((t) => [<span className="line" key={t}><span>{t}</span></span>, ' '])}</span>
            <span className="on-phone">{['Your hair,', 'in a doctor’s hands.'].flatMap((t) => [<span className="line" key={t}><span>{t}</span></span>, ' '])}</span>
          </h1>
          <p className="lead">
            <span className="on-wide">Partner doctors and clinics in major cities across India. We book your free consultation in the city nearest to you.</span>
            <span className="on-phone">Free first consultation with a doctor in your city.</span>
          </p>
          <div className="actions">
            <Link className="button" href="/contact"><Icon name="calendar" />Book free consultation</Link>
            <Link className="button quiet on-wide" href="/treatments">See treatments</Link>
            <Link className="hero-offer" href="/contact"><strong>₹1</strong> <span><b>down payment</b> for your hair transplant</span></Link>
          </div>
        </div>
        <picture className="phone-photo">
          <source media="(max-width: 45rem)" srcSet={srcSet} sizes="125vw" />
          <img src={BLANK} alt="A doctor marking a patient’s new hairline before a hair transplant" fetchPriority="high" />
        </picture>
      </section>

      <section className="welcome part">
        <div className="wrap split center">
          <div className="frame"><Image src="/img/team.jpg" width={1280} height={824} alt="Five doctors in white coats" sizes="(max-width: 60rem) 92vw, 38rem" /></div>
          <div>
            <h2>A hair doctor in your nearest city</h2>
            <ul className="assurances">
              <li><Icon name="gift" /><div><strong>Free first consultation</strong>With a scalp analysis</div></li>
              <li><Icon name="pin" /><div><strong>Close to home</strong>Partner clinics in major cities across India</div></li>
              <li><Icon name="heart" /><div><strong>Surgical and non-surgical</strong>Eight treatments to choose from</div></li>
              <li><Icon name="lock" /><div><strong>Private</strong>We share your details only with the doctor we book</div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section part">
        <div className="wrap">
          <h2>What have you noticed?</h2>
          <p className="under">Choose one to see where treatment usually starts.</p>
          <div className="finder">
            <Concern open icon="shower" title="More hair in the comb or shower" image={{ src: '/img/prp-gfc.jpg', width: 1086, height: 512, alt: 'PRP and GFC steps, from blood sample to scalp injection' }}>
              Start with a scalp analysis. <Link href="/treatments#gfc">GFC</Link>, <Link href="/treatments#prp">PRP</Link> or <Link href="/treatments#microneedling">microneedling</Link> may help if follicles are weak but still active.
            </Concern>
            <Concern icon="hairline" title="A hairline that is moving back" image={{ src: '/img/dhi.jpg', width: 834, height: 440, alt: 'DHI steps with an implanter pen' }}>
              <Link href="/treatments#dhi">DHI</Link> gives close control over angle and direction at the front. <Link href="/treatments#fue">FUE</Link> is the other common choice.
            </Concern>
            <Concern icon="crown" title="A thin or bald crown" image={{ src: '/img/hybrid.jpg', width: 848, height: 372, alt: 'Hybrid transplant, combining FUE and DHI' }}>
              <Link href="/treatments#fue">FUE</Link> covers larger areas. A <Link href="/treatments#hybrid">hybrid transplant</Link> treats the crown and hairline together.
            </Concern>
            <Concern icon="beard" title="Patches in the beard" image={{ src: '/img/beard.jpg', width: 858, height: 430, alt: 'Beard transplant planning and graft angle' }}>
              A <Link href="/treatments#beard">beard transplant</Link> moves follicles from the scalp into the gaps.
            </Concern>
            <Concern icon="eyebrow" title="Thin or uneven eyebrows" image={{ src: '/img/eyebrow.jpg', width: 1280, height: 540, alt: 'Eyebrow transplant: single-hair donor grafts, the planned eyebrow shape, and grafts placed at a flat angle' }}>
              An <Link href="/treatments#eyebrow">eyebrow transplant</Link> rebuilds the shape with your own hair.
            </Concern>
          </div>
        </div>
      </section>

      <section className="section tint part">
        <div className="wrap split center">
          <PlayOnce className="unveil on-wide"><Image src="/img/prp-room.jpg" width={1050} height={840} alt="A doctor and nurse treating a patient’s scalp" sizes="38rem" /></PlayOnce>
          <div>
            <h2>How it works</h2>
            <PlayOnce as="ol" className="steps">
              <li><Icon name="talk" /><h3>Tell us your city</h3><p>Share where you live and what you have noticed, here or on WhatsApp.</p></li>
              <li><Icon name="calendar" /><h3>We book the nearest doctor</h3><p>We schedule your free consultation with a partner doctor in the city nearest to you.</p></li>
              <li><Icon name="scan" /><h3>Scalp analysis</h3><p>The doctor checks your scalp, hair density and donor area, then explains what could help and what it costs.</p></li>
              <li><Icon name="check" /><h3>You decide</h3><p>Take the plan home and think it over. There is no pressure to go ahead.</p></li>
            </PlayOnce>
          </div>
        </div>
      </section>

      {/* The rest of the site in short, in the order of the menu. Each part has its own full page too. */}
      <section className="section part">
        <div className="wrap">
          <h2>Eight treatments, explained plainly</h2>
          <p className="lead under">Five move healthy follicles to where hair is missing. Three work on the follicles you still have.</p>
          <ul className="cards">
            {treatments.map((t) => (
              <li key={t.id}>
                <Link href={`/treatments#${t.id}`}>
                  <Image {...t.image} alt="" sizes="(max-width: 45rem) 46vw, 23rem" />
                  <h3>{t.short}</h3>
                  <p>{t.kind}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="part"><HappyPatients heading="h2" /></div>
      <div className="part"><Stories /></div>

      <section className="section part home-about">
        <div className="wrap">
          <h2>Hair doctors across India, one place to book</h2>
          <p className="lead under">Tell us about your hair fall, thinning or baldness and we schedule your consultation in the city nearest to you.</p>
          <Claims />
          <Principles />
        </div>
      </section>

      <section className="finale part">
        <div className="wrap">
          <div>
            <h2>Meet a hair doctor near you, free</h2>
            <p className="lead">Tell us your city. We call you back and book the visit.</p>
          </div>
          <div className="finale-act">
            <Link className="finale-cta" href="/contact"><span>Book free consultation</span><Icon name="next" /></Link>
            <p className="finale-offer"><strong>₹1</strong> <span><b>down payment</b> for your hair transplant</span></p>
          </div>
        </div>
      </section>
    </>
  );
}
