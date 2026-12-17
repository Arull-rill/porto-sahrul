import { useEffect, useState } from 'react'

// 3D cuma nyala di desktop yang cukup kuat, WebGL tersedia,
// dan user nggak minta animasi dikurangi. Selain itu pakai fallback statis.
export default function useCan3D() {
  const [ok, setOk] = useState(false)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 901px)').matches
    const calm = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cores = (navigator.hardwareConcurrency || 4) >= 4
    const mem = (navigator.deviceMemory || 4) >= 4
    let gl = false
    try {
      const c = document.createElement('canvas')
      gl = !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      gl = false
    }
    setOk(wide && calm && cores && mem && gl)
  }, [])

  return ok
}
