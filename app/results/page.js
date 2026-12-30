import Desk from '@/components/Desk';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { HappyPatients } from '@/components/Sections';
import Stories from '@/components/Stories';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  path: '/results',
  title: 'Hair Transplant Before & After Results | Hair4you Clinic',
  description: 'Compare before and after pictures for receding hairlines, thinning crowns, widening partings and baldness, and see what shapes the result of a hair transplant.',
});

export default function Results() {
  return (
    <>
      <HappyPatients />

      <Stories />

      <section className="section">
        <div className="wrap">
          <h2>What shapes your result</h2>
          <ul className="principles three">
            <li><Icon name="cause" /><h3>The cause</h3><p>Hair loss that is still active may need treating before or alongside a transplant.</p></li>
            <li><Icon name="fue" /><h3>Your donor hair</h3><p>The hair at the back and sides decides how much can be moved.</p></li>
            <li><Icon name="heart" /><h3>Your aftercare</h3><p>The first weeks matter most. You will go home with clear instructions.</p></li>
          </ul>
        </div>
      </section>

      <Desk title="What could change for you?">A scalp analysis shows what is realistic for your hair.</Desk>
      <JsonLd data={crumbs('Results', '/results')} />
    </>
  );
}
