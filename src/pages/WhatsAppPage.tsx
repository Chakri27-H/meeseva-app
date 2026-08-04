import { useEffect } from 'react'
import { WhatsAppDemo } from '@/components/whatsapp-demo'

export function WhatsAppPage() {
  useEffect(() => {
    const prev = document.title
    document.title = 'MeeSeva on WhatsApp | Government of Telangana'
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <main id="main-content" tabIndex={-1}>
      <WhatsAppDemo />
    </main>
  )
}
