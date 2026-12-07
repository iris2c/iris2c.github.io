import { useLanguage } from '../contexts/LanguageContext'
import './WorkExperience.css'

const jobs = [
  { company: {zh: '思必驰', en: 'AISpeech'}, start: '2026.11', location: { en: 'China', zh: '中国' } },
  { company: {zh: '阿里巴巴', en: 'Alibaba'}, start: '2019.10', end: '2026.5', location: { en: 'Singapore R&D Center', zh: '新加坡研发中心' } },
  { company: {zh: 'Bigo', en: 'Bigo'}, start: '2018.8', end: '2019.10', location: { en: 'Singapore', zh: '新加坡' } },
]

export default function WorkExperience() {
  const { language } = useLanguage()
  const chinese = language === 'zh'
  return (
    <section id="experience" className="work-experience shell" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="display-heading">{chinese ? '工作经历' : 'Work experience'}</h2>
      <ol className="work-list">
        {jobs.map(({ company, start, end, location }) => (
          <li key={company.en}>
            <p className="work-period">{start}–{end ?? (chinese ? '至今' : 'present')}</p>
            <div>
              <h3>{company[language]}</h3>
              <p className="work-location">{location[language]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
