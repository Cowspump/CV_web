import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocale } from '../i18n'
import { keyboardRows, type KeyboardState } from '../lib/keyboard'

const Model = lazy(() => import('./Keyboard3D'))

class KeyboardBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function Keyboard({ pressed, flash }: KeyboardState) {
  const { lang, t } = useLocale()
  const [supported, setSupported] = useState(false)
  const [visible, setVisible] = useState(false)
  const [seen, setSeen] = useState(false)
  const [foreground, setForeground] = useState(!document.hidden)
  const [failed, setFailed] = useState(false)
  const region = useRef<HTMLDivElement>(null)
  const fail = useCallback(() => setFailed(true), [])

  useEffect(() => {
    const query = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    function update() {
      setSupported(query.matches && typeof WebGL2RenderingContext !== 'undefined')
    }
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setSeen(true)
    })
    if (region.current) observer.observe(region.current)
    const update = () => setForeground(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const fallback = <div className="keyboard-2d">{keyboardRows(lang).map((row, index) =>
    <div className="keyboard-row" key={index}>{row.map(key => <kbd key={key.code}
      style={{ flex: key.width }}
      data-pressed={pressed.has(key.code)}
      data-flash={flash?.code === key.code ? (flash.correct ? 'correct' : 'error') : undefined}>{key.legend}</kbd>)}</div>,
  )}</div>

  const shouldLoad = supported && !failed && seen

  return <div className="keyboard-view" ref={region} role="img" aria-label={t('keyboard')}>
    {shouldLoad ? <KeyboardBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <Model lang={lang} pressed={pressed} flash={flash} active={visible && foreground} onFailure={fail} />
      </Suspense>
    </KeyboardBoundary> : fallback}
  </div>
}
