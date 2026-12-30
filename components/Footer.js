import Link from 'next/link';
import { mapLink, site } from '@/lib/site';
import { pages } from './Header';
import Icon from './Icon';
import Logo from './Logo';
import NavLink from './NavLink';

const socials = [['whatsapp', 'WhatsApp'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['youtube', 'YouTube']];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div className="footer-brand">
            <Logo />
            <ul className="socials" aria-label="Social media">
              {socials.map(([key, name]) => (
                <li key={key}>
                  {site[key]
                    ? <a className="social" href={site[key]} target="_blank" rel="noopener" aria-label={name}><Icon name={key} /></a>
                    : <a className="social is-missing" aria-label={`${name}, link to be added`}><Icon name={key} /></a>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul className="reach">
              <li><Icon name="phone" /><span><a href={site.phoneLink}>{site.phone}</a></span></li>
              <li><Icon name="clock" /><span>{site.hours}</span></li>
              <li><Icon name="mail" /><span><a href={`mailto:${site.email}`}>{site.email}</a></span></li>
              <li><Icon name="pin" /><span><a href={mapLink} target="_blank" rel="noopener">{site.address}</a></span></li>
            </ul>
          </div>
          <nav aria-label="Pages">
            <h2>Pages</h2>
            <ul>{pages.map(([href, name]) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Treatments">
            <h2>Treatments</h2>
            <ul>
              <li><Link href="/treatments#fue">FUE</Link></li>
              <li><Link href="/treatments#dhi">DHI</Link></li>
              <li><Link href="/treatments#prp">PRP therapy</Link></li>
              <li><Link href="/treatments">All treatments</Link></li>
            </ul>
          </nav>
        </div>
        <div className="small-print">
          <p>© 2026 {site.name}</p>
          <ul>
            <li><NavLink href="/privacy">Privacy Policy</NavLink></li>
            <li><NavLink href="/terms">Terms &amp; Conditions</NavLink></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
