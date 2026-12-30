import { Red_Hat_Display, Red_Hat_Text } from 'next/font/google';
import EntryPopup from '@/components/EntryPopup';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import TabBar from '@/components/TabBar';
import { business } from '@/lib/seo';
import { site } from '@/lib/site';
import './globals.css';

const display = Red_Hat_Display({ subsets: ['latin'], variable: '--font-display' });
const body = Red_Hat_Text({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  applicationName: site.name,
  formatDetection: { telephone: false },
  /* From Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel */
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export const viewport = { themeColor: '#253a66' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`has-chat ${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <TabBar />
        <a className="chat-button" href={site.whatsapp} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
        <EntryPopup />
        <JsonLd data={business} />
      </body>
    </html>
  );
}
