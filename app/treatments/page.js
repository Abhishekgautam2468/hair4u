import Desk from '@/components/Desk';
import Diagram from '@/components/Diagram';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import Strands from '@/components/Strands';
import { crumbs, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { questions, treatments } from '@/lib/treatments';

export const metadata = pageMeta({
  path: '/treatments',
  title: 'Hair Transplant Treatments: FUE, DHI, PRP & GFC | Hair4you Clinic',
  description: 'FUE, DHI, hybrid, beard and eyebrow transplants, plus PRP, GFC and microneedling, explained in plain words. See how each works and book a free consultation.',
});

const facts = [
  crumbs('Treatments', '/treatments'),
  {
    '@context': 'https://schema.org',
    '@graph': treatments.map((t) => ({
      '@type': 'MedicalProcedure',
      name: t.name,
      alternateName: t.short === t.name ? undefined : t.short,
      procedureType: t.kind === 'Surgical' ? 'https://schema.org/SurgicalProcedure' : 'https://schema.org/PercutaneousProcedure',
      description: t.text.join(' '),
      url: `${site.url}/treatments#${t.id}`,
      image: site.url + t.image.src,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

export default function Treatments() {
  return (
    <>
      <section className="intro">
        <Strands />
        <div className="wrap">
          <h1>Treatments, explained plainly</h1>
          <p className="lead">Five are surgical: they move healthy follicles to where hair is missing. Three are non-surgical: they work on the follicles you still have.</p>
        </div>
      </section>

      <div className="wrap">
        {treatments.map((t) => (
          <article className="treatment" id={t.id} key={t.id}>
            <div className="stack">
              <h2>{t.name}</h2>
              <p className="kind"><Icon name={t.id} />{t.kind}</p>
              {t.text.map((p) => <p key={p}>{p}</p>)}
            </div>
            <Diagram {...t.image} />
          </article>
        ))}
      </div>

      <section className="section tint">
        <div className="wrap">
          <h2>PRP or GFC?</h2>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="PRP and GFC compared">
            <table>
              <thead><tr><td /><th scope="col">PRP</th><th scope="col">GFC</th></tr></thead>
              <tbody>
                <tr><th scope="row">What is injected</th><td>Plasma rich in platelets</td><td>Concentrated growth factors, without blood cells</td></tr>
                <tr><th scope="row">After the session</th><td>Some swelling, redness or soreness is common</td><td>Usually less swelling and soreness</td></tr>
                <tr><th scope="row">Usual course</th><td>4 to 6 sessions, sometimes more</td><td>3 to 4 sessions, a month apart</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2>Common questions</h2>
          <div className="faq">{questions.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <Desk title="Not sure which one fits?">That is what the first consultation is for. It is free.</Desk>
      <JsonLd data={facts} />
    </>
  );
}
