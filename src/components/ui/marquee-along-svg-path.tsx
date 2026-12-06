import { useId, useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'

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
  return <motion.li className="tech-chip" style={{ offsetPath: `path("${path}")`, offsetDistance, offsetRotate: '0deg' }}>{item}</motion.li>
}

function AnimatedMarquee({ items, path, speed = 5, draggable, slowdownOnHover }: Props) {
  const pathId = useId()
  const progress = useMotionValue(0)
  const hover = useRef(false)
  const drag = useRef<{ pointer: number; x: number } | null>(null)

  useAnimationFrame((_time, delta) => {
    if (!drag.current) progress.set((progress.get() + speed * Math.min(delta, 50) / 1000 * (hover.current && slowdownOnHover ? .2 : 1)) % 100)
  })

  function move(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointer !== event.pointerId) return
    progress.set(progress.get() + (event.clientX - drag.current.x) * .14)
    drag.current.x = event.clientX
  }

  return <div className="svg-marquee" data-draggable={draggable} onPointerEnter={() => { hover.current = true }}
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
}

export function MarqueeAlongSvgPath(props: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <ul className="tech-static">{props.items.map((item, index) => <li className="tech-chip" key={index}>{item}</li>)}</ul>
  return <AnimatedMarquee {...props} />
}
