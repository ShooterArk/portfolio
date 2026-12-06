import Footer from '@/components/common/Footer';
import Marq2 from '@/components/common/Marq2';
import Header from '@/components/home-personal/Header';
import Clients from '@/components/common/Clients';
import Testimonials from '@/components/home-personal/Testimonials';
import Marq from '@/components/home-personal/Marq';
import About from '@/components/home-personal/About';
import Services from '@/components/home-personal/Services';
import Portfolio from '@/components/home-personal/Portfolio';
import TechStack from '@/components/home-personal/TechStack';
import Newsletter from '@/components/home-personal/NewsLetter';
import type { Metadata } from 'next';
import Numbers from '@/components/common/Numbers';
import ProjectInquiry from '@/components/common/ProjectInquiry';

export const metadata: Metadata = {
  title: 'Syed Yawar Shah | Full Stack Developer | ReactNative, NextJS, NodeJS specialist',
  description:
    'Full-stack developer Syed Yawar Shah builds high-performance web and mobile apps with React, React Native, Next.js and Node.js for startups and enterprises.',
  icons: {
    icon: '/assets/imgs/Yawar-logo.png',
    shortcut: '/assets/imgs/Yawar-logo.png',
  },
};

export default function Home() {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main className="main-bg o-hidden home-personal">
          <Header />
          <Marq />
          <Numbers />
          {/* <div id="about">
            <About />
          </div> */}
          <Testimonials />
          <Portfolio />
          <Clients />
          <div id="services">
            <Services />
          </div>
          <TechStack />
          {/* <Blog /> */}
          {/* <Marq2 /> */}
          <ProjectInquiry />
          {/* <Newsletter /> */}
        </main>
        <Footer />
      </div>
    </div>
  );
}
