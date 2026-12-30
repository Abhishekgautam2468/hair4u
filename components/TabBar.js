'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Icon from './Icon';
import NavLink from './NavLink';

const tabs = [['/', 'Home', 'home'], ['/treatments', 'Treatments', 'heart'], ['/contact', 'Book', 'calendar'], ['/results', 'Results', 'photo'], ['/about', 'About', 'users']];

/* Pages seen since the site was opened, so the Book page knows whether "back" stays on the site */
export let seen = 0;

/* Phone and tablet menu at the foot of the screen. The marker slides to the open page. */
export default function TabBar() {
  const path = usePathname();
  const at = tabs.findIndex(([href]) => href === path);

  useEffect(() => { seen += 1; }, [path]);

  /* Scrolling down tucks the bar away; scrolling up, or reaching the top or the end, brings it back */
  useEffect(() => {
    const root = document.documentElement;
    let turnedAt = window.scrollY, lastY = turnedAt, goingDown = false;
    root.classList.remove('bar-away');
    const onScroll = () => {
      const end = root.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, end)); /* ignore the iPhone bounce */
      if (y === lastY) return;
      if ((y > lastY) !== goingDown) { goingDown = y > lastY; turnedAt = lastY; }
      lastY = y;
      if (y < 80 || y > end - 40) root.classList.remove('bar-away');
      else if (Math.abs(y - turnedAt) > (goingDown ? 24 : 12)) root.classList.toggle('bar-away', goingDown);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  return (
    <nav className={'tab-bar' + (at === 2 ? ' at-book' : '')} aria-label="Quick menu" style={at < 0 ? undefined : { '--at': at }}>
      {at >= 0 && <span className="tab-mark" aria-hidden="true" />}
      {tabs.map(([href, name, icon]) => (
        <NavLink key={href} href={href} className={href === '/contact' ? 'tab-book' : undefined}><Icon name={icon} /><span>{name}</span></NavLink>
      ))}
    </nav>
  );
}
