import { Card } from '../Card/Card'
import { Container } from '../Container/Container'
import { useTranslation } from '../../localization/useTranslation'
import { AreaIcon, type AreaIconName } from './AreaIcon'
import './FeatureAreas.css'

const areaDetails: {
  id: string
  icon: AreaIconName
  titleKey:
    | 'programExplorerTitle'
    | 'academicToolsTitle'
    | 'regulationGuideTitle'
    | 'studentResourcesTitle'
  descriptionKey:
    | 'programExplorerDescription'
    | 'academicToolsDescription'
    | 'regulationGuideDescription'
    | 'studentResourcesDescription'
}[] = [
  {
    id: 'program-explorer',
    icon: 'programs',
    titleKey: 'programExplorerTitle',
    descriptionKey: 'programExplorerDescription',
  },
  {
    id: 'academic-tools',
    icon: 'tools',
    titleKey: 'academicToolsTitle',
    descriptionKey: 'academicToolsDescription',
  },
  {
    id: 'regulation-guide',
    icon: 'regulations',
    titleKey: 'regulationGuideTitle',
    descriptionKey: 'regulationGuideDescription',
  },
  {
    id: 'student-resources',
    icon: 'resources',
    titleKey: 'studentResourcesTitle',
    descriptionKey: 'studentResourcesDescription',
  },
]

export function FeatureAreas() {
  const { language, t } = useTranslation()
  const numberFormat = new Intl.NumberFormat(language, {
    minimumIntegerDigits: 2,
    numberingSystem: language === 'ar' ? 'arab' : 'latn',
  })

  return (
    <section
      className="section-shell feature-section"
      id="platform-areas"
      aria-labelledby="feature-heading"
    >
      <Container>
        <div className="section-heading">
          <p className="section-heading__eyebrow">{t.home.features.eyebrow}</p>
          <h2 id="feature-heading">{t.home.features.title}</h2>
          <p>{t.home.features.description}</p>
        </div>

        <div className="feature-grid">
          {areaDetails.map((area, index) => (
            <Card className="area-card" id={area.id} key={area.id}>
              <div className="area-card__topline">
                <span className="area-card__icon">
                  <AreaIcon name={area.icon} />
                </span>
                <span className="area-card__number">
                  {numberFormat.format(index + 1)}
                </span>
              </div>
              <h3>{t.home.features[area.titleKey]}</h3>
              <p>{t.home.features[area.descriptionKey]}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
