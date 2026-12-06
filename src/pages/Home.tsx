import { Link } from 'react-router'
import { useLocale } from '../i18n'
import { MarqueeAlongSvgPath } from '../components/ui/marquee-along-svg-path'

import { LeetCode } from '../components/LeetCode'

const technologies = ['Unity', 'C#', 'Python', 'FastAPI', 'C++', 'React', 'JavaScript', '21st.dev', 'Cursor', 'Claude', 'Codex', 'PostgreSQL', 'Docker', 'Git']
const wave = 'M -350 140 C -70 290 90 10 300 80 S 620 240 830 140 S 1130 10 1510 130'

export function Home() {
  const { t } = useLocale()
  return <article className="page home-page">
    <section className="hero">
      <div className="hero-name">
        <h1>{t('name')}<span>.</span></h1>
      </div>
      <Link className="hero-key" to="/typing">
        <span aria-hidden="true">↵</span>
        <span>{t('typing')}</span>
      </Link>
      <div className="hero-intro">
        <h2>{t('role')}</h2>
        <p>{t('bio')}</p>
        <p className="hero-location">{t('location')}</p>
        <div className="actions">
          <Link className="primary" to="/projects">{t('projects')} <span aria-hidden="true">↗</span></Link>
          <Link className="secondary" to="/contact">{t('contact')}</Link>
        </div>
      </div>
    </section>
    <section id="tech" className="technology">
      <h2>{t('tech')}</h2>
      <MarqueeAlongSvgPath items={technologies} path={wave} draggable slowdownOnHover />
    </section>
    <LeetCode />
  </article>
}
