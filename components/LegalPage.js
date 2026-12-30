import { mapLink, site } from '@/lib/site';

export const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>;
export const Phone = () => <a className="nowrap" href={site.phoneLink}>{site.phone}</a>;
export const Address = () => <a href={mapLink} target="_blank" rel="noopener">{site.address}</a>;
export const Part = ({ id, title, children }) => <section id={id}><h2>{title}</h2><div>{children}</div></section>;

/* The Privacy Policy and the Terms: headings on the left, plain text on the right */
export default function LegalPage({ title, lead, updated, children }) {
  return (
    <article className="legal">
      <header>
        <div className="wrap">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <p className="updated">Last updated: {updated}</p>
        </div>
      </header>
      <div className="wrap">{children}</div>
    </article>
  );
}
