'use client'

import type { ComponentPropsWithoutRef } from 'react'

export default function EmailButton(props: Omit<ComponentPropsWithoutRef<'button'>, 'onClick' | 'type'>) {
  function openEmail() {
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void }
    analytics.gtag?.('event', 'contact_email_click')
    window.location.href = `mailto:${atob('c2lqb21vbjcwMEBnbWFpbC5jb20=')}`
  }

  return <button {...props} type="button" onClick={openEmail} />
}
