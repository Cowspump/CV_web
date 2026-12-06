import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function readPreference(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

export function writePreference(key: string, value: string) {
  try { localStorage.setItem(key, value) } catch { /* Storage can be unavailable. */ }
}
