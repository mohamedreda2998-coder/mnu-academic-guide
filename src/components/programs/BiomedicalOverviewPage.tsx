import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import {
  biomedicalProgram,
  regulationSourceTitle,
  type AcademicText,
  type RegulationPage,
  type SourcedText,
} from '../../data/programs/biomedical-biological-engineering'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './BiomedicalOverviewPage.css'

function AcademicTextContent({
  text,
  language,
}: {
  text: AcademicText
  language: 'ar' | 'en'
}) {
  const hasArabicText = language === 'ar' && text.ar !== undefined

  return (
    <span
      lang={hasArabicText ? 'ar' : 'en'}
      dir={hasArabicText ? 'rtl' : 'ltr'}
    >
      {hasArabicText ? text.ar : text.en}
    </span>
  )
}

function SourceCitation({ page }: { page: RegulationPage }) {
  const { t } = useTranslation()

  return (
    <p className="program-overview__source">
      <span>{t.programs.overview.sourceLead}</span>{' '}
      <cite lang="ar" dir="rtl">
        {regulationSourceTitle}
      </cite>
      <span>
        {' · '}
        {t.programs.overview.printedPage} {page}
      </span>
    </p>
  )
}

function SourcedList({
  items,
  language,
  className = '',
}: {
  items: SourcedText[]
  language: 'ar' | 'en'
  className?: string
}) {
  return (
    <ol className={['program-overview__list', className].filter(Boolean).join(' ')}>
      {items.map((item, index) => (
        <li key={`${item.sourcePage}-${index}`}>
          <AcademicTextContent text={item.text} language={language} />
        </li>
      ))}
    </ol>
  )
}

