import { ButtonLink } from '../Button/Button'
import { Container } from '../Container/Container'
import { routes } from '../../app/routes'
import { useTranslation } from '../../localization/useTranslation'
import './HeroSection.css'

export function HeroSection() {
  const { language, t } = useTranslation()

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <Container className="hero-section__layout">
        <div className="hero-section__copy">
          <p className="hero-section__eyebrow">{t.home.hero.eyebrow}</p>
          <h1 id="hero-title">
            {t.home.hero.titleStart}
            <span>{t.home.hero.titleEnd}</span>
          </h1>
          <p className="hero-section__description" lang={language}>
            {t.home.hero.description}
          </p>
          <div className="hero-section__actions">
            <ButtonLink to={routes.programs}>
              {t.home.hero.primaryAction}
              <span className="button-arrow" aria-hidden="true">
                →
              </span>
            </ButtonLink>
            <ButtonLink to={routes.academicTools} variant="secondary">
              {t.home.hero.secondaryAction}
            </ButtonLink>
          </div>
          <p className="hero-section__note">{t.home.hero.note}</p>
        </div>

        <div
          className="hero-visual"
          role="img"
          aria-label={t.home.hero.visualAlt}
        >
          <div className="hero-visual__grid" aria-hidden="true" />
          <div className="hero-visual__orbit hero-visual__orbit--outer" aria-hidden="true" />
          <div className="hero-visual__orbit hero-visual__orbit--inner" aria-hidden="true" />
          <div className="hero-visual__seal">
            <img src="/identity/engineering-faculty-mark.jpeg" alt="" />
          </div>
          <div className="hero-visual__label hero-visual__label--top">
            <span className="hero-visual__label-dot" />
            {t.home.hero.visualTop}
          </div>
          <div className="hero-visual__label hero-visual__label--bottom">
            <span>{t.home.hero.visualPrograms}</span>
            <span className="hero-visual__label-separator" />
            <span>{t.home.hero.visualStudyPlans}</span>
            <span className="hero-visual__label-separator" />
            <span>{t.home.hero.visualGuidance}</span>
          </div>
          <span className="hero-visual__coordinate" aria-hidden="true">
            {t.home.hero.visualCoordinate}
          </span>
        </div>
      </Container>
    </section>
  )
}
