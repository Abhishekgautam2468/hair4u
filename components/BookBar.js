'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { site } from '@/lib/site';
import Icon from './Icon';
import { seen } from './TabBar';

/* Phones: the Book page's own top bar */
export default function BookBar() {
  const router = useRouter();
  const back = (e) => { if (seen > 1) { e.preventDefault(); router.back(); } };
  return (
    <div className="book-bar">
      <Link className="book-back" href="/" aria-label="Back" onClick={back}><Icon name="back" /></Link>
      <p>Book consultation</p>
      <a href={site.phoneLink} aria-label="Call us"><Icon name="phone" /></a>
    </div>
  );
}
