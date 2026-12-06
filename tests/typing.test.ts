import { expect, test } from 'vitest'
import { scoreTyping, typingText } from '../src/lib/typing'

test('scores correct and raw speed and retains corrected errors in accuracy', () => {
  expect(scoreTyping('hello world', 'hello x', 8, 2, 15)).toEqual({ wpm: 5, raw: 6, accuracy: 75, errors: 2 })
  expect(scoreTyping('hello', '', 0, 0, 0)).toEqual({ wpm: 0, raw: 0, accuracy: 0, errors: 0 })
})

test('the Kazakh passage includes every distinctive Kazakh letter', () => {
  for (const letter of 'әғқңөүұһі') expect(typingText('kk', 0)).toContain(letter)
})
