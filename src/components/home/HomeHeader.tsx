import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { routes } from '../../app/routes'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './HomeHeader.css'

const navigation = [
  { key: 'home', to: routes.home },
  { key: 'programs', to: routes.programs },
  { key: 'academicTools', to: routes.academicTools },
  { key: 'regulations', to: routes.regulations },
  { key: 'resources', to: routes.resources },
] as const

export function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, setLanguage, t } = useTranslation()

  return (
    <header className="site-header" id="top">
      <Container className="site-header__inner">
        <Link
          className="site-brand"
          to={routes.home}
          aria-label={t.header.brandLabel}
          onClick={() => setMenuOpen(false)}
        >
          <span className="site-brand__marks" aria-hidden="true">
            <img src="/identity/engineering-faculty-mark.jpeg" alt="" />
            <img src="/identity/university-mark.jpeg" alt="" />
          </span>
          <span className="site-brand__names" lang={language}>
            <span className="site-brand__university">{t.header.university}</span>
            <span className="site-brand__faculty">{t.header.faculty}</span>
          </span>
        </Link>

        <button
          className="site-header__menu-toggle"
          type="button"
          aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`site-nav${menuOpen ? ' site-nav--open' : ''}`}
          id="primary-navigation"
          aria-label={t.header.navigationLabel}
        >
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `site-nav__link${isActive ? ' is-active' : ''}`
              }
              end={item.to === routes.home}
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {t.navigation[item.key]}
            </NavLink>
          ))}
        </nav>

        <div
          className="language-switcher"
          role="group"
          aria-label={t.header.languageLabel}
        >
          <button
            type="button"
            className={language === 'en' ? 'is-active' : ''}
            aria-label={t.header.selectEnglish}
            aria-pressed={language === 'en'}
            onClick={() => setLanguage('en')}
          >
            {t.header.englishShort}
          </button>
          <button
            type="button"
            className={language === 'ar' ? 'is-active' : ''}
            lang="ar"
            aria-label={t.header.selectArabic}
            aria-pressed={language === 'ar'}
            onClick={() => setLanguage('ar')}
          >
            {t.header.arabicShort}
          </button>
        </div>
      </Container>
    </header>
  )
}
