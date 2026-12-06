import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react'
import { Keyboard } from '../components/Keyboard'
import { useLocale, type Language } from '../i18n'
import { keyboardRows, type KeyboardState } from '../lib/keyboard'
import { durations, scoreTyping, typingText, type Duration } from '../lib/typing'
import { readPreference, writePreference } from '../lib/utils'
import monkeytype from '../data/monkeytype.json'

const emptyRun = { typed: '', attempts: 0, errors: 0, start: null as number | null }
type Run = typeof emptyRun

function Trainer({ lang }: { lang: Language }) {
  const { t } = useLocale()
  const [duration, setDuration] = useState<Duration>(30)
  const [offset, setOffset] = useState(0)
  const [run, setRun] = useState<Run>(emptyRun)
  const [remaining, setRemaining] = useState<number>(duration)
  const [pressed, setPressed] = useState<ReadonlySet<string>>(new Set())
  const [flash, setFlash] = useState<KeyboardState['flash']>(null)
  const [revision, refreshBest] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const flashTimeout = useRef<number | undefined>(undefined)
  const keyPressed = useRef<string | null>(null)
  const target = typingText(lang, offset)
  const finished = remaining === 0
  const stats = scoreTyping(target, run.typed, run.attempts, run.errors, finished ? duration : duration - remaining)
  const storageKey = `portfolio-best:${lang}:${duration}`
  const [best, setBest] = useState<number | null>(null)

  useEffect(() => {
    const value = readPreference(storageKey)
    setBest(value !== null && /^\d+$/.test(value) ? Number(value) : null)
  }, [storageKey, revision])

  useEffect(() => {
    if (run.start === null || finished) return
    const deadline = run.start + duration * 1000
    function tick() {
      setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)))
    }
    tick()
    const interval = window.setInterval(tick, 100)
    return () => window.clearInterval(interval)
  }, [run.start, duration, finished])

  useEffect(() => {
    if (!finished || run.start === null) return
    const previous = Number(readPreference(storageKey) ?? 0)
    if (stats.wpm > previous || readPreference(storageKey) === null) {
      writePreference(storageKey, String(stats.wpm))
      refreshBest(value => value + 1)
    }
  }, [finished, run.start, stats.wpm, storageKey])

  useEffect(() => () => window.clearTimeout(flashTimeout.current), [])

  function reset(seconds: Duration) {
    setDuration(seconds)
    setRemaining(seconds)
    setOffset(value => value + 7)
    setRun(emptyRun)
    setPressed(new Set())
    setFlash(null)
    keyPressed.current = null
    window.clearTimeout(flashTimeout.current)
  }

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'Enter') event.preventDefault()
    setPressed(keys => new Set([...keys, event.code]))
    keyPressed.current = event.code
  }

  function keyUp(event: KeyboardEvent<HTMLInputElement>) {
    setPressed(keys => new Set([...keys].filter(code => code !== event.code)))
    if (keyPressed.current === event.code) keyPressed.current = null
  }

  function change(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value.normalize('NFC')
    if (finished || (run.start !== null && Date.now() >= run.start + duration * 1000)) return
    if (run.typed.startsWith(value)) {
      setRun({ ...run, typed: value })
      return
    }
    if (!value.startsWith(run.typed) || Array.from(value.slice(run.typed.length)).length !== 1 || value.length > target.length) return
    const correct = value.at(-1) === target[run.typed.length]
    const code = keyPressed.current ?? (value.endsWith(' ') ? 'Space' :
      keyboardRows(lang).flat().find(key => key.legend === value.at(-1)?.toLocaleLowerCase(lang))?.code)
    if (code) {
      setFlash({ code, correct })
      window.clearTimeout(flashTimeout.current)
      flashTimeout.current = window.setTimeout(() => setFlash(null), 180)
    }
    setRun({ typed: value, start: run.start ?? Date.now(), attempts: run.attempts + 1, errors: run.errors + Number(!correct) })
  }

  const boundary = Math.floor(run.typed.length / 45) * 45
  const lineStart = boundary ? target.lastIndexOf(' ', boundary - 1) + 1 : 0
  const lineEnd = target.indexOf(' ', lineStart + 98)
  const visibleText = target.slice(lineStart, lineEnd === -1 ? undefined : lineEnd)

  return <section>
    <p>{t('typingIntro')}</p>
    <div className="trainer-toolbar">
      <div role="group" aria-label={t('duration')} className="duration-options">
        {durations.map(seconds => <button key={seconds} type="button" aria-pressed={duration === seconds}
          onClick={() => reset(seconds)}>{seconds} {t('seconds')}</button>)}
      </div>
      <span role="timer" aria-live="off">{remaining} {t('seconds')}</span>
    </div>
    <div className="typing-text">
      <span className="sr-only">{visibleText}</span>
      <span aria-hidden="true">{Array.from(visibleText, (letter, index) => {
        const position = lineStart + index
        const typed = run.typed[position]
        const state = typed !== undefined ? typed === letter ? 'correct' : 'error' : position === run.typed.length ? 'next' : undefined
        return <span key={position} data-state={state}>{letter}</span>
      })}</span>
    </div>
    <label className="input-label" htmlFor="typing-input">{t('input')}</label>
    <input id="typing-input" ref={input} className="typing-input" type="text" autoComplete="off" autoCorrect="off" autoCapitalize="off"
      spellCheck={false} value={run.typed} readOnly={finished} onChange={change} onKeyDown={keyDown} onKeyUp={keyUp}
      onBlur={() => { setPressed(new Set()); keyPressed.current = null }} onPaste={event => event.preventDefault()}
      onDrop={event => event.preventDefault()} />
    <Keyboard pressed={pressed} flash={flash} />
    <div className={finished ? 'result-panel' : ''} aria-live={finished ? 'polite' : 'off'}>
      {finished && <h2>{t('result')}</h2>}
      <dl className="metric-row">
        <div><dt>{t('wpm')}</dt><dd>{stats.wpm}</dd></div>
        <div><dt>{t('raw')}</dt><dd>{stats.raw}</dd></div>
        <div><dt>{t('accuracy')}</dt><dd>{stats.accuracy}%</dd></div>
        <div><dt>{t('errors')}</dt><dd>{stats.errors}</dd></div>
        <div><dt>{t('best')}</dt><dd>{best ?? '—'}</dd></div>
      </dl>
    </div>
    <button type="button" className="primary" onClick={() => { reset(duration); input.current?.focus() }}>{t('restart')}</button>
  </section>
}

export default function Typing() {
  const { lang, t } = useLocale()
  return <div className="trainer-layout">
    <Trainer key={lang} lang={lang} />
    <aside className="monkey">
      <h2>{t('monkey')}</h2>
      <dl className="data-list">
        {durations.map(seconds => <div key={seconds}><dt>{seconds} {t('seconds')} · {t('wpm')}</dt><dd>{monkeytype.bestWpm[seconds] ?? '—'}</dd></div>)}
        <div><dt>{t('accuracy')}</dt><dd>{monkeytype.accuracy == null ? '—' : `${monkeytype.accuracy}%`}</dd></div>
        <div><dt>{t('completed')}</dt><dd>{monkeytype.testsCompleted ?? '—'}</dd></div>
      </dl>
      {monkeytype.testsCompleted == null && <p>{t('pending')}</p>}
      <a className="text-link" href="https://monkeytype.com/profile/cowspump">{t('profile')} <span aria-hidden="true">↗</span></a>
    </aside>
  </div>
}
