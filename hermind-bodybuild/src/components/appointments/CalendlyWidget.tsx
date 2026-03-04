import { useEffect } from 'react'
import type { Service } from '../../types'

interface Props {
  service: Service
}

// Replace this with your actual Calendly account URL
const BASE_CALENDLY_URL = 'https://calendly.com/hermind-bodybuild'

export default function CalendlyWidget({ service }: Props) {
  const calendlyUrl = service.calendlyUrl ?? `${BASE_CALENDLY_URL}/${service.type}`

  useEffect(() => {
    // Load Calendly embed script
    const existing = document.getElementById('calendly-script')
    if (!existing) {
      const script = document.createElement('script')
      script.id = 'calendly-script'
      script.src = 'https://assets.calendly.com/assets/external/widget.js'
      script.async = true
      document.head.appendChild(script)
    }

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    document.head.appendChild(link)

    return () => {
      // Cleanup link on unmount
      document.head.removeChild(link)
    }
  }, [])

  return (
    <div className="calendly-inline-widget w-full rounded-2xl overflow-hidden border border-plum-100"
      data-url={`${calendlyUrl}?hide_gdpr_banner=1&primary_color=5C1A3A`}
      style={{ minWidth: '320px', height: '700px' }}
    />
  )
}
