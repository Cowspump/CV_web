import type { Localized } from './profile'

interface Project {
  name: string
  role: Localized
  description: Localized
  stack: string[]
  links: string[]
}

export const projects: Project[] = [{
  name: 'TeleRemont',
  role: {
    kk: 'Бас директор және әзірлеуші',
    ru: 'Генеральный директор и разработчик',
    en: 'CEO and developer',
  },
  description: {
    kk: 'TeleRemont — Қазақстандағы телефон жөндеу шеберлері мен клиенттерін байланыстыратын платформа. CRM клиенттермен жұмысты басқаруға арналған.',
    ru: 'TeleRemont связывает клиентов с мастерами по ремонту телефонов в Казахстане. CRM помогает управлять работой с клиентами.',
    en: 'TeleRemont connects phone-repair customers with technicians in Kazakhstan. Its CRM supports client management.',
  },
  stack: [], // TODO: Add verified technologies used by TeleRemont.
  links: ['https://teleremont.online'],
}]
