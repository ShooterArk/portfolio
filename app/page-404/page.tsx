import Error from '@/components/page-404/Error';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'webfolio',
};

export default function Home() {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main className="main-bg o-hidden">
          <Error />
        </main>
      </div>
    </div>
  );
}
