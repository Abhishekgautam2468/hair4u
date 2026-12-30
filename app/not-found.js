import Link from 'next/link';

export const metadata = { title: 'Page not found | Hair4you Clinic' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack">
        <h1>This page isn’t here</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <div className="actions"><Link className="button" href="/">Go to the home page</Link></div>
      </div>
    </section>
  );
}
