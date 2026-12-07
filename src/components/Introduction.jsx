import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'
import './Introduction.css'

const copy = {
  en: {
    name: translations.en.name, photo: 'personal photo',
    intro: 'My research interests include speech recognition and understanding, speech large language model, multimodal representation learning, artificial intelligence, computational intelligence.',
    company: 'AISpeech', role: "Research and Development Engineer", member: 'IEEE Senior Member', publications: 'View publications', email: 'Email',
  },
  zh: {
    name: '张冲', alias: 'Iris', photo: '个人头像',
    intro: '从事语音识别与理解、语音大模型、多模态表征学习、人工智能、计算智能相关研究',
    company: '思必驰科技股份有限公司', role: "研发工程师", member: 'IEEE高级会员', publications: '查看论文', email: '电子邮箱',
  },
}

export default function Introduction() {
  const { language } = useLanguage()
  const portait = copy[language]
  return (
    <section id="introduction" className="profile" aria-labelledby="profile-name">
      <picture className="profile-art" aria-hidden="true">
        <source media="(max-width: 680px)" srcSet="/images/glass-wave-small.webp" />
        <img src="/images/glass-wave.webp" alt="" width="1800" height="668" fetchpriority="high" />
      </picture>
      <div className="shell profile-inner">
        <div className="profile-copy">
          <div className="profile-heading">
            <img className="profile-portrait" src="/images/photo.webp"
              alt={portait.photo} width="600" height="800" />
            <h1 id="profile-name" className="profile-identity">
              <span>{portait.name}</span>{' '}
              {portait.alias && <span className="profile-alias">{portait.alias}</span>}
            </h1>
          </div>
          <p className="affiliation">
            <span>{portait.company}</span>
            <span>{portait.role}</span>
            <span>{portait.member}</span>
          </p>
          <p className="bio">{portait.intro}</p>
          <div className="profile-links">
            <a className="button primary" href="#publications">{portait.publications}</a>
            <a className="button secondary" href="mailto:chong.zhang@aispeech.com">{portait.email}</a>
            <a className="button secondary" href="https://scholar.google.com.sg/citations?user=nqcBaoYAAAAJ&amp;hl=en" lang="en">Google Scholar</a>
            <a className="button secondary" href="https://orcid.org/0000-0002-2162-4344" lang="en">ORCID</a>
            <a className="button secondary" href="https://openreview.net/profile?id=%7EChong_Zhang8" lang="en">OpenReview</a>
          </div>
        </div>
      </div>
    </section>
  )
}
