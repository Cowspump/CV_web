import type { Localized } from './profile'

interface Experience {
  organization: Localized
  role: Localized
  description: Localized
}

export const experience: Experience[] = [
  {
    organization: { kk: 'Фриланс', ru: 'Фриланс', en: 'Freelance' },
    role: { kk: 'Бэкенд және AI әзірлеушісі', ru: 'Бэкенд- и ИИ-разработчик', en: 'Backend and AI developer' },
    description: {
      kk: 'Шағын бизнеске арналған API, CRM және LLM негізіндегі автоматтандыру жүйелерін жобалап, іске қосамын.',
      ru: 'Проектирую и развёртываю API, CRM и автоматизации на базе LLM для малого бизнеса.',
      en: 'I design and deploy APIs, CRM platforms, and LLM-powered automations for small businesses.',
    },
  },
  {
    organization: {
      kk: 'Ақтөбе көлік, байланыс және жаңа технологиялар колледжі',
      ru: 'Актюбинский колледж транспорта, коммуникаций и новых технологий',
      en: 'Aktobe College of Transport, Communications & New Technologies',
    },
    role: {
      kk: 'Ерікті бэкенд және AI әзірлеушісі',
      ru: 'Бэкенд- и ИИ-разработчик, волонтёр',
      en: 'Volunteer backend and AI developer',
    },
    description: {
      kk: 'Үй тапсырмасын тексеріп, оқушыларға кері байланыс беретін StudyHub AI платформасын әзірледім.',
      ru: 'Разработал StudyHub AI, платформу для автоматической проверки домашних заданий и подготовки обратной связи.',
      en: 'Built StudyHub AI to review homework and generate feedback for students.',
    },
  },
  {
    organization: { kk: 'KIBERone', ru: 'KIBERone', en: 'KIBERone' },
    role: { kk: 'IT оқытушысы', ru: 'Преподаватель IT', en: 'IT instructor' },
    description: {
      kk: 'Балаларға Python мен Unity-де ойын жасауды үйреттім және тапсырмаларды әр оқушының деңгейіне бейімдедім.',
      ru: 'Преподавал детям Python и разработку игр в Unity, адаптируя задания к уровню учеников.',
      en: 'Taught Python and Unity game development to children and adapted lessons to their skill levels.',
    },
  },
]
