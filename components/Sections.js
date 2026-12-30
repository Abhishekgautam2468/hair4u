import Compare from './Compare';
import Count from './Count';
import Icon from './Icon';

/* Parts shown both in the home page's long scroll and on their own pages.
   Each page has one h1, so the home page passes heading="h2". */

export function HappyPatients({ heading: Heading = 'h1' }) {
  return (
    <section className="happy">
      <div className="wrap">
        <Heading>Our happy patients</Heading>
        <p className="lead"><span>Fuller hair and new confidence.</span> <span>Drag across a picture to see the change.</span></p>
        <div className="happy-grid">{[6, 7, 1, 2, 3, 8, 4, 5].map((id) => <Compare key={id} id={id} caption />)}</div>
      </div>
    </section>
  );
}

export function Claims() {
  return (
    <dl className="claims">
      <div><Icon name="award" /><dt><span className="big"><Count to={25} />+</span> years of experience</dt><dd>In hair transplant and restoration</dd></div>
      <div><Icon name="users" /><dt><span className="big"><Count to={50000} />+</span> happy patients</dt><dd>From cities across India</dd></div>
      <div><Icon name="star" /><dt><span className="big"><Count to={4.9} /></span> out of 5</dt><dd>Rated by patients across India</dd></div>
    </dl>
  );
}

export function Principles() {
  return (
    <ul className="principles two">
      <li><Icon name="cause" /><h3>Cause first</h3><p>Hair fall can come from genes, hormones, illness, diet or stress. The doctor looks for the reason first.</p></li>
      <li><Icon name="talk" /><h3>Plain answers</h3><p>You will hear what a treatment can do, what it can’t, how long it takes and what it costs.</p></li>
      <li><Icon name="shield" /><h3>No surgery unless it fits</h3><p>If a non-surgical treatment suits you better, the doctor will tell you so.</p></li>
      <li><Icon name="lock" /><h3>Private</h3><p>We share your details only with the doctor or clinic we book for you.</p></li>
    </ul>
  );
}

export function HowWeWork() {
  return (
    <section className="section">
      <div className="wrap">
        <h2>How we work</h2>
        <p className="lead under">Hair loss is personal, so understanding it comes before suggesting anything.</p>
        <Principles />
      </div>
    </section>
  );
}