export function BiomedicalOverviewPage() {
  const { language, t } = useTranslation()
  const overview = t.programs.overview

  return (
    <main className="program-overview" id="main-content">
      <section className="program-overview__hero">
        <Container>
          <nav
            className="program-overview__breadcrumb"
            aria-label={overview.breadcrumbNavigationLabel}
          >
            <Link to={routes.programs}>{overview.breadcrumbLabel}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {biomedicalProgram.name[language]}
            </span>
          </nav>
          <p className="program-overview__eyebrow">{overview.eyebrow}</p>
          <h1>{biomedicalProgram.name[language]}</h1>
          <p className="program-overview__hero-note">
            {t.programs.explorer.cardDescription}
          </p>
        </Container>
      </section>

      <Container>
        <nav
          className="program-overview__section-nav"
          aria-label={overview.navigationLabel}
        >
          <ul>
            <li>
              <a href="#overview" aria-current="location">
                {overview.overview}
              </a>
            </li>
            <li>
              <Link to={routes.biomedicalStudyPlan}>
                {overview.studyPlan}
              </Link>
            </li>
            <li>
              <Link to={routes.biomedicalCourseCoding}>
                {overview.courseCoding}
              </Link>
            </li>
            <li>
              <Link to={routes.biomedicalRequirements}>
                {overview.requirements}
              </Link>
            </li>
            <li>
              <Link to={routes.biomedicalElectiveCourses}>
                {overview.electiveCourses}
              </Link>
            </li>
            <li>
              <span aria-disabled="true">
                {overview.courses}
                <span className="program-overview__upcoming">
                  {overview.upcoming}
                </span>
              </span>
            </li>
            <li>
              <span aria-disabled="true">
                {overview.skills}
                <span className="program-overview__upcoming">
                  {overview.upcoming}
                </span>
              </span>
            </li>
            <li>
              <span aria-disabled="true">
                {overview.careerOpportunities}
                <span className="program-overview__upcoming">
                  {overview.upcoming}
                </span>
              </span>
            </li>
          </ul>
        </nav>

        <div className="program-overview__translation-note" role="note">
          {overview.translationNotice}
        </div>

        <section
          className="program-overview__section"
          id="overview"
          aria-labelledby="program-definition-title"
        >
          <div className="program-overview__section-heading">
            <p className="program-overview__eyebrow">
              {t.programs.explorer.eyebrow}
            </p>
            <h2 id="program-definition-title">{overview.definition}</h2>
          </div>

          <p className="program-overview__lead">
            <AcademicTextContent
              text={biomedicalProgram.definition.statement.text}
              language={language}
            />
          </p>

          <div className="program-overview__applications">
            <h3>{overview.applicationAreas}</h3>
            <SourcedList
              items={biomedicalProgram.definition.applications}
              language={language}
              className="program-overview__application-list"
            />
          </div>

          <div className="program-overview__definition-grid">
            <article>
              <h3>{overview.foundation}</h3>
              <p>
                <AcademicTextContent
                  text={biomedicalProgram.definition.foundation.text}
                  language={language}
                />
              </p>
            </article>
            <article>
              <h3>{overview.learning}</h3>
              <p>
                <AcademicTextContent
                  text={biomedicalProgram.definition.learning.text}
                  language={language}
                />
              </p>
            </article>
          </div>
          <SourceCitation
            page={biomedicalProgram.definition.statement.sourcePage}
          />
        </section>

        <section
          className="program-overview__section program-overview__section--tinted"
          aria-labelledby="program-vision-mission-title"
        >
          <div className="program-overview__section-heading">
            <p className="program-overview__eyebrow">{overview.eyebrow}</p>
            <h2 id="program-vision-mission-title">
              {overview.visionAndMission}
            </h2>
          </div>
          <div className="program-overview__statement-grid">
            <article className="program-overview__statement">
              <h3>{overview.vision}</h3>
              <p>
                <AcademicTextContent
                  text={biomedicalProgram.vision.text}
                  language={language}
                />
              </p>
              <SourceCitation page={biomedicalProgram.vision.sourcePage} />
            </article>
            <article className="program-overview__statement">
              <h3>{overview.mission}</h3>
              <p>
                <AcademicTextContent
                  text={biomedicalProgram.mission.text}
                  language={language}
                />
              </p>
              <SourceCitation page={biomedicalProgram.mission.sourcePage} />
            </article>
          </div>
        </section>

        <section
          className="program-overview__section"
          aria-labelledby="program-objectives-title"
        >
          <div className="program-overview__section-heading">
            <p className="program-overview__eyebrow">{overview.eyebrow}</p>
            <h2 id="program-objectives-title">{overview.objectives}</h2>
          </div>
          <SourcedList
            items={biomedicalProgram.objectives}
            language={language}
            className="program-overview__numbered-list"
          />
          <SourceCitation
            page={biomedicalProgram.objectives[0].sourcePage}
          />
        </section>

        <section
          className="program-overview__section program-overview__section--tinted"
          aria-labelledby="graduate-profile-title"
        >
          <div className="program-overview__section-heading">
            <p className="program-overview__eyebrow">{overview.eyebrow}</p>
            <h2 id="graduate-profile-title">{overview.graduateProfile}</h2>
          </div>
          <SourcedList
            items={biomedicalProgram.graduateProfile}
            language={language}
            className="program-overview__numbered-list program-overview__numbered-list--columns"
          />
          <SourceCitation
            page={biomedicalProgram.graduateProfile[0].sourcePage}
          />
        </section>

        <section
          className="program-overview__section"
          aria-labelledby="graduate-competencies-title"
        >
          <div className="program-overview__section-heading">
            <p className="program-overview__eyebrow">{overview.eyebrow}</p>
            <h2 id="graduate-competencies-title">{overview.competencies}</h2>
          </div>

          <section
            className="program-overview__competency-group"
            aria-labelledby="nars-competencies-title"
          >
            <h3 id="nars-competencies-title">{overview.nars2018}</h3>
            <ul className="program-overview__competencies">
              {biomedicalProgram.narsCompetencies.map((competency) => (
                <li key={competency.code}>
                  <span className="program-overview__competency-code" dir="ltr">
                    {competency.code}
                  </span>
                  <span lang="en" dir="ltr">
                    {competency.description}
                  </span>
                </li>
              ))}
            </ul>
            <SourceCitation
              page={biomedicalProgram.narsCompetencies[0].sourcePage}
            />
          </section>

          <section
            className="program-overview__competency-group"
            aria-labelledby="program-specific-title"
          >
            <h3 id="program-specific-title">{overview.programSpecific}</h3>
            <ul className="program-overview__competencies">
              {biomedicalProgram.programSpecificCompetencies.map(
                (competency) => (
                  <li key={competency.code}>
                    <span
                      className="program-overview__competency-code"
                      dir="ltr"
                    >
                      {competency.code}
                    </span>
                    <span lang="en" dir="ltr">
                      {competency.description}
                    </span>
                  </li>
                ),
              )}
            </ul>
            <SourceCitation
              page={
                biomedicalProgram.programSpecificCompetencies[0].sourcePage
              }
            />
          </section>
        </section>
      </Container>
    </main>
  )
}
