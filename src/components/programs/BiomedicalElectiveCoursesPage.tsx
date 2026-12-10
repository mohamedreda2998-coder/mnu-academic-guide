import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import {
  biomedicalElectiveCourseCatalog,
  electiveSelectionRequirements,
  type BiomedicalElectiveCourse,
} from '../../data/programs/biomedical-elective-courses'
import { biomedicalProgram } from '../../data/programs/biomedical-biological-engineering'
import { regulationSourceTitle } from '../../data/programs/biomedical-study-plan'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './BiomedicalElectiveCoursesPage.css'

type ElectiveLabels =
  ReturnType<typeof useTranslation>['t']['programs']['electiveCourses']

function SourceNote({ labels }: { labels: ElectiveLabels }) {
  return (
    <p className="elective-courses__source">
      {labels.sourceLead}{' '}
      <cite lang="ar" dir="rtl">
        {regulationSourceTitle}
      </cite>
      {' · '}
      {labels.printedPage} <bdi dir="ltr">27</bdi>
    </p>
  )
}

function CourseCard({
  course,
  isSelected,
  isActive,
  isSelectionFull,
  onSelect,
  onViewDetails,
  labels,
}: {
  course: BiomedicalElectiveCourse
  isSelected: boolean
  isActive: boolean
  isSelectionFull: boolean
  onSelect: () => void
  onViewDetails: () => void
  labels: ElectiveLabels
}) {
  return (
    <article
      className={[
        'elective-courses__course-card',
        isSelected ? 'elective-courses__course-card--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="elective-courses__course-meta">
        <code dir="ltr">{course.code}</code>
        <span dir="ltr">
          {course.credits} {labels.creditHours}
        </span>
      </div>
      <h3 lang="ar" dir="rtl">
        {course.titleAr}
      </h3>
      <div className="elective-courses__course-actions">
        <button
          type="button"
          className="elective-courses__secondary-button"
          aria-pressed={isActive}
          onClick={onViewDetails}
        >
          {isActive ? labels.hideDetails : labels.viewDetails}
        </button>
        <button
          type="button"
          className="elective-courses__primary-button"
          aria-pressed={isSelected}
          disabled={isSelected || isSelectionFull}
          onClick={onSelect}
        >
          {isSelected
            ? labels.selected
            : isSelectionFull
              ? labels.selectionLimitReached
              : labels.addToSelection}
        </button>
      </div>
    </article>
  )
}

export function BiomedicalElectiveCoursesPage() {
  const { language, t } = useTranslation()
  const labels = t.programs.electiveCourses
  const [search, setSearch] = useState('')
  const [creditFilter, setCreditFilter] = useState('')
  const [selectedCourseCodes, setSelectedCourseCodes] = useState<string[]>([])
  const [activeCourseCode, setActiveCourseCode] = useState<string | null>(null)

  const creditHourOptions = [
    ...new Set(biomedicalElectiveCourseCatalog.map((course) => course.credits)),
  ].sort((a, b) => a - b)

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLocaleLowerCase(language)
    const compactQuery = query.replace(/\s+/g, '')

    return biomedicalElectiveCourseCatalog.filter((course) => {
      const matchesCredits =
        creditFilter === '' || course.credits === Number(creditFilter)
      const searchableText =
        `${course.code} ${course.titleAr}`.toLocaleLowerCase(language)
      const compactCode = course.code.replace(/\s+/g, '').toLocaleLowerCase()
      const matchesSearch =
        query === '' ||
        searchableText.includes(query) ||
        compactCode.includes(compactQuery)

      return matchesCredits && matchesSearch
    })
  }, [creditFilter, language, search])

  const selectedCourses = biomedicalElectiveCourseCatalog.filter((course) =>
    selectedCourseCodes.includes(course.code),
  )
  const selectedCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  )
  const activeCourse = biomedicalElectiveCourseCatalog.find(
    (course) => course.code === activeCourseCode,
  )
  const hasSelectionLimit = selectedCourses.length >= electiveSelectionRequirements.courseCount
  const hasRequiredCredits = selectedCredits >= electiveSelectionRequirements.creditHours
  const hasRequiredCourseCount =
    selectedCourses.length === electiveSelectionRequirements.courseCount

  const addCourse = (code: string) => {
    setSelectedCourseCodes((current) => {
      if (
        current.includes(code) ||
        current.length >= electiveSelectionRequirements.courseCount
      ) {
        return current
      }

      return [...current, code]
    })
  }

  const removeCourse = (code: string) => {
    setSelectedCourseCodes((current) =>
      current.filter((selectedCode) => selectedCode !== code),
    )
  }

  return (
    <main className="elective-courses" id="main-content">
      <section className="elective-courses__hero">
        <Container>
          <nav
            className="elective-courses__breadcrumb"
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
          <p className="elective-courses__eyebrow">
            {biomedicalProgram.name[language]}
          </p>
          <h1>{labels.title}</h1>
          <p className="elective-courses__hero-note">{labels.description}</p>
        </Container>
      </section>

      <Container>
        <nav
          className="elective-courses__section-nav"
          aria-label={labels.programNavigationLabel}
        >
          <Link to={routes.biomedicalProgram}>{labels.overview}</Link>
          <Link to={routes.biomedicalStudyPlan}>{labels.studyPlan}</Link>
          <Link to={routes.biomedicalCourseCoding}>{labels.courseCoding}</Link>
          <Link to={routes.biomedicalRequirements}>{labels.requirements}</Link>
          <a href="#elective-catalog" aria-current="location">
            {labels.title}
          </a>
        </nav>

        <section
          className="elective-courses__overview"
          aria-labelledby="elective-overview-title"
        >
          <div className="elective-courses__overview-heading">
            <p className="elective-courses__eyebrow">{labels.eyebrow}</p>
            <h2 id="elective-overview-title">{labels.overviewTitle}</h2>
            <p>{labels.overviewDescription}</p>
          </div>
          <div className="elective-courses__requirement-summary">
            <article>
              <strong dir="ltr">
                {electiveSelectionRequirements.courseCount}
              </strong>
              <span>{labels.requiredCourses}</span>
            </article>
            <article>
              <strong dir="ltr">
                {electiveSelectionRequirements.creditHours}
              </strong>
              <span>{labels.requiredCredits}</span>
            </article>
          </div>
        </section>

        <div className="elective-courses__notice" role="note">
          <p>{labels.englishTitlesNotice}</p>
          <p>{labels.prerequisitesNote}</p>
        </div>

        <div className="elective-courses__workspace">
          <section
            className="elective-courses__catalog"
            id="elective-catalog"
            aria-labelledby="elective-catalog-title"
          >
            <div className="elective-courses__catalog-heading">
              <div>
                <h2 id="elective-catalog-title">{labels.catalogTitle}</h2>
                <p>{labels.catalogDescription}</p>
              </div>
              <span className="elective-courses__course-count" dir="ltr">
                {filteredCourses.length} / {biomedicalElectiveCourseCatalog.length}
              </span>
            </div>

            <div className="elective-courses__filters">
              <label>
                <span>{labels.searchLabel}</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.currentTarget.value)}
                  placeholder={labels.searchPlaceholder}
                />
              </label>
              {creditHourOptions.length > 1 && (
                <label>
                  <span>{labels.creditFilterLabel}</span>
                  <select
                    value={creditFilter}
                    onChange={(event) =>
                      setCreditFilter(event.currentTarget.value)
                    }
                  >
                    <option value="">{labels.allCredits}</option>
                    {creditHourOptions.map((credits) => (
                      <option key={credits} value={credits}>
                        {credits} {labels.creditHours}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            {filteredCourses.length > 0 ? (
              <div className="elective-courses__course-grid">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.code}
                    course={course}
                    isSelected={selectedCourseCodes.includes(course.code)}
                    isActive={activeCourseCode === course.code}
                    isSelectionFull={hasSelectionLimit}
                    onSelect={() => addCourse(course.code)}
                    onViewDetails={() =>
                      setActiveCourseCode((current) =>
                        current === course.code ? null : course.code,
                      )
                    }
                    labels={labels}
                  />
                ))}
              </div>
            ) : (
              <p className="elective-courses__empty" role="status">
                {labels.noResults}
              </p>
            )}
            <SourceNote labels={labels} />
          </section>

          <aside
            className="elective-courses__selection"
            aria-labelledby="elective-selection-title"
          >
            <p className="elective-courses__eyebrow">{labels.selectionEyebrow}</p>
            <h2 id="elective-selection-title">{labels.selectionTitle}</h2>
            <p>{labels.selectionDescription}</p>

            <dl className="elective-courses__selection-summary">
              <div>
                <dt>{labels.selectedCourseCount}</dt>
                <dd dir="ltr">
                  {selectedCourses.length} /{' '}
                  {electiveSelectionRequirements.courseCount}
                </dd>
              </div>
              <div>
                <dt>{labels.selectedCreditCount}</dt>
                <dd dir="ltr">
                  {selectedCredits} / {electiveSelectionRequirements.creditHours}
                </dd>
              </div>
            </dl>

            <p
              className={`elective-courses__selection-status ${
                hasRequiredCourseCount && hasRequiredCredits
                  ? 'elective-courses__selection-status--complete'
                  : ''
              }`}
              aria-live="polite"
            >
              {hasRequiredCourseCount && hasRequiredCredits
                ? labels.selectionComplete
                : hasRequiredCredits
                  ? labels.creditsReachedCountIncomplete
                  : hasSelectionLimit
                    ? labels.creditRequirementNotMet
                  : labels.selectionInProgress}
            </p>

            {selectedCourses.length > 0 ? (
              <ul className="elective-courses__selected-list">
                {selectedCourses.map((course) => (
                  <li key={course.code}>
                    <span>
                      <code dir="ltr">{course.code}</code>
                      <span lang="ar" dir="rtl">
                        {course.titleAr}
                      </span>
                    </span>
                    <button
                      type="button"
                      aria-label={`${labels.removeCourse} ${course.code}`}
                      onClick={() => removeCourse(course.code)}
                    >
                      {labels.removeCourse}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="elective-courses__empty-selection">
                {labels.noCoursesSelected}
              </p>
            )}

            <p className="elective-courses__disclaimer">
              {labels.selectionDisclaimer}
            </p>
          </aside>
        </div>

        {activeCourse && (
          <section
            className="elective-courses__details"
            aria-labelledby="elective-details-title"
            aria-live="polite"
          >
            <div className="elective-courses__details-heading">
              <div>
                <p className="elective-courses__eyebrow">
                  {labels.detailsEyebrow}
                </p>
                <h2 id="elective-details-title">{labels.detailsTitle}</h2>
              </div>
              <button
                type="button"
                className="elective-courses__secondary-button"
                onClick={() => setActiveCourseCode(null)}
              >
                {labels.closeDetails}
              </button>
            </div>
            <dl className="elective-courses__details-grid">
              <div>
                <dt>{labels.courseCode}</dt>
                <dd>
                  <code dir="ltr">{activeCourse.code}</code>
                </dd>
              </div>
              <div>
                <dt>{labels.courseName}</dt>
                <dd lang="ar" dir="rtl">
                  {activeCourse.titleAr}
                </dd>
              </div>
              <div>
                <dt>{labels.creditHours}</dt>
                <dd dir="ltr">{activeCourse.credits}</dd>
              </div>
              <div>
                <dt>{labels.prerequisites}</dt>
                <dd>{labels.prerequisitesNotListed}</dd>
              </div>
            </dl>
            <p className="elective-courses__prerequisite-note">
              {labels.prerequisitesNote}
            </p>
            <SourceNote labels={labels} />
          </section>
        )}
      </Container>
    </main>
  )
}
