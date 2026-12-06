import { Children, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from 'react'
import {
  transform, useAnimationFrame, useMotionValue, useMotionValueEvent, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity, type MotionValue, type SpringOptions,
} from 'motion/react'
import { cn } from '../../lib/utils'
import { useLocale } from '../../i18n'

interface CSSVariableInterpolation {
  property: string
  from: number | string
  to: number | string
}

type Align = 'xMinYMin' | 'xMidYMin' | 'xMaxYMin' | 'xMinYMid' | 'xMidYMid' |
  'xMaxYMid' | 'xMinYMax' | 'xMidYMax' | 'xMaxYMax'

interface MarqueeAlongSvgPathProps {
  children: ReactNode
  className?: string
  path: string
  pathId?: string
  preserveAspectRatio?: 'none' | Align | `${Align} ${'meet' | 'slice'}`
  showPath?: boolean
  width?: string | number
  height?: string | number
  viewBox?: string
  baseVelocity?: number
  direction?: 'normal' | 'reverse'
  easing?: (value: number) => number
  slowdownOnHover?: boolean
  slowDownFactor?: number
  slowDownSpringConfig?: SpringOptions
  useScrollVelocity?: boolean
  scrollAwareDirection?: boolean
  scrollSpringConfig?: SpringOptions
  scrollContainer?: RefObject<HTMLElement | null> | HTMLElement | null
  repeat?: number
  draggable?: boolean
  dragSensitivity?: number
  dragVelocityDecay?: number
  dragAwareDirection?: boolean
  grabCursor?: boolean
  enableRollingZIndex?: boolean
  zIndexBase?: number
  zIndexRange?: number
  cssVariableInterpolation?: CSSVariableInterpolation[]
  responsive?: boolean
}

const spring = { damping: 50, stiffness: 400 }
const noVariables: CSSVariableInterpolation[] = []
const wrap = (value: number) => ((value % 100) + 100) % 100

function PathItem({ children, progress, phase, path, easing, zIndexBase, zIndexRange, variables, hidden }: {
  children: ReactNode
  progress: MotionValue<number>
  phase: number
  path: string
  easing?: (value: number) => number
  zIndexBase?: number
  zIndexRange: number
  variables: CSSVariableInterpolation[]
  hidden: boolean
}) {
  const item = useRef<HTMLLIElement>(null)
  const offset = useTransform(progress, value => {
    const distance = wrap(value + phase)
    return easing ? easing(distance / 100) * 100 : distance
  })
  const distanceStyles = (distance: number) => ({
    offsetDistance: `${distance}%`,
    zIndex: zIndexBase === undefined ? undefined : Math.floor(zIndexBase + distance * zIndexRange / 100),
    ...Object.fromEntries(variables.map(({ property, from, to }) => [
      property, transform(distance, [0, 100], [from, to]),
    ])),
  })
  useMotionValueEvent(offset, 'change', distance => {
    if (!item.current) return
    const { offsetDistance, zIndex, ...rest } = distanceStyles(distance)
    item.current.style.offsetDistance = offsetDistance
    if (zIndex !== undefined) item.current.style.zIndex = String(zIndex)
    for (const [property, value] of Object.entries(rest)) item.current.style.setProperty(property, String(value))
  })
  return <li className="marquee-item" ref={item} aria-hidden={hidden || undefined}
    style={{ offsetPath: `path("${path}")`, offsetRotate: '0deg', ...distanceStyles(offset.get()) } as CSSProperties}>
    {children}
  </li>
}

function AnimatedMarquee({
  children, className, path, pathId, preserveAspectRatio = 'xMidYMid meet', showPath = false,
  width = '100%', height = '100%', viewBox = '0 0 100 100', baseVelocity = 5, direction = 'normal', easing,
  slowdownOnHover = false, slowDownFactor = .3, slowDownSpringConfig = spring,
  useScrollVelocity = false, scrollAwareDirection = false, scrollSpringConfig = spring, scrollContainer,
  repeat = 3, draggable = false, dragSensitivity = .2, dragVelocityDecay = .96, dragAwareDirection = false,
  grabCursor = false, enableRollingZIndex = true, zIndexBase = 1, zIndexRange = 10,
  cssVariableInterpolation = noVariables, responsive = false,
}: MarqueeAlongSvgPathProps) {
  const { t } = useLocale()
  const id = useId()
  const wrapper = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const container = useMemo(() => {
    if (!scrollContainer) return undefined
    return 'current' in scrollContainer ? scrollContainer : { current: scrollContainer }
  }, [scrollContainer])
  const progress = useMotionValue(0)
  const hoverSpeed = useMotionValue(1)
  const smoothHover = useSpring(hoverSpeed, slowDownSpringConfig)
  const { scrollY } = useScroll({ container })
  const smoothScroll = useSpring(useVelocity(scrollY), scrollSpringConfig)
  const directionFactor = useRef(direction === 'normal' ? 1 : -1)
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null)
  const momentum = useRef(0)
  const [paused, setPaused] = useState(false)
  const entries = Children.toArray(children)
  const copies = Math.max(1, Math.floor(repeat) || 1)
  const [, , viewWidth = 100, viewHeight = 100] = viewBox.trim().split(/[\s,]+/).map(Number)

  useEffect(() => {
    directionFactor.current = direction === 'normal' ? 1 : -1
  }, [direction])

  useEffect(() => {
    const outer = wrapper.current
    const inner = stage.current
    if (!responsive || !outer || !inner || viewWidth <= 0 || viewHeight <= 0) return
    const update = () => {
      const scale = Math.min(outer.clientWidth / viewWidth, outer.clientHeight / viewHeight)
      if (scale <= 0) return
      inner.style.transform = `translate(${(outer.clientWidth - viewWidth * scale) / 2}px, ${(outer.clientHeight - viewHeight * scale) / 2}px) scale(${scale})`
      inner.style.setProperty('--marquee-chip-scale', String(Math.min(1.65, 1 / scale)))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(outer)
    return () => observer.disconnect()
  }, [responsive, viewWidth, viewHeight])

  useAnimationFrame((_, elapsed) => {
    if (paused || pointer.current || document.hidden) return
    const delta = Math.min(elapsed, 50)
    const velocity = smoothScroll.get()
    if (scrollAwareDirection && Math.abs(velocity) > 1) directionFactor.current = Math.sign(velocity)
    if (dragAwareDirection && Math.abs(momentum.current) > .1) directionFactor.current = Math.sign(momentum.current)
    const multiplier = useScrollVelocity ? 1 + Math.min(5, Math.abs(velocity) / 200) : 1
    const travel = directionFactor.current * baseVelocity * multiplier * smoothHover.get() * delta / 1000
    progress.set(wrap(progress.get() + travel + momentum.current * delta / 16.67))
    momentum.current = Math.abs(momentum.current) > .01 ? momentum.current * dragVelocityDecay ** (delta / 16.67) : 0
  })

  function down(event: PointerEvent<HTMLDivElement>) {
    if (!draggable || !event.isPrimary || event.button !== 0 || pointer.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    momentum.current = 0
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = pointer.current
    if (current?.id !== event.pointerId) return
    const dx = event.clientX - current.x
    const dy = event.clientY - current.y
    const distance = Math.sign(dx || dy) * Math.hypot(dx, dy) * dragSensitivity
    if (distance !== 0) {
      progress.set(wrap(progress.get() + distance))
      momentum.current = distance
    }
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }

  return <>
    <button className="marquee-control" type="button" onClick={() => {
      momentum.current = 0
      setPaused(value => !value)
    }}>{t(paused ? 'resume' : 'pause')}</button>
    <div className={cn('svg-marquee', className)} ref={wrapper} data-draggable={draggable && grabCursor}
      onPointerEnter={() => hoverSpeed.set(slowdownOnHover ? slowDownFactor : 1)}
      onPointerLeave={() => hoverSpeed.set(1)}
      onPointerDown={down} onPointerMove={move}
      onLostPointerCapture={event => {
        if (pointer.current?.id === event.pointerId) pointer.current = null
      }}>
      <div className="marquee-stage" ref={stage}
        style={responsive ? { width: viewWidth, height: viewHeight } : undefined}>
        <svg className="marquee-track" width={width} height={height} viewBox={viewBox}
          preserveAspectRatio={preserveAspectRatio} aria-hidden="true">
          <path id={pathId ?? id} d={path} stroke={showPath ? 'currentColor' : 'none'} fill="none" />
        </svg>
        <ul aria-label={t('tech')} className="marquee-items">
          {Array.from({ length: copies }, (_, copy) => entries.map((child, index) =>
            <PathItem key={`${copy}-${index}`} progress={progress} path={path}
              phase={(copy * entries.length + index) * 100 / (entries.length * copies)}
              easing={easing} zIndexBase={enableRollingZIndex ? zIndexBase : undefined}
              zIndexRange={zIndexRange} variables={cssVariableInterpolation} hidden={copy > 0}>
              {child}
            </PathItem>,
          ))}
        </ul>
      </div>
    </div>
  </>
}

export default function MarqueeAlongSvgPath(props: MarqueeAlongSvgPathProps) {
  const reduce = useReducedMotion()
  const { t } = useLocale()
  if (reduce) return <ul className={cn('tech-static', props.className)} aria-label={t('tech')}>
    {Children.map(props.children, child => <li>{child}</li>)}
  </ul>
  return <AnimatedMarquee {...props} />
}
