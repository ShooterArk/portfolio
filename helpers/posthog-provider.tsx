'use client'

import type { PostHog } from 'posthog-js'
import { usePathname } from 'next/navigation'
import { useEffect, Suspense, type ReactNode } from 'react'

// posthog-js (with its session recorder) is ~400 KB of JS. Nothing renders
// from it, so it's imported once the browser is idle after load instead of
// being part of the initial bundle, keeping it off the LCP critical path.
let client: Promise<PostHog | null> | null = null

function loadPostHog(): Promise<PostHog | null> {
  if (!client) {
    client = new Promise((resolve) => {
      const key = process.env.NEXT_PUBLIC_POSTHOG_KEY
      if (!key) return resolve(null)

      const start = () =>
        import('posthog-js')
          .then(({ default: posthog }) => {
            posthog.init(key, {
              api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
              defaults: '2026-05-30',
              capture_pageview: false,
              capture_pageleave: true,
            })
            resolve(posthog)
          })
          .catch(() => resolve(null))

      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(start, { timeout: 4000 })
      } else {
        setTimeout(start, 2000)
      }
    })
  }
  return client
}

function PostHogPageView() {
  const pathname = usePathname()

  useEffect(() => {
    loadPostHog().then((ph) => ph?.capture('$pageview', { $current_url: pathname }))
  }, [pathname])

  return null
}

export function PostHogProvider({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      {children}
    </>
  )
}
