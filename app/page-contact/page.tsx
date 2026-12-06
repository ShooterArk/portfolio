import Footer from '@/components/common/Footer';
import Header from '@/components/page-contact/Header';
import Contact from '@/components/page-contact/Contact';
// import Map from '@/components/page-contact/Map';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'webfolio',
  description:
    'Get in touch with Syed Yawar Shah to discuss your web or mobile app project. Send a message through the form or reach out by email.',
  icons: {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
  },
};

export default function Home() {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main className="main-bg o-hidden">
          <Header />
          <Contact />
          {/* <Map /> */}
        </main>
        <Footer />
      </div>
    </div>
  );
}
