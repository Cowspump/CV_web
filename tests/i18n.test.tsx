import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { expect, test } from 'vitest'
import { dictionaries, LanguageSwitcher, LocaleProvider } from '../src/i18n'

test('translations share a complete set of nonempty keys', () => {
  const expected = Object.keys(dictionaries.en).sort()
  for (const dictionary of Object.values(dictionaries)) {
    expect(Object.keys(dictionary).sort()).toEqual(expected)
    expect(Object.values(dictionary).every(value => value.trim())).toBe(true)
  }
})

test('language switching preserves route, extra parameters and anchor', () => {
  function Location() {
    const { pathname, search, hash } = useLocation()
    return <output>{pathname}{search}{hash}</output>
  }
  render(<MemoryRouter initialEntries={['/projects?lang=en&view=public#work']}>
    <LocaleProvider><LanguageSwitcher /><Location /></LocaleProvider>
  </MemoryRouter>)
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'kk' } })
  expect(screen.getByText('/projects?lang=kk&view=public#work')).toBeTruthy()
  expect(document.documentElement.lang).toBe('kk')
  expect(localStorage.getItem('portfolio-language')).toBe('kk')
})
