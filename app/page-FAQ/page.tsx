import Footer from '@/components/common/Footer';
import Marq2 from '@/components/common/Marq2';
import Clients from '@/components/common/Clients';
import Header from '@/components/page-FAQ/Header';
import FAQS from '@/components/page-FAQ/FAQS';
import Numbers from '@/components/page-FAQ/Numbers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'webfolio',
};

export default function Home() {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main className="main-bg o-hidden">
          <Header />
          <FAQS />
          <Numbers />
          <Clients />
          <Marq2 />
        </main>
        <Footer />
      </div>
    </div>
  );
}
