import './globals.css';

import { PostHogProvider } from '@/helpers/posthog-provider';

export default function RootLayout({ children }) {
  return <html lang="en">
    <PostHogProvider>{children}</PostHogProvider>
  </html>;
}
