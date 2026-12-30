import { site } from '@/lib/site';
import Icon from './Icon';
import Logo from './Logo';
import NavLink, { BookLink } from './NavLink';

export const pages = [['/', 'Home'], ['/about', 'About'], ['/treatments', 'Treatments'], ['/results', 'Results'], ['/contact', 'Contact']];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Logo />
        <nav className="site-nav" aria-label="Main">
          {pages.map(([href, name]) => <NavLink key={href} href={href}>{name}</NavLink>)}
          <BookLink className="button"><Icon name="calendar" />Book free consultation</BookLink>
        </nav>
        {/* Phones and tablets only */}
        <a className="head-call" href={site.phoneLink}><Icon name="phone" />Call us</a>
      </div>
    </header>
  );
}
