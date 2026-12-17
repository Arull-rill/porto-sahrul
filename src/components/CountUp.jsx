import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'

// Angka yang ngitung naik saat masuk layar.
// "81,8" → 0 sampai 81,8 | "4 bln" → 0 sampai 4 + " bln" | "2023–2026" tetap statis.
export default function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const m = String(value).match(/^(\d+(?:,\d+)?)(.*)$/)
    if (!m) return
    const num = parseFloat(m[1].replace(',', '.'))
    if (num >= 1000) return
    const decimals = m[1].includes(',') ? m[1].split(',')[1].length : 0

    const controls = animate(0, num, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals).replace('.', ',') + m[2]
      },
    })
    return () => controls.stop()
  }, [inView, value])

  return <span ref={ref}>{value}</span>
}
