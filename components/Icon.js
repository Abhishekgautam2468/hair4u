import icons from '@/lib/icons.json';

/* Icons from React Icons: Tabler (MIT) and Simple Icons (CC0), kept as plain SVG */
export default function Icon({ name }) {
  const icon = icons[name];
  if (!icon) return null;
  const paint = icon.solid
    ? { fill: 'currentColor', stroke: 'currentColor', strokeWidth: 0 }
    : { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return <svg className="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" {...paint} dangerouslySetInnerHTML={{ __html: icon.body }} />;
}
