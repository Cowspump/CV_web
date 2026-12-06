import type { MessageKey } from '../i18n'
import type { Localized } from './profile'

interface Project {
  id: string
  name: string
  illustration: string
  alt: MessageKey
  role: Localized
  description: Localized
  stack: string[]
  links: string[]
}

export const projects: Project[] = [
  {
    id: 'work',
    name: 'TeleRemont',
    illustration: '/illustrations/teleremont.svg',
    alt: 'teleremontArt',
    role: { kk: 'Негізін қалаушы және әзірлеуші', ru: 'Основатель и разработчик', en: 'Founder and developer' },
    description: {
      kk: 'Қазақстандағы жөндеу орталықтарына тапсырыстарды, клиенттерді және жөндеу мәртебелерін басқаруға арналған CRM жүйесін жасадым. Кейін өнімді саттым.',
      ru: 'Создал CRM для управления заказами, клиентами и статусами ремонта в сервисных центрах Казахстана. Позже продал продукт.',
      en: 'Built a CRM for repair centers in Kazakhstan to manage orders, customers, and repair statuses. I later sold the product.',
    },
    stack: ['FastAPI', 'PostgreSQL', 'React'],
    links: ['https://teleremont.online'],
  },
  {
    id: 'studyhub',
    name: 'StudyHub AI',
    illustration: '/illustrations/studyhub.svg',
    alt: 'studyhubArt',
    role: { kk: 'Бэкенд және AI әзірлеушісі', ru: 'Бэкенд- и ИИ-разработчик', en: 'Backend and AI developer' },
    description: {
      kk: 'Үй тапсырмасын автоматты түрде тексеріп, оқушыларға кері байланыс беретін платформа әзірледім. API, аутентификация, дерекқор және LLM интеграциясын іске асырдым.',
      ru: 'Разработал платформу для автоматической проверки домашних заданий и обратной связи ученикам. Реализовал API, аутентификацию, схему базы и интеграцию с LLM.',
      en: 'Built a platform to review homework automatically and give students feedback. I implemented the API, authentication, database schema, and LLM integration.',
    },
    stack: ['FastAPI', 'React', 'PostgreSQL', 'OpenAI API'],
    links: ['https://github.com/Cowspump/studyhubai_v2'],
  },
]
