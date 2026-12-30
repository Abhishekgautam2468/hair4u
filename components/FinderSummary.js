'use client';

/* On wide screens one answer always stays open beside its picture */
export default function FinderSummary({ children }) {
  const keepOpen = (e) => {
    if (e.currentTarget.parentNode.open && window.matchMedia('(min-width: 45.01rem)').matches) e.preventDefault();
  };
  return <summary onClick={keepOpen}>{children}</summary>;
}
