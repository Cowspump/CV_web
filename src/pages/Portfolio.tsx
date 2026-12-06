import { useLocale } from '../i18n'
import { experience } from '../content/experience'
import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { contacts } from '../content/contacts'
import { publicUrl } from '../lib/utils'

export function AboutContent() {
  const { lang, t } = useLocale()
  return <div className="editorial">
    <section>
      <h2>{t('education')}</h2>
      <p>{profile.institution[lang]}</p>
      <dl className="data-list">
        <dt>{t('major')}</dt><dd>{profile.major?.[lang] ?? t('pending')}</dd>
        <dt>{t('school')}</dt><dd>{profile.school?.[lang] ?? t('pending')}</dd>
        <dt>{t('subjects')}</dt><dd>{profile.subjects.length
          ? <ul>{profile.subjects.map(subject => <li key={subject.name.en}><strong>{subject.name[lang]}</strong> · {subject.description[lang]}</li>)}</ul>
          : t('pending')}</dd>
      </dl>
    </section>
    <section>
      <h2>{t('experience')}</h2>
      <ul className="experience-list">{experience.map(item => <li key={item.organization.en}>
        <h3>{item.organization[lang]}</h3>
        <p className="project-role">{item.role[lang]}</p>
        <p>{item.description[lang]}</p>
      </li>)}</ul>
    </section>
    {(['interests', 'achievements', 'activities'] as const).map(key => <section key={key}>
      <h2>{t(key)}</h2>
      {profile[key].length ? <ul>{profile[key].map(item => <li key={item.en}>{item[lang]}</li>)}</ul> : <p>{t('pending')}</p>}
    </section>)}
    <section><h2>{t('plans')}</h2><p>{profile.plans[lang]}</p></section>
  </div>
}

export function ProjectsContent() {
  const { lang, t } = useLocale()
  return <div className="project-list">{projects.map(project => <section key={project.id} className="project-feature" id={project.id}>
    <figure className="project-visual">
      <img src={project.illustration} alt={t(project.alt)} width="840" height="520" loading="lazy" />
    </figure>
    <div className="project-copy">
      <h2>{project.name}</h2>
      <p className="project-role">{project.role[lang]}</p>
      <p>{project.description[lang]}</p>
      <dl className="data-list"><dt>{t('stack')}</dt><dd>{project.stack.join(' · ') || t('pending')}</dd></dl>
      <div className="actions">{project.links.map(link => {
        const url = publicUrl(link)
        return url && <a key={url} className="primary" href={url}>{t('open')} <span aria-hidden="true">↗</span></a>
      })}</div>
    </div>
  </section>)}</div>
}

export function ContactContent() {
  const { t } = useLocale()
  return <dl className="data-list contact-list">{Object.entries(contacts).map(([channel, value]) => {
    const email = channel === 'email'
    const href = value && (email ? (/^[^@\s?&#]+@[^@\s?&#]+\.[^@\s?&#]+$/u.test(value) ? `mailto:${value}` : null) : publicUrl(value))
    return <div key={channel}><dt>{email ? t('email') : channel}</dt>
      <dd>{href ? <a href={href}>{email ? value : new URL(href).hostname}</a> : t('pending')}</dd></div>
  })}</dl>
}

export function PrivacyContent() {
  const { t } = useLocale()
  return <p className="reading">{t('privacyBody')}</p>
}
