import { useReveal } from '../hooks/useReveal'
import { featuredProject, projects } from '../data/content'
import TiltCard from './TiltCard'

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/.*$/, '')

function Links({ url, repo }) {
  if (!url && !repo) return null
  return (
    <div className="project-links">
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          Buka website <span aria-hidden="true">&#8599;</span>
        </a>
      )}
      {repo && (
        <a href={repo} target="_blank" rel="noopener noreferrer">
          Lihat kode <span aria-hidden="true">&#8599;</span>
        </a>
      )}
    </div>
  )
}

export default function Projects() {
  const revealRef = useReveal()

  return (
    <section className="section" id="proyek">
      <div className="wrap section-grid">
        <div className="section-label">
          <span className="spec-index">SEC.03</span>
          <span className="label-num">Proyek</span>
        </div>

        <div className="section-content reveal" ref={revealRef}>
          <TiltCard className="project-feature" max={2.5}>
            <div className="feature-copy">
              <span className="project-tag">{featuredProject.tag}</span>
              <h3>{featuredProject.title}</h3>
              <p>{featuredProject.description}</p>
              <ul className="project-tech">
                {featuredProject.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <Links url={featuredProject.url} repo={featuredProject.repo} />
            </div>
            <div className="feature-visual">
              <div className="feature-visual-inner">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.alt}
                  loading="lazy"
                  width="900"
                  height="509"
                />
              </div>
            </div>
          </TiltCard>

          <div className="project-grid">
            {projects.map((p, i) => (
              <TiltCard className="project-card" key={p.title} delay={(i % 2) * 0.1}>
                <div className="project-shot">
                  <div className="shot-bar">
                    <span></span>
                    <span></span>
                    <span></span>
                    {p.url && <em className="shot-host">{hostOf(p.url)}</em>}
                  </div>
                  <img src={p.image} alt={p.alt} loading="lazy" width="900" height="509" />
                </div>
                <div className="project-card-body">
                  <div className="project-head">
                    <h3>{p.title}</h3>
                    <span className="project-tag">{p.tag}</span>
                  </div>
                  <p>{p.description}</p>
                  <ul className="project-tech">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <Links url={p.url} repo={p.repo} />
                </div>
              </TiltCard>
            ))}
          </div>

          <p className="project-footnote">
            Kode lengkap dan proyek lainnya ada di{' '}
            <a href="https://github.com/Arull-rill" target="_blank" rel="noopener noreferrer">
              github.com/Arull-rill
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}