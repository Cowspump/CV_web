import { lazy, Suspense } from 'react'
import { useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useLocale } from '../i18n'
import { TechnologyMarquee } from '../components/TechnologyMarquee'

import { LeetCode } from '../components/LeetCode'

const SylvaPortfolioHero = lazy(() => import('../components/SylvaPortfolioHero'))


export function Home() {
  const { t } = useLocale()
  const reduce = useReducedMotion()
  const fallback = <section className="hero home-fallback">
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
  return <article className="page home-page">
    {reduce ? fallback : <Suspense fallback={fallback}><SylvaPortfolioHero fallback={fallback} /></Suspense>}
    <section id="tech" className="technology" tabIndex={-1}>
      <h2>{t('tech')}</h2>
      <TechnologyMarquee />
    </section>
    <LeetCode />
  </article>
}
