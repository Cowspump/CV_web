import '@fontsource-variable/manrope'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { LocaleProvider } from './i18n'
import { App } from './App'
import './styles.css'

function DismissBootScreen() {
  useEffect(() => {
    const screen = document.getElementById('boot-screen')
    if (!screen) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      screen.remove()
      return
    }
    screen.dataset.ready = 'true'
    screen.setAttribute('aria-hidden', 'true')
    const timer = window.setTimeout(() => screen.remove(), 220)
    return () => window.clearTimeout(timer)
  }, [])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter><LocaleProvider><App /><DismissBootScreen /></LocaleProvider></BrowserRouter></StrictMode>,
)
