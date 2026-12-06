import type { Language } from '../i18n'

export type Localized = Record<Language, string>

interface Profile {
  institution: Localized
  major: Localized | null
  school: Localized | null
  subjects: { name: Localized; description: Localized }[]
  interests: Localized[]
  achievements: Localized[]
  activities: Localized[]
  plans: Localized
}

export const profile: Profile = {
  institution: { kk: 'Қазақстан-Британ техникалық университеті', ru: 'Казахстанско-Британский технический университет', en: 'Kazakh-British Technical University' },
  major: { kk: 'Ақпараттық технологиялар бакалавриаты', ru: 'Бакалавриат по информационным технологиям', en: 'BSc in Information Technology' },
  school: null, // TODO: Add the public school name if you want it listed.
  subjects: [{
    name: { kk: 'Python бағдарламалау курсы', ru: 'Курс программирования на Python', en: 'Python Programming Course' },
    description: { kk: 'Stepik платформасындағы курсты аяқтадым.', ru: 'Прошёл курс на платформе Stepik.', en: 'Completed the course on Stepik.' },
  }],
  interests: [], // TODO: Add interests.
  achievements: [], // TODO: Add public achievements.
  activities: [], // TODO: Add extracurriculars.
  plans: {
    kk: 'Бэкенд және жасанды интеллект инженері болғым келеді.',
    ru: 'Хочу развиваться в бэкенде и инженерии ИИ.',
    en: 'I plan to pursue backend and AI engineering.',
  },
}
