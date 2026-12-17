import { useEffect } from 'react'
import Lenis from 'lenis'

// Smooth scroll. Link anchor (#proyek dst) ikut di-handle Lenis,
// offset -90 biar judul section nggak ketutup header fixed.
export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -90 } })
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
    }
  }, [])
}
