'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('cookies-accepted')
    if (!accepted) setTimeout(() => setVisible(true), 1500)
  }, [])

  const accept = () => { localStorage.setItem("cookies-accepted", "true"); setVisible(false) }
  const decline = () => { localStorage.setItem("cookies-accepted", "false"); setVisible(false) }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }} role='dialog' aria-label='Cookie notice'
          className='fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur border-t border-slate-200 px-4 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]'>
          <div className='max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3'>
            <p className='text-sm text-slate-700'>
              We use cookies to improve your experience.
              <a href='/privacy' className='text-blue-700 underline ml-1'>Learn more</a>
            </p>
            <div className='flex gap-2 shrink-0 self-end sm:self-auto'>
              <button onClick={decline} className='border border-slate-300 text-slate-700 text-sm font-medium px-4 py-2.5 rounded-md'>
                Decline
              </button>
              <button onClick={accept} className='bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-md'>
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
