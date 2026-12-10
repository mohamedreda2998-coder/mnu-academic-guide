import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './HomeFooter.css'

const footerLinks = [
  { key: 'home', to: routes.home },
  { key: 'programs', to: routes.programs },
  { key: 'academicTools', to: routes.academicTools },
  { key: 'regulations', to: routes.regulations },
  { key: 'resources', to: routes.resources },
] as const

export function HomeFooter() {
  const { language, t } = useTranslation()

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <div className="site-footer__brand">
              <img
                src="/identity/engineering-faculty-mark.jpeg"
                alt={t.header.facultyMark}
              />
              <div lang={language}>
                <p className="site-footer__university">{t.header.university}</p>
                <p className="site-footer__faculty">{t.header.faculty}</p>
              </div>
            </div>
            <p className="site-footer__official-name">{t.footer.officialName}</p>
            <p>{t.footer.description}</p>
          </div>

          <nav
            className="site-footer__navigation"
            aria-label={t.footer.navigationTitle}
          >
            <h2>{t.footer.navigationTitle}</h2>
            {footerLinks.map((link) => (
              <Link to={link.to} key={link.to}>
                {t.navigation[link.key]}
              </Link>
            ))}
          </nav>
        </div>
        <div className="site-footer__bottom">
          <span>{t.footer.officialName}</span>
          <Link to={`${routes.home}#top`}>
            {t.footer.backToTop} ↑
          </Link>
        </div>
      </Container>
    </footer>
  )
}
