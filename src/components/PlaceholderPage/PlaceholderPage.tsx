import type { PlaceholderPageKey } from '../../app/routes'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './PlaceholderPage.css'

type PlaceholderPageProps = {
  page: PlaceholderPageKey
}

export function PlaceholderPage({ page }: PlaceholderPageProps) {
  const { t } = useTranslation()
  const content = t.pages[page]

  return (
    <main className="placeholder-page" id="main-content">
      <Container>
        <section
          className="placeholder-page__content"
          aria-labelledby="placeholder-title"
        >
          <p className="placeholder-page__eyebrow">{t.common.academicGuide}</p>
          <h1 id="placeholder-title">{content.title}</h1>
          <p className="placeholder-page__description">{content.description}</p>
          <p className="placeholder-page__notice">{t.common.placeholderNotice}</p>
        </section>
      </Container>
    </main>
  )
}
