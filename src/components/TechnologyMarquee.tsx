import type { ReactNode } from 'react'
import MarqueeAlongSvgPath from './ui/marquee-along-svg-path'

const technologies: [string, ReactNode][] = [
  ['Unity', <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 0v9m8-4.5L12 12l-8-4.5M12 12v9" />],
  ['C#', <path d="M10 8a5 5 0 1 0 0 8M15 7l-2 10m6-10-2 10m-5-6h9m-10 3h9" />],
  ['Python', <><path d="M5 12H3V8a3 3 0 0 1 3-3h7a2 2 0 0 1 2 2v5H9v5H6a3 3 0 0 1-3-3v-2m16 0h2v4a3 3 0 0 1-3 3h-7a2 2 0 0 1-2-2m6-5V7h3a3 3 0 0 1 3 3v2" /><path d="M8 8h.01M16 16h.01" strokeWidth="2.5" /></>],
  ['FastAPI', <><circle cx="12" cy="12" r="9" /><path d="m13 5-5 8h4l-1 6 5-8h-4l1-6Z" /></>],
  ['C++', <path d="M10 8a5 5 0 1 0 0 8m1-4h5m-2.5-2.5v5M17 12h5m-2.5-2.5v5" />],
  ['React', <><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1" fill="currentColor" /></>],
  ['JavaScript', <path d="M3 3h18v18H3zM10 9v6a2 2 0 0 1-3 1m11-6c-2-2-4 0-3 1.5s3 1 3 3-2.5 2.5-4 1" />],
  ['21st.dev', <path d="M3 19v-4h5v4M9.5 19v-8h5v8m1.5 0V6h5v13M3 8l5-3" />],
  ['Cursor', <path d="m4 3 16 9-7 1.5L10 20 4 3Z" />],
  ['Claude', <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5M8 3l8 18M3 16l18-8" />],
  ['Codex', <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16" />],
  ['PostgreSQL', <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>],
  ['Docker', <path d="M3 13h14l2-3 2 2-1 3a7 7 0 0 1-7 4H8a5 5 0 0 1-5-6Zm2-1V8h4v4m0 0V8h4v4m0 0V8h4v4m-4-4V4h4v4" />],
  ['Git', <><path d="m12 2 10 10-10 10L2 12 12 2Zm-3 3 6 6m-3-3v8" /><circle cx="15" cy="11" r="1" fill="currentColor" /><circle cx="12" cy="16" r="1" fill="currentColor" /></>],
]

const wave = 'M -420 158 C -140 142 30 59 230 62 S 510 199 700 169 S 990 39 1190 91 S 1465 180 1620 143'

export function TechnologyMarquee() {
  return <MarqueeAlongSvgPath path={wave} width={1200} height={230} viewBox="0 0 1200 230"
    baseVelocity={4} repeat={1} draggable grabCursor slowdownOnHover showPath dragSensitivity={.055}>
    {technologies.map(([name, icon]) => <span className="tech-chip" key={name}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none"
        stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
      {name}
    </span>)}
  </MarqueeAlongSvgPath>
}
