import { expect, test } from 'vitest'
import { toHeatmap } from '../src/lib/heatmap'

test('bins UTC submissions, fills gaps and limits activity to twelve months', () => {
  const timestamp = (value: string) => Date.parse(value) / 1000
  const days = toHeatmap({
    [timestamp('2025-03-01')]: 20,
    [timestamp('2026-02-27')]: 2,
    [timestamp('2026-02-27T19:30:00Z')]: 4,
    [timestamp('2026-03-04')]: 20,
  }, new Date('2026-03-01T15:00:00Z'))
  expect(days).toHaveLength(365)
  expect(days[0]).toMatchObject({ date: '2025-03-02', row: 0, column: 0 })
  expect(days.at(-1)).toMatchObject({ date: '2026-03-01', row: 0, count: 0 })
  expect(days.find(day => day.date === '2026-02-27')).toMatchObject({ row: 5, count: 6 })
  expect(days.reduce((sum, day) => sum + day.count, 0)).toBe(6)
})
