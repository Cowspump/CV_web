// Nimbus UI Liquid Navbar · Waterline, adapted from the supplied source.
// Original design by guglielmogiannattasio.it.
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { initWater, makeWater, PAD, stepWater } from './water'
import './liquid-navbar.css'

type NimbusFx = 'plane' | 'drop' | 'spin' | 'glow' | 'wave' | 'pop' | 'none'

export type LiquidNavItem = {
  label: string
  href?: string
  icon?: ReactNode
  fx?: NimbusFx
}

interface LiquidNavbarProps {
  items: LiquidNavItem[]
  active?: number
  defaultActive?: number
  onChange?: (index: number, item: LiquidNavItem) => void
  label: string
  tone?: 'light' | 'dark'
  compact?: boolean
  className?: string
}

const icon = (content: ReactNode) =>
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
    strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {content}
  </svg>

export const NimbusIcons = {
  home: icon(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M6 9.6V20h12V9.6" /><path className="nv-door" d="M10 20v-5h4v5Z" /></>),
  globe: icon(<><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17" /></>),
  work: icon(<><rect x="4" y="7" width="16" height="13" rx="2" /><path d="M9 7V5h6v2M4 13h16m-9-1v2h2v-2" /></>),
  typing: icon(<><rect x="2.5" y="6.5" width="19" height="11" rx="2" /><path d="M6 10h1m4 0h1m4 0h1M6 14h1m3 0h8" /></>),
  plane: icon(<path d="M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13" />),
}

export function LiquidNavbar({
  items, active, defaultActive = 0, onChange, label, tone = 'light', compact, className,
}: LiquidNavbarProps) {
  const [inner, setInner] = useState(defaultActive)
  const current = active ?? inner
  const [gpu, setGpu] = useState(false)
  const [fx, setFx] = useState({ index: -1, count: 0 })
  const filterId = useId().replace(/:/g, '')
  const nav = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const fallback = useRef<HTMLSpanElement>(null)
  const links = useRef<(HTMLElement | null)[]>([])
  const water = useRef(makeWater())
  const renderer = useRef<ReturnType<typeof initWater>>(null)
  const raf = useRef(0)
  const visible = useRef(true)
  const dark = useRef(tone === 'dark')

  const draw = useCallback(() => {
    const state = water.current
    if (!state.width || !state.height) return
    if (renderer.current) {
      renderer.current.draw(state, dark.current)
    } else if (fallback.current && state.ready) {
      const [head, tail] = state.bodies
      const left = Math.min(head.x, tail.x) - state.q - state.target.r - PAD
      const width = Math.abs(head.x - tail.x) + 2 * (state.q + state.target.r)
      fallback.current.style.width = `${width}px`
      fallback.current.style.transform = `translateX(${left}px) scaleY(${state.scale})`
    }
  }, [])

  const play = useCallback(() => {
    const state = water.current
    if (raf.current || !visible.current || document.hidden || !state.ready) return
    if (state.reduce) {
      draw()
      return
    }
    let previous = performance.now()
    const tick = (now: number) => {
      raf.current = 0
      if (!visible.current || document.hidden) return
      const elapsed = now - previous
      const interacting = state.moving || state.ripples.length > 0 || state.mouse.inside || state.mouse.strength > .01
      if (interacting || elapsed >= 42) {
        stepWater(state, Math.min(elapsed / 1000, .05), now)
        previous = now
        draw()
      }
      if (renderer.current || state.moving) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }, [draw])

  const measure = useCallback(() => {
    const element = nav.current
    const item = links.current[current]
    const surface = canvas.current
    if (!element || !surface) return
    const state = water.current
    const nextWidth = element.offsetWidth
    const nextHeight = element.offsetHeight
    const resized = state.width !== nextWidth || state.height !== nextHeight
    state.width = nextWidth
    state.height = nextHeight
    const width = state.width + PAD * 2
    const height = state.height + PAD * 2
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    if (surface.width !== Math.round(width * dpr) || surface.height !== Math.round(height * dpr)) {
      surface.width = Math.round(width * dpr)
      surface.height = Math.round(height * dpr)
      surface.style.width = `${width}px`
      surface.style.height = `${height}px`
    }

    if (!item) {
      state.ready = false
      draw()
      return
    }

    const r = item.offsetHeight / 2
    const x = PAD + item.offsetLeft + item.offsetWidth / 2
    const q = Math.max(0, item.offsetWidth / 2 - r)
    if (!state.ready || resized || state.reduce) {
      state.bodies.forEach(body => { body.x = x; body.v = 0 })
      state.scale = 1
      state.scaleVelocity = 0
      state.q = q
      state.drops = []
      state.moving = false
    } else if (Math.abs(x - state.target.x) > .5 || Math.abs(q - state.target.q) > .5) {
      state.lead = Math.abs(x - state.bodies[0].x) <= Math.abs(x - state.bodies[1].x) ? 0 : 1
      state.lagFrom = performance.now() + 70
      state.moving = true
      state.split = false
    }
    state.target = { x, y: PAD + item.offsetTop + r, q, r }
    state.ready = true
    draw()
    play()
  }, [current, draw, play])

  const measureRef = useRef(measure)
  useLayoutEffect(() => {
    measureRef.current = measure
    dark.current = tone === 'dark'
    measure()
  }, [measure, items, tone, compact])

  useEffect(() => {
    const element = nav.current
    const surface = canvas.current
    if (!element || !surface) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const stop = () => {
      cancelAnimationFrame(raf.current)
      raf.current = 0
    }
    function setup() {
      stop()
      renderer.current?.dispose()
      water.current.reduce = media.matches
      water.current.ripples = []
      water.current.mouse.strength = 0
      renderer.current = media.matches ? null : initWater(surface!)
      setGpu(Boolean(renderer.current))
      measureRef.current()
    }
    function contextLost(event: Event) {
      event.preventDefault()
      renderer.current = null
      setGpu(false)
      draw()
    }
    setup()
    const resize = new ResizeObserver(() => measureRef.current())
    resize.observe(element)
    links.current.forEach(item => { if (item) resize.observe(item) })
    const intersection = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting
      if (visible.current) play()
      else stop()
    })
    intersection.observe(element)
    const onVisibility = () => { if (document.hidden) stop(); else play() }
    document.addEventListener('visibilitychange', onVisibility)
    media.addEventListener('change', setup)
    surface.addEventListener('webglcontextlost', contextLost)
    surface.addEventListener('webglcontextrestored', setup)
    return () => {
      stop()
      renderer.current?.dispose()
      renderer.current = null
      resize.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      media.removeEventListener('change', setup)
      surface.removeEventListener('webglcontextlost', contextLost)
      surface.removeEventListener('webglcontextrestored', setup)
    }
  }, [draw, play])

  function local(clientX: number, clientY: number) {
    const bounds = nav.current?.getBoundingClientRect()
    return bounds ? { x: clientX - bounds.left + PAD, y: clientY - bounds.top + PAD } : null
  }

  function ripple(x: number, y: number, amp: number) {
    if (water.current.reduce) return
    water.current.ripples.push({ x, y, age: 0, amp })
    play()
  }

  function select(index: number) {
    setFx(previous => ({ index, count: previous.count + 1 }))
    const item = links.current[index]?.getBoundingClientRect()
    const center = item && local(item.left + item.width / 2, item.top + item.height / 2)
    if (center) ripple(center.x, center.y, .9)
    if (active === undefined) setInner(index)
    if (index !== current) onChange?.(index, items[index])
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const focused = links.current.indexOf(event.target as HTMLElement)
    if (focused < 0 || items.length === 0) return
    let next = focused
    if (event.key === 'ArrowRight') next = (focused + 1) % items.length
    else if (event.key === 'ArrowLeft') next = (focused - 1 + items.length) % items.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else return
    event.preventDefault()
    links.current[next]?.focus()
  }

  return <nav ref={nav} className={['nimbus-nav', className].filter(Boolean).join(' ')} aria-label={label}
    data-tone={tone} data-gl={gpu ? 'on' : 'off'} data-compact={compact}
    style={{ '--n-refraction': `url(#${filterId})` } as CSSProperties}
    onKeyDown={onKeyDown}
    onPointerMove={event => {
      if (event.pointerType !== 'mouse' || water.current.reduce) return
      const position = local(event.clientX, event.clientY)
      if (!position) return
      Object.assign(water.current.mouse, position, { inside: true })
      play()
    }}
    onPointerLeave={() => { water.current.mouse.inside = false; play() }}
    onPointerDown={event => {
      const position = local(event.clientX, event.clientY)
      if (position) ripple(position.x, position.y, .8)
    }}>
    <svg width="0" height="0" className="nimbus-filter" aria-hidden="true">
      <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".006 .02" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="60" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <span className="nimbus-glass" aria-hidden="true" />
    <canvas className="nimbus-water" ref={canvas} aria-hidden="true" />
    <span className="nimbus-drop" ref={fallback} hidden={current < 0} aria-hidden="true" />
    {items.map((item, index) => {
      const kind = item.fx ?? 'pop'
      const playing = fx.index === index && kind !== 'none'
      const props = {
        ref: (element: HTMLElement | null) => { links.current[index] = element },
        className: 'nimbus-item',
        'aria-current': index === current ? 'page' as const : undefined,
      }
      const content = <>
        {item.icon && <span className="nv-ico" key={playing ? fx.count : 0} data-fx={playing ? kind : undefined}>{item.icon}</span>}
        <span className="nimbus-label">{item.label}</span>
      </>
      return item.href
        ? <Link key={item.href} {...props} to={item.href} onClick={event => {
          if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) select(index)
        }}>{content}</Link>
        : <button key={item.label} type="button" {...props} onClick={() => select(index)}>{content}</button>
    })}
  </nav>
}
