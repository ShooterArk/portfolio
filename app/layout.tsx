import './globals.css';

import Script from 'next/script';
import Lines from '@/components/common/Lines';
import ProgressScroll from '@/components/common/ProgressScroll';
import Cursor from '@/components/common/cusor';
import Navbar from '@/components/common/Navbar';
import { RootRefProvider } from '@/components/common/RootRefContext';
import { PostHogProvider } from '@/helpers/posthog-provider';
import type { Metadata } from 'next';

// Site-wide fallback; pages override `description` with their own.
export const metadata: Metadata = {
  description:
    'Syed Yawar Shah is a full-stack developer building high-performance web and mobile applications with React, React Native, Next.js and Node.js.',
};

const stylesheets = [
  '/assets/css/plugins.css',
  '/assets/css/style.css',
  // 'https://fonts.googleapis.com/css?family=Poppins:100,200,300,400,500,600,700,800,900&display=swap',
  'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200;300;400;500;600;700&display=swap',
];

// Order matters: plugins.js / TweenMax / gsap etc. must load before scripts.js.
const beforeInteractiveScripts = [
  '/assets/js/ScrollTrigger.min.js',
  '/assets/js/ScrollSmoother.min.js',
  '/assets/js/plugins.js',
  '/assets/js/TweenMax.min.js',
  '/assets/js/charming.min.js',
  '/assets/js/countdown.js',
  '/assets/js/gsap.min.js',
  '/assets/js/splitting.min.js',
  '/assets/js/isotope.pkgd.min.js',
  '/assets/js/imgReveal/imagesloaded.pkgd.min.js',
];

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <PostHogProvider>
        <RootRefProvider>
          <body suppressHydrationWarning>
            {stylesheets.map((href) => (
              <link key={href} rel="stylesheet" href={href} precedence="default" />
            ))}
            <Cursor />
            <ProgressScroll />
            <Lines />
            <Navbar />
            {children}
            {beforeInteractiveScripts.map((src) => (
              <Script key={src} src={src} strategy="beforeInteractive" />
            ))}
            {/* lazyOnload: scripts.js (WOW etc.) mutates page DOM, so it must run
                after the page segment hydrates — the layout hydrates first. */}
            <Script src="/assets/js/scripts.js" strategy="lazyOnload" />
          </body>
        </RootRefProvider>
      </PostHogProvider>
    </html>
  );
}
