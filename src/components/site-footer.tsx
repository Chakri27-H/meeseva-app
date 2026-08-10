import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MeeSevaLogo } from './meeseva-logo'
import { HappeningMascot } from './happening-mascot'
import { useLang } from '@/lib/i18n'

const LINK_KEYS = ['footer.link.lifeServices', 'footer.link.centres', 'footer.link.grievances']

const container = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export function SiteFooter({ onGoHome }: { onGoHome: () => void }) {
  const { t } = useLang()
  const contentRef = useRef<HTMLElement>(null)
  const [h, setH] = useState(0)

  // Measure the footer's real height so the scroll-reveal math adapts to
  // content, language and viewport instead of a hard-coded vh.
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const update = () => setH(el.offsetHeight)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const ready = h > 0

  return (
    <div
      id="footer"
      className="relative"
      style={{ height: ready ? h : undefined, clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <div
        className="relative"
        style={ready ? { height: `calc(100vh + ${h}px)`, top: '-100vh' } : undefined}
      >
        <div className="sticky" style={ready ? { height: h, top: `calc(100vh - ${h}px)` } : undefined}>
          <motion.footer
            ref={contentRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
            className="bg-brand-deep text-sm text-white/60"
          >
            <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8">
              <div className="grid grid-cols-1 gap-11 md:grid-cols-[2fr_1fr_1fr]">
                <motion.div variants={item}>
                  <MeeSevaLogo onLight={false} className="mb-4" />
                  <p className="max-w-sm leading-relaxed">{t('footer.desc')}</p>
                </motion.div>
                <motion.div variants={item}>
                  <h5 className="mb-4 text-[15px] font-semibold text-white">{t('footer.explore')}</h5>
                  {LINK_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={onGoHome}
                      className="block cursor-pointer py-1.5 text-left transition-colors hover:text-white"
                    >
                      {t(k)}
                    </button>
                  ))}
                </motion.div>
                <motion.div variants={item}>
                  <h5 className="mb-4 text-[15px] font-semibold text-white">{t('footer.contact')}</h5>
                  <a href="tel:18001234567" className="block py-1.5 transition-colors hover:text-white">
                    1800 123 4567
                  </a>
                  <a
                    href="mailto:help@meeseva.telangana.gov.in"
                    className="block py-1.5 transition-colors hover:text-white"
                  >
                    help@meeseva.telangana.gov.in
                  </a>
                  <span className="block py-1.5">{t('footer.hours')}</span>
                </motion.div>
              </div>
              <motion.div
                variants={item}
                className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[13px]"
              >
                <span>{t('footer.copyright')}</span>
                <span className="flex items-center gap-2.5 text-white/55">
                  <HappeningMascot className="h-6 w-6" />
                  <span>
                    Handcrafted by <span className="font-medium text-white/85">Happening</span>
                  </span>
                </span>
              </motion.div>
            </div>
          </motion.footer>
        </div>
      </div>
    </div>
  )
}
