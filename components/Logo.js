import Link from 'next/link';

export function Mark() {
  return (
    <svg viewBox="0 0 60 52" aria-hidden="true">
      <path fill="currentColor" d="M27 51c-6 0-9-4.200-8.600-8.800.400-4.600 4.200-6.200 5.800-11C27.500 20.500 32 8 45 1c-8.500 9-12.500 20-13 30.500-.200 4.500 3.400 6.500 3 11.500-.400 4.800-3.200 8-8 8Z" />
      <path fill="currentColor" d="M1 27c7-3.500 14-3.800 21-1.300l-.8 2.300C14.500 25.800 8 25.600 1 27Zm32.500-1.200C42 28.500 50 27.500 59 23c-8 7-17 8.500-25.500 5.600v-2.800Zm0 5.200c5 1.800 10 2 15 .800-5 2.600-10 3-15 1.600V31Z" />
    </svg>
  );
}
export function LogoInside() {
  return <><Mark /><span className="logo-text">Hair4you <span>Clinic</span></span></>;
}
export default function Logo() {
  return <Link className="logo" href="/"><LogoInside /></Link>;
}
