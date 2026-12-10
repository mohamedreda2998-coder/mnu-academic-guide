import { Container } from '../Container/Container'
import { useTranslation } from '../../localization/useTranslation'
import './JourneySection.css'

export function JourneySection() {
  const { language, t } = useTranslation()
  const numberFormat = new Intl.NumberFormat(language, {
    minimumIntegerDigits: 2,
    numberingSystem: language === 'ar' ? 'arab' : 'latn',
  })
  const steps = [
    {
      title: t.home.journey.stepOneTitle,
      description: t.home.journey.stepOneDescription,
    },
    {
      title: t.home.journey.stepTwoTitle,
      description: t.home.journey.stepTwoDescription,
    },
    {
      title: t.home.journey.stepThreeTitle,
      description: t.home.journey.stepThreeDescription,
    },
    {
      title: t.home.journey.stepFourTitle,
      description: t.home.journey.stepFourDescription,
    },
  ]

  return (
    <section
      className="section-shell journey-section"
      id="how-it-works"
      aria-labelledby="journey-heading"
    >
      <Container>
        <div className="section-heading section-heading--centered">
          <p className="section-heading__eyebrow">{t.home.journey.eyebrow}</p>
          <h2 id="journey-heading">{t.home.journey.title}</h2>
          <p>{t.home.journey.description}</p>
        </div>

        <ol className="journey-steps">
          {steps.map((step, index) => (
            <li className="journey-step" key={step.title}>
              <span className="journey-step__number" aria-hidden="true">
                {numberFormat.format(index + 1)}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
