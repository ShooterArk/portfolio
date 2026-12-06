import './globals.css';

import Script from 'next/script';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Lines from '@/components/common/Lines';
import ProgressScroll from '@/components/common/ProgressScroll';
import Cursor from '@/components/common/cusor';
import Navbar from '@/components/common/Navbar';
import { RootRefProvider } from '@/components/common/RootRefContext';
import { PostHogProvider } from '@/helpers/posthog-provider';
import type { Metadata } from 'next';

// Self-hosted and preloaded by next/font (no request to Google at runtime).
// No `weight` means the variable font: one file covers every weight 200–800.
// Applied as a class on <body>, which outranks style.css's `body { font-family }`.
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
});

// Site-wide fallback; pages override `description` with their own.
export const metadata: Metadata = {
  description:
    'Syed Yawar Shah is a full-stack developer building high-performance web and mobile applications with React, React Native, Next.js and Node.js.',
};

// Linked directly rather than through plugins.css, whose @import chain made the
// browser fetch these one round trip late. Order matters: style.css comes last.
// Dropped from the old chain as unused: pe-icon-7-stroke, magnific-popup,
// justifiedGallery, YouTubePopUp.
const stylesheets = [
  '/assets/css/plugins/bootstrap.min.css',
  '/assets/css/plugins/animate.min.css',
  '/assets/css/plugins/themify-icons.css',
  '/assets/css/plugins/fontawesome-all.min.css',
  '/assets/css/plugins/swiper.min.css',
  '/assets/css/style.css',
];

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <PostHogProvider>
        <RootRefProvider>
          <body className={jakarta.className} suppressHydrationWarning>
            {stylesheets.map((href) => (
              <link key={href} rel="stylesheet" href={href} precedence="default" />
            ))}
            <Cursor />
            <ProgressScroll />
            <Lines />
            <Navbar />
            {children}
            {/* WOW.js reveal-on-scroll for `.wow` elements, all below the fold.
                Everything else the template loaded globally (Bootstrap JS, GSAP
                x2, TweenMax, ScrollSmoother, Isotope, imagesLoaded, Splitting,
                countdown, charming) was unused: components import gsap and
                isotope-layout from npm. lazyOnload so it never competes with
                first paint and runs after the page has hydrated. */}
            <Script src="/assets/js/wow-init.js" strategy="lazyOnload" />
          </body>
        </RootRefProvider>
      </PostHogProvider>
    </html>
  );
}
