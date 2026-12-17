import { lazy, Suspense } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Magnetic from './Magnetic'
import useCan3D from '../hooks/useCan3D'

// three.js baru di-download kalau perangkat memang kuat (lihat useCan3D)
const HeroScene = lazy(() => import('./HeroScene'))

const ease = [0.22, 1, 0.36, 1]
const wordVariants = {
  hidden: { y: '115%' },
  show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 0.2 + i * 0.07, ease } }),
}

// Judul muncul kata per kata dari balik "masker"
function Words({ text, offset = 0 }) {
  return text.split(' ').map((w, i) => (
    <span className="word" key={w + i} aria-hidden="true">
      <motion.span
        className="word-in"
        custom={offset + i}
        variants={wordVariants}
        initial="hidden"
        animate="show"
      >
        {w}
      </motion.span>
    </span>
  ))
}

export default function Hero() {
  const can3D = useCan3D()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 800], [0, 140])

  return (
    <section className="hero" id="top">
      <motion.div className="hero-bg" style={{ y: bgY }} aria-hidden="true" />

      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="hero-pill rise" style={{ '--i': 0 }}>
            <span className="status-dot" aria-hidden="true"></span>
            Terbuka untuk peluang kerja
          </p>

          <h1 className="hero-h1" aria-label="Sahrul Hidayat. Bangun web dari nol sampai jalan.">
            <span className="hero-line">
              <Words text="Sahrul Hidayat." />
            </span>
            <span className="hero-line hero-h1-muted">
              <Words text="Bangun web dari nol sampai jalan." offset={2} />
            </span>
          </h1>

          <p className="hero-sub rise" style={{ '--i': 6 }}>
            Fresh graduate Rekayasa Perangkat Lunak dari SMK ICB Cinta Teknika, Bandung.
            Terbiasa mengerjakan proyek dari rancangan database sampai tampilan jadi,
            pakai PHP, Laravel, React, dan MySQL.
          </p>

          <div className="hero-actions rise" style={{ '--i': 7 }}>
            <Magnetic>
              <a href="#proyek" className="btn btn-primary">Lihat proyek</a>
            </Magnetic>
            <Magnetic>
              <a href="#kontak" className="btn btn-ghost">Hubungi saya</a>
            </Magnetic>
          </div>

          <div className="hero-meta rise" style={{ '--i': 8 }}>
            <span>Bandung, Indonesia</span>
            <span className="meta-sep">·</span>
            <a href="https://github.com/Arull-rill" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span className="meta-sep">·</span>
            <a
              href="https://www.linkedin.com/in/sahrul-hidayat-818217401"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual rise" style={{ '--i': 3 }}>
          <div className="hero-arch">
            <img
              src="/assets/profile.jpg"
              alt="Foto Sahrul Hidayat"
              className="photo"
              width="480"
              height="600"
            />
          </div>
          <div className="hero-chip">PHP · Laravel · React · MySQL</div>

          {can3D ? (
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          ) : (
            <div className="orb-fallback" aria-hidden="true"></div>
          )}
        </div>
      </div>
    </section>
  )
}