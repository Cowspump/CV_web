import type { Language } from '../i18n'

const codes = [
  ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'],
  ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'],
  ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote'],
  ['KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'],
]
const legends = {
  en: ['`1234567890-=⌫', 'qwertyuiop[]\\', "asdfghjkl;'", 'zxcvbnm,./'],
  ru: ['ё1234567890-=⌫', 'йцукенгшщзхъ\\', 'фывапролджэ', 'ячсмитьбю.'],
  kk: ['(«әіңғ,.үұқөһ⌫', 'йцукенгшщзхъё', 'фывапролджэ', 'ячсмитьбю№'],
}

export function keyboardRows(lang: Language) {
  return [...codes.map((row, y) => row.map((code, x) => ({
    code, legend: Array.from(legends[lang][y])[x], width: code === 'Backspace' ? 1.45 : 1,
  }))), [{ code: 'Space', legend: '␣', width: 5.4 }]]
}

export interface KeyboardState {
  pressed: ReadonlySet<string>
  flash: { code: string; correct: boolean } | null
}
