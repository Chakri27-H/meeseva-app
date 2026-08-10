import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { WhatsAppPage } from '@/pages/WhatsAppPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ProfileCheckPage } from '@/pages/ProfileCheckPage'
import { CentresPage } from '@/pages/CentresPage'
import { AccessibilityBar } from '@/components/accessibility-bar'
import { ToastHost } from '@/lib/toast'

/**
 * Land at the top of each new page, unless the link carried a hash, in which
 * case go to that section instead. Waits a frame so the incoming page has
 * painted and the target exists.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const id = hash.slice(1)
    if (!id) {
      window.scrollTo({ top: 0 })
      return
    }
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo({ top: 0 })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      {/* constant across every route */}
      <AccessibilityBar />
      <ToastHost />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/whatsapp" element={<WhatsAppPage />} />
        <Route path="/profile" element={<ProfilePage />} />

        {/* check profile api my side*/}
        {/* <Route path="/profile/check" element={<ProfileCheckPage />} /> */}
        <Route path="/centres" element={<CentresPage />} />
      </Routes>
    </>
  )
}

export default App
