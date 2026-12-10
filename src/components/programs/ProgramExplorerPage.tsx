import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import { ButtonLink } from '../Button/Button'
import { Card } from '../Card/Card'
import { Container } from '../Container/Container'
import { biomedicalProgram } from '../../data/programs/biomedical-biological-engineering'
import { useTranslation } from '../../localization/useTranslation'
import './ProgramExplorerPage.css'

export function ProgramExplorerPage() {
  const { language, t } = useTranslation()

  return (
    <main className="program-explorer" id="main-content">
      <section className="program-explorer__hero">
        <Container>
          <p className="program-explorer__eyebrow">
            {t.programs.explorer.eyebrow}
          </p>
          <h1>{t.programs.explorer.title}</h1>
          <p className="program-explorer__intro">
            {t.programs.explorer.description}
          </p>
        </Container>
      </section>

      <section
        className="program-explorer__catalog"
        aria-labelledby="program-catalog-title"
      >
        <Container>
          <div className="program-explorer__section-heading">
            <p className="program-explorer__eyebrow">
              {t.programs.explorer.eyebrow}
            </p>
            <h2 id="program-catalog-title">
              {t.programs.explorer.sectionTitle}
            </h2>
          </div>

          <Card className="program-card">
            <div className="program-card__meta">
              <span className="program-card__index" aria-hidden="true">
                01
              </span>
              <span>{t.programs.overview.eyebrow}</span>
            </div>
            <h3>
              <Link to={routes.biomedicalProgram}>
                {biomedicalProgram.name[language]}
              </Link>
            </h3>
            <p>{t.programs.explorer.cardDescription}</p>
            <ButtonLink
              to={routes.biomedicalProgram}
              className="program-card__action"
              variant="secondary"
            >
              {t.programs.explorer.viewOverview}
            </ButtonLink>
          </Card>
        </Container>
      </section>
    </main>
  )
}
