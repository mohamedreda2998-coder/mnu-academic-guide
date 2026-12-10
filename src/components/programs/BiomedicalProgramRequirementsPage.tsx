import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import { biomedicalProgramRequirements } from '../../data/programs/biomedical-program-requirements'
import { biomedicalProgram } from '../../data/programs/biomedical-biological-engineering'
import { regulationSourceTitle } from '../../data/programs/biomedical-study-plan'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './BiomedicalProgramRequirementsPage.css'

type RequirementsLabels =
  ReturnType<typeof useTranslation>['t']['programs']['requirements']

function SourceNote({
  pages,
  labels,
}: {
  pages: string
  labels: RequirementsLabels
}) {
  return (
    <p className="program-requirements__source">
      {labels.sourceLead}{' '}
      <cite lang="ar" dir="rtl">
        {regulationSourceTitle}
      </cite>
      {' · '}
      {labels.printedPages} <bdi dir="ltr">{pages}</bdi>
    </p>
  )
}

function RequirementCourseTable({
  courses,
  title,
  labels,
}: {
  courses: NonNullable<
    (typeof biomedicalProgramRequirements.categories)[number]['courses']
  >
  title: string
  labels: RequirementsLabels
}) {
  return (
    <div className="program-requirements__table-wrap" tabIndex={0}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">{labels.courseCode}</th>
            <th scope="col">{labels.courseName}</th>
            <th scope="col">{labels.creditHours}</th>
            <th scope="col">{labels.printedPages}</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.code}>
              <td>
                <code dir="ltr">{course.code}</code>
              </td>
              <td>
                <span lang="ar" dir="rtl">
                  {course.titleAr ?? labels.titleNotVerified}
                </span>
                {course.titleNeedsReview && (
                  <small className="program-requirements__review">
                    {labels.reviewNeeded}
                  </small>
                )}
              </td>
              <td dir="ltr">{course.creditHours}</td>
              <td dir="ltr">{course.sourcePage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function BiomedicalProgramRequirementsPage() {
  const { language, t } = useTranslation()
  const labels = t.programs.requirements
  const { categories, totalCreditHours } = biomedicalProgramRequirements

  return (
    <main className="program-requirements" id="main-content">
      <section className="program-requirements__hero">
        <Container>
          <nav
            className="program-requirements__breadcrumb"
            aria-label={labels.breadcrumbNavigationLabel}
          >
            <Link to={routes.programs}>{labels.breadcrumbPrograms}</Link>
            <span aria-hidden="true">/</span>
            <Link to={routes.biomedicalProgram}>
              {biomedicalProgram.name[language]}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{labels.title}</span>
          </nav>
          <p className="program-requirements__eyebrow">
            {biomedicalProgram.name[language]}
          </p>
          <h1>{labels.title}</h1>
          <p className="program-requirements__hero-note">
            {labels.description}
          </p>
        </Container>
      </section>

      <Container>
        <nav
          className="program-requirements__section-nav"
          aria-label={labels.programNavigationLabel}
        >
          <Link to={routes.biomedicalProgram}>{labels.overview}</Link>
          <Link to={routes.biomedicalStudyPlan}>{labels.studyPlan}</Link>
          <Link to={routes.biomedicalCourseCoding}>{labels.courseCoding}</Link>
          <a href="#requirements-overview" aria-current="location">
            {labels.title}
          </a>
        </nav>

        <section
          id="requirements-overview"
          className="program-requirements__overview"
          aria-labelledby="requirements-overview-title"
        >
          <div className="program-requirements__total">
            <p>{labels.totalCreditsLabel}</p>
            <strong dir="ltr">{totalCreditHours}</strong>
            <span>{labels.creditHours}</span>
          </div>
          <div className="program-requirements__overview-content">
            <div className="program-requirements__section-heading">
              <p className="program-requirements__eyebrow">
                {labels.eyebrow}
              </p>
              <h2 id="requirements-overview-title">
                {labels.overviewTitle}
              </h2>
              <p>{labels.overviewDescription}</p>
            </div>
            <div
              className="program-requirements__distribution"
              role="img"
              aria-label={labels.distributionChart}
            >
              {categories.map((category) => {
                const percentage =
                  (category.creditHours * 100) / totalCreditHours

                return (
                  <span
                    key={category.id}
                    className={`program-requirements__segment program-requirements__segment--${category.id}`}
                    style={{ flexBasis: `${percentage}%` }}
                    aria-hidden="true"
                  />
                )
              })}
            </div>
            <div className="program-requirements__category-cards">
              {categories.map((category) => {
                const percentage =
                  (category.creditHours * 100) / totalCreditHours

                return (
                  <article
                    key={category.id}
                    className={`program-requirements__category-card program-requirements__category-card--${category.id}`}
                  >
                    <h3>{labels.categories[category.id]}</h3>
                    <strong dir="ltr">{category.creditHours}</strong>
                    <span>{labels.creditHours}</span>
                    <p dir="ltr">{percentage.toFixed(1)}%</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <p className="program-requirements__translation-note">
          {labels.translationNotice}
        </p>

        <div className="program-requirements__details">
          {categories.map((category) => (
            <section
              key={category.id}
              className="program-requirements__section"
              aria-labelledby={`requirement-${category.id}-title`}
            >
              <div className="program-requirements__section-heading">
                <p className="program-requirements__eyebrow">
                  {labels.eyebrow}
                </p>
                <h2 id={`requirement-${category.id}-title`}>
                  {labels.categories[category.id]}
                </h2>
                <p>{labels.categoryDescriptions[category.id]}</p>
              </div>

              {category.courses ? (
                <>
                  <div className="program-requirements__category-summary">
                    <strong dir="ltr">{category.creditHours}</strong>
                    <span>{labels.creditHours}</span>
                    <span aria-hidden="true">·</span>
                    <strong dir="ltr">{category.courseCount}</strong>
                    <span>{labels.compulsoryCourses}</span>
                  </div>
                  <RequirementCourseTable
                    courses={category.courses}
                    title={
                      category.id === 'university'
                        ? labels.courseTableCaption.university
                        : labels.courseTableCaption.faculty
                    }
                    labels={labels}
                  />
                  <SourceNote
                    pages={String(category.sourcePage)}
                    labels={labels}
                  />
                </>
              ) : (
                <div className="program-requirements__discipline">
                  {category.breakdown?.map((item) => (
                    <article
                      key={item.id}
                      className="program-requirements__discipline-card"
                    >
                      <h3>{labels.disciplineItems[item.id].title}</h3>
                      <div>
                        <strong dir="ltr">{item.creditHours}</strong>
                        <span>{labels.creditHours}</span>
                        {item.courseCount !== undefined && (
                          <>
                            <span aria-hidden="true">·</span>
                            <strong dir="ltr">{item.courseCount}</strong>
                            <span>{labels.courseCount}</span>
                          </>
                        )}
                      </div>
                      <p>{labels.disciplineItems[item.id].description}</p>
                    </article>
                  ))}
                  <div className="program-requirements__category-total">
                    <span>{labels.disciplineTotal}</span>
                    <strong dir="ltr">{category.creditHours}</strong>
                    <span>{labels.creditHours}</span>
                  </div>
                  <SourceNote pages="26–28" labels={labels} />
                </div>
              )}
            </section>
          ))}
        </div>
      </Container>
    </main>
  )
}
