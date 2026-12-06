import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { readPreference, writePreference } from '../lib/utils'
import kk from './kk.json'
import ru from './ru.json'
import en from './en.json'

export const dictionaries = { kk, ru, en }
export type Language = keyof typeof dictionaries
export type MessageKey = keyof typeof en
export const languages = { kk: 'Қазақша', ru: 'Русский', en: 'English' }

function valid(value: string | null): value is Language {
  return value === 'kk' || value === 'ru' || value === 'en'
}

const Context = createContext({
  lang: 'kk' as Language,
  t: (key: MessageKey) => kk[key],
  change: (_lang: Language) => { void _lang },
})

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(search)
  const query = params.get('lang')
  const saved = readPreference('portfolio-language')
  const lang = valid(query) ? query : valid(saved) ? saved : 'kk'
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    writePreference('portfolio-language', lang)
  }, [lang])

  function change(value: Language) {
    if (!valid(value)) return
    params.set('lang', value)
    navigate({ pathname, search: params.toString(), hash }, { replace: true, preventScrollReset: true })
  }

  return <Context.Provider value={{ lang, t: key => dictionaries[lang][key], change }}>
    {children}
  </Context.Provider>
}

export function useLocale() {
  return useContext(Context)
}

export function LanguageSwitcher() {
  const { lang, t, change } = useLocale()
  return <select aria-label={t('language')} value={lang} onChange={event => change(event.target.value as Language)}>
    {Object.entries(languages).map(([code, label]) => <option key={code} value={code} lang={code}>{label}</option>)}
  </select>
}
