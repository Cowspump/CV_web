import { useCallback, useEffect, useRef, useState, type ComponentProps, type ComponentType, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router'
import { SylvaHero as PublishedSylvaHero } from '@designcodeio/threeui/components/SylvaHero'
import '@designcodeio/threeui/style.css'
import { projects } from '../content/projects'
import { useLocale, type MessageKey } from '../i18n'

// The pinned Community wrapper serves Living Green as its only Sylva variant.
const SylvaHero = PublishedSylvaHero as ComponentType<ComponentProps<typeof PublishedSylvaHero> & { variant: 'living-green' }>
const source = '/landing-pages/inner-green-3d.html'
const dockStyleId = 'portfolio-dock-style'
const controls: [selector: string, label: MessageKey, destination: string][] = [
  ['.dock-mark', 'home', '/'],
  ['.dock-item:nth-child(2)', 'home', '/'],
  ['.dock-item:nth-child(3)', 'about', '/about'],
  ['.dock-item:nth-child(4)', 'projects', '/projects'],
  ['.dock-item--enter', 'contact', '/contact'],
  ['.knob--about', 'open', '/projects#studyhub'],
  ['.card--stove .knob', 'projects', '/projects#work'],
  ['.liquid-button--explore', 'projects', '/projects'],
  ['.liquid-button--play', 'typing', '/typing'],
  ['.scroll', 'tech', '#tech'],
]

const copy: [selector: string, key: MessageKey][] = [
  ['.headline span:first-child i', 'firstName'],
  ['.headline span:nth-child(2) i', 'lastName'],
  ['.lede', 'bio'],
  ['.ghost', 'firstName'],
  ['.card--about .label', 'projects'],
  ['.card--stove .label', 'projects'],
  ['.stat--a dt', 'focusArea'],
  ['.stat--a dd', 'backendAi'],
  ['.stat--b dt', 'skills'],
  ['.stat--b dd', 'mainStack'],
]

export default function SylvaPortfolioHero({ fallback }: { fallback: ReactNode }) {
  const { lang, t } = useLocale()
  const navigate = useNavigate()
  const host = useRef<HTMLDivElement>(null)
  const listeners = useRef<AbortController | null>(null)
  const [unavailable, setUnavailable] = useState(false)

  const localize = useCallback(() => {
    const frame = host.current?.querySelector('iframe')
    const doc = frame?.contentDocument
    if (!doc || new URL(doc.URL).pathname !== source) return

    listeners.current?.abort()
    if (!doc.getElementById('hero')) {
      setUnavailable(true)
      return
    }

    const controller = new AbortController()
    listeners.current = controller
    doc.documentElement.lang = lang
    doc.title = t('name')
    frame.setAttribute('title', t('portfolioHero'))
    doc.querySelector('nav')?.setAttribute('aria-label', t('navigation'))
    if (!doc.getElementById(dockStyleId)) {
      const style = doc.createElement('style')
      style.id = dockStyleId
      style.textContent = `
        .dock-wrap { position: fixed; }
        .js .dock { opacity: 1 !important; }
        .js .dock-item { clip-path: none !important; }
      `
      doc.head.append(style)
    }

    for (const [selector, key] of copy) {
      const element = doc.querySelector(selector)
      if (element) element.textContent = t(key)
    }
    for (const [selector, project] of [['.card--about', projects[1]], ['.card--stove', projects[0]]] as const) {
      const title = doc.querySelector(`${selector} h2`)
      const image = doc.querySelector<HTMLImageElement>(`${selector} img`)
      if (title) title.textContent = project.name
      if (image) {
        if (image.getAttribute('src') !== project.illustration) image.src = project.illustration
        image.alt = t(project.alt)
      }
    }

    for (const [selector, label, destination] of controls) {
      const element = doc.querySelector(selector)
      if (!element) continue
      element.setAttribute('aria-label', t(label))
      if (element.tagName === 'A') element.setAttribute('href', destination)
      const caption = element.querySelector('.lbl, span:not(.glyph)')
      if (caption && !caption.classList.contains('track')) caption.textContent = t(label)
      if (selector === '.scroll' && element.firstChild) element.firstChild.textContent = t('discover')
      element.addEventListener('click', event => {
        event.preventDefault()
        if (destination === '/') {
          window.scrollTo(0, 0)
        } else if (destination.startsWith('#')) {
          navigate({ hash: destination, search: window.location.search })
          document.querySelector<HTMLElement>(destination)?.focus({ preventScroll: true })
        } else {
          // Release the WebGL frame before the router schedules the next page.
          flushSync(() => setUnavailable(true))
          navigate(destination)
        }
      }, { signal: controller.signal })
    }
  }, [lang, navigate, t])

  useEffect(() => {
    const wrapper = host.current
    wrapper?.addEventListener('load', localize, true)
    if (wrapper?.querySelector('iframe')?.contentDocument?.readyState === 'complete') localize()
    return () => {
      wrapper?.removeEventListener('load', localize, true)
      listeners.current?.abort()
    }
  }, [localize])

  if (unavailable) return fallback

  return <div className="shader-frame" ref={host}>
    <h1 className="sr-only">{t('name')}</h1>
    <SylvaHero
      variant="living-green"
      headingFont="lexend"
      bodyFont="lexend"
      headingWeight="300"
      bodyWeight="300"
      primaryColor="#ffffff"
      headingSize={63}
      bodySize={16.5}
      headingLetterSpacing={-0.006}
    />
  </div>
}
