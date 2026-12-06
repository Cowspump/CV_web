import { useId } from 'react'
import { useLocale } from '../i18n'
import { toHeatmap } from '../lib/heatmap'
import data from '../data/leetcode.json'

interface Snapshot {
  updatedAt: string | null
  solved: Record<'all' | 'easy' | 'medium' | 'hard', number> | null
  calendar: Record<string, number> | null
  solvedThisYear: { year: number; count: number } | null
}

const [generated] = Object.values(import.meta.glob<Snapshot>('../data/leetcode.build.json', { eager: true, import: 'default' }))
const snapshot: Snapshot = generated ?? data

export function LeetCode() {
  const { t, lang } = useLocale()
  const heading = useId()
  const now = new Date()
  const format = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' })
  const activity = toHeatmap(snapshot.calendar ?? {}, now)
  const columns = (activity.at(-1)?.column ?? 0) + 1
  const annual = snapshot.solvedThisYear?.year === now.getUTCFullYear() ? snapshot.solvedThisYear.count : null
  const counts = [snapshot.solved?.all, snapshot.solved?.easy, snapshot.solved?.medium, snapshot.solved?.hard, annual]

  return <section id="leetcode" className="leetcode">
    <h2>{t('activity')}</h2>
    <dl className="metric-row">{(['total', 'easy', 'medium', 'hard', 'year'] as const).map((key, index) =>
      <div key={key}><dt>{t(key)}</dt><dd>{counts[index]?.toLocaleString(lang) ?? '—'}</dd></div>,
    )}</dl>
    <figure className="activity">
      <figcaption id={heading}>{t('heatmap')}</figcaption>
      <div className="activity-scroll" tabIndex={0} role="region" aria-labelledby={heading}>
        <svg viewBox={`0 0 ${columns * 13} 91`} role="img" aria-labelledby={heading}>
          {activity.map(cell => <rect key={cell.date} x={cell.column * 13} y={cell.row * 13}
            width="10" height="10" rx="2" className={`heat heat-${Math.min(4, cell.count)}`}>
            <title>{format.format(new Date(cell.date))} · {snapshot.calendar ? `${cell.count} ${t('submissions')}` : t('pending')}</title>
          </rect>)}
        </svg>
      </div>
      {snapshot.calendar ? <details>
        <summary>{t('activity')}</summary>
        <ul className="daily-list">{activity.map(cell => <li key={cell.date}>
          <time dateTime={cell.date}>{format.format(new Date(cell.date))}</time> · {cell.count} {t('submissions')}
        </li>)}</ul>
      </details> : <p>{t('pending')}</p>}
    </figure>
    <p>{t('updated')} · {snapshot.updatedAt ? <time dateTime={snapshot.updatedAt}>{format.format(new Date(snapshot.updatedAt))}</time> : '—'}</p>
    <a className="text-link" href="https://leetcode.com/u/cowspump/">{t('profile')} <span aria-hidden="true">↗</span></a>
  </section>
}
