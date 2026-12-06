import { useId, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'motion/react'

import { useLocale } from '../../i18n'

interface Props {
  items: readonly ReactNode[]
  path: string
  speed?: number
  draggable?: boolean
  slowdownOnHover?: boolean
}

function PathItem({ item, progress, phase, path }: {
  item: ReactNode
  progress: MotionValue<number>
  phase: number
  path: string
}) {
  const offsetDistance = useTransform(progress, value => `${((value + phase) % 100 + 100) % 100}%`)
  const element = useRef<HTMLLIElement>(null)
  useMotionValueEvent(offsetDistance, 'change', value => {
    if (element.current) element.current.style.offsetDistance = value
  })
  return <li ref={element} className="tech-chip" style={{ offsetPath: `path("${path}")`, offsetDistance: offsetDistance.get(), offsetRotate: '0deg' }}>{item}</li>
}

function AnimatedMarquee({ items, path, speed = 5, draggable, slowdownOnHover }: Props) {
  const pathId = useId()
  const { t } = useLocale()
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)
  const hover = useRef(false)
  const drag = useRef<{ pointer: number; x: number } | null>(null)

  useAnimationFrame((_time, delta) => {
    if (!paused && !drag.current && !document.hidden) progress.set((progress.get() + speed * Math.min(delta, 50) / 1000 * (hover.current && slowdownOnHover ? .2 : 1)) % 100)
  })

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointer !== event.pointerId) return
    progress.set(progress.get() + (event.clientX - drag.current.x) * .14)
    drag.current.x = event.clientX
  }

  return <>
    <button className="marquee-control" type="button" onClick={() => setPaused(value => !value)}>{t(paused ? 'resume' : 'pause')}</button>
    <div className="svg-marquee" data-draggable={draggable} onPointerEnter={() => { hover.current = true }}
    onPointerLeave={() => { hover.current = false }}
    onPointerDown={event => {
      if (!draggable || event.button !== 0 || drag.current) return
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = { pointer: event.pointerId, x: event.clientX }
    }}
    onPointerMove={move} onLostPointerCapture={() => { drag.current = null }}>
    <svg width="1200" height="220" aria-hidden="true">
      <defs><path id={pathId} d={path} /></defs>
      <use href={`#${pathId}`} />
    </svg>
    <ul>{items.map((item, index) => <PathItem key={index} item={item} path={path} progress={progress} phase={index * 100 / items.length} />)}</ul>
    </div>
  </>
}

export function MarqueeAlongSvgPath(props: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <ul className="tech-static">{props.items.map((item, index) => <li className="tech-chip" key={index}>{item}</li>)}</ul>
  return <AnimatedMarquee {...props} />
}
