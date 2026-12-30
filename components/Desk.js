import Icon from './Icon';
import { Mark } from './Logo';
import { BookLink } from './NavLink';
import PlayOnce from './PlayOnce';

/* The blue booking card that closes a page */
export default function Desk({ title, children }) {
  return (
    <PlayOnce as="section" className="desk">
      <div className="wrap">
        <div className="desk-card">
          <Mark />
          <div className="stack">
            <h2>{title}</h2>
            <p>{children}</p>
            <BookLink className="button light"><Icon name="calendar" />Book free consultation</BookLink>
          </div>
        </div>
      </div>
    </PlayOnce>
  );
}
