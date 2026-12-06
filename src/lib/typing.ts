import type { Language } from '../i18n'
import en from '../data/words/en.json'
import ru from '../data/words/ru.json'
import kk from '../data/words/kk.json'

export const durations = [15, 30, 60] as const
export type Duration = typeof durations[number]
const words = { en, ru, kk }

export function typingText(lang: Language, offset: number) {
  const list = words[lang]
  return Array.from({ length: 180 }, (_, index) => list[(offset + index) % list.length]).join(' ')
}

export function scoreTyping(target: string, typed: string, attempts: number, errors: number, seconds: number) {
  const letters = Array.from(typed)
  const expected = Array.from(target)
  const correct = letters.filter((letter, index) => letter === expected[index]).length
  const units = seconds > 0 ? 60 / seconds / 5 : 0
  return {
    wpm: Math.round(correct * units),
    raw: Math.round(letters.length * units),
    accuracy: attempts > 0 ? Math.round((attempts - errors) * 100 / attempts) : 0,
    errors,
  }
}
