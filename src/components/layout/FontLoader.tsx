'use client'

import { useEffect } from 'react'
import { getGoogleFontUrl, defaultFont } from '@/lib/fonts'

export function FontLoader() {
  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(data => {
        const font = data?.siteFont || defaultFont
        const linkId = 'dynamic-google-font'
        let link = document.getElementById(linkId) as HTMLLinkElement | null
        if (!link) {
          link = document.createElement('link')
          link.id = linkId
          link.rel = 'stylesheet'
          document.head.appendChild(link)
        }
        link.href = getGoogleFontUrl(font)
        document.documentElement.style.setProperty('--font-serif', `"${font}", Georgia, serif`)
      })
      .catch(() => {})
  }, [])

  return null
}
