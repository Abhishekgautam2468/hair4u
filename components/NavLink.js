'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/* A link that knows when it points to the page being read */
export default function NavLink({ href, ...rest }) {
  return <Link href={href} aria-current={usePathname() === href ? 'page' : undefined} {...rest} />;
}

/* "Book" buttons: to the Book page, or straight to the form when already there */
export function BookLink(props) {
  return <Link href={usePathname() === '/contact' ? '#contact-form' : '/contact'} {...props} />;
}
