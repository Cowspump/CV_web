const day = 86_400_000

export interface ActivityDay {
  date: string
  count: number
  column: number
  row: number
}

export function toHeatmap(calendar: Record<string, number>, end: Date): ActivityDay[] {
  const last = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate())
  const previousYear = new Date(last)
  previousYear.setUTCFullYear(previousYear.getUTCFullYear() - 1)
  const first = previousYear.getTime() + day
  const firstRow = new Date(first).getUTCDay()
  const byDay = new Map<string, number>()
  for (const [timestamp, count] of Object.entries(calendar)) {
    const time = Number(timestamp) * 1000
    if (!/^\d{9,10}$/.test(timestamp) || !Number.isSafeInteger(count) || count < 0) continue
    const date = new Date(time).toISOString().slice(0, 10)
    byDay.set(date, (byDay.get(date) ?? 0) + count)
  }
  return Array.from({ length: (last - first) / day + 1 }, (_, index) => {
    const date = new Date(first + index * day).toISOString().slice(0, 10)
    return { date, count: byDay.get(date) ?? 0, column: Math.floor((index + firstRow) / 7), row: (index + firstRow) % 7 }
  })
}
