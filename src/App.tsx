import { lazy, Suspense, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import { LanguageSwitcher, useLocale, type MessageKey } from './i18n'
import { Home } from './pages/Home'
import { AboutContent, ContactContent, PrivacyContent, ProjectsContent } from './pages/Portfolio'
import { cn, readPreference, writePreference } from './lib/utils'

const navigation = [
  ['/', 'home'], ['/about', 'about'], ['/projects', 'projects'], ['/typing', 'typing'], ['/contact', 'contact'],
] as const

export function Page({ title, children, compact }: { title: MessageKey; children?: ReactNode; compact?: boolean }) {
  const { t } = useLocale()
  return <article className={cn("page", compact && "page-compact")}><h1>{t(title)}</h1>{children}</article>
}

const Typing = lazy(() => import('./pages/Typing'))

const contents = { about: AboutContent, projects: ProjectsContent, contact: ContactContent, privacy: PrivacyContent }

export function App() {
  const { t } = useLocale()
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)
  const headerRef = useRef<HTMLElement>(null)
  const [theme, setTheme] = useState(() => readPreference('portfolio-theme') === 'light' ? 'light' : 'dark')
  const section = [...navigation, ['/privacy', 'privacy'] as const].find(([path]) => path === pathname.replace(/\/$/, '') || path === pathname)?.[1] ?? 'missing'
  const description = section === 'home' ? t('bio') : `${t(section)} · ${t('name')} · ${t('role')}`

  useLayoutEffect(() => {
    document.title = `${t(section)} · ${t('name')}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [t, section, description])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    writePreference('portfolio-theme', theme)
  }, [theme])

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    const root = document.documentElement
    const measure = () => root.style.setProperty('--site-header-height', `${header.offsetHeight}px`)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--site-header-height')
    }
  }, [])

  useLayoutEffect(() => {
    if (previousPath.current !== pathname) {
      document.getElementById('main')?.focus({ preventScroll: true })
      previousPath.current = pathname
    }
    if (!hash) window.scrollTo(0, 0)
    else document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [pathname, hash])

  return <>
    <a className="skip" href="#main">{t('skip')}</a>
    <header className="site-header-shell" ref={headerRef}>
      <div className="site-header">
        <Link className="wordmark" to="/">{t('name')}<span>.</span></Link>
        <nav aria-label={t('navigation')}>
          {navigation.map(([path, label]) => <NavLink className={({ isActive }) => cn(isActive && 'current')} key={path} end to={path}>{t(label)}</NavLink>)}
        </nav>
        <div className="preferences">
          <LanguageSwitcher />
          <button type="button" aria-label={t('theme')} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <span className="theme-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/typing" element={<Page title="typing" compact><Suspense fallback={<p role="status">{t('loading')}</p>}><Typing /></Suspense></Page>} />
        {Object.entries(contents).map(([path, Content]) => <Route key={path} path={`/${path}`} element={<Page title={path as keyof typeof contents}><Content /></Page>} />)}
        <Route path="*" element={<Page title="missing"><Link to="/">{t('back')}</Link></Page>} />
      </Routes>
    </main>
    <footer className="site-footer"><Link to="/">{t('name')}</Link><Link to="/privacy">{t('privacy')}</Link></footer>
  </>
}
