import { ButtonLink } from '../Button/Button'
import { Container } from '../Container/Container'
import { routes } from '../../app/routes'
import { useTranslation } from '../../localization/useTranslation'
import './ClosingCallToAction.css'

export function ClosingCallToAction() {
  const { t } = useTranslation()

  return (
    <section className="closing-section" aria-labelledby="closing-heading">
      <Container>
        <div className="closing-panel">
          <div className="closing-panel__copy">
            <p className="closing-panel__eyebrow">{t.home.closing.eyebrow}</p>
            <h2 id="closing-heading">{t.home.closing.title}</h2>
            <p>{t.home.closing.description}</p>
          </div>
          <ButtonLink to={routes.programs} variant="secondary">
            {t.home.closing.action}
            <span className="button-arrow" aria-hidden="true">
              →
            </span>
          </ButtonLink>
          <span className="closing-panel__ring" aria-hidden="true" />
        </div>
      </Container>
    </section>
  )
}
