export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Runs play() the first time an element comes into view. Returns the clean-up. */
export function onArrival(el, play) {
  if (calm()) return undefined;
  const watch = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    watch.disconnect();
    play();
  }, { threshold: 0.3 });
  watch.observe(el);
  return () => watch.disconnect();
}
