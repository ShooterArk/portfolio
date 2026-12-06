import Footer from '@/components/common/Footer';
import Marq2 from '@/components/common/Marq2';
// import Blog from '@/components/home-main/Blog';
import Clients from '@/components/common/Clients';
// import Team from '@/components/home-modern-studio/Team';
// import Testimonials from '@/components/home-modern-studio/Testimonials';
import Header from '@/components/page-about/Header';
import Intro from '@/components/page-about/Intro';
import Services from '@/components/page-about/Services';
import type { Metadata } from 'next';
import About from '@/components/home-personal/About';
import Numbers from '@/components/common/Numbers';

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
        <main className="main-bg o-hidden">
          {/* <Header highlight='' title='About Me' /> */}
          {/* <Intro /> */}
          <About />
          {/* <Numbers /> */}
          <Services />
          {/* <Team /> */}
          {/* <Testimonials /> */}
          <Clients />
          {/* <Blog /> */}
          <Marq2 />
        </main>
        <Footer />
      </div>
    </div>
  );
}
