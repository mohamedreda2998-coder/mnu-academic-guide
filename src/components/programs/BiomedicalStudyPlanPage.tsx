import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import {
  electiveCourses,
  levelTotals,
  overallCredits,
  regulationSourceTitle,
  studyPlanSemesters,
  trainingAndProjects,
  type StudyLevel,
  type StudyPlanSemester,
} from '../../data/programs/biomedical-study-plan'
import { biomedicalProgram } from '../../data/programs/biomedical-biological-engineering'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './BiomedicalStudyPlanPage.css'

type CourseSearchResult = {
  code: string
  titleAr: string
  location: 'semester' | 'electives' | 'training'
  level?: StudyLevel
  semesterNumber?: StudyPlanSemester['number']
}

export function BiomedicalStudyPlanPage() {
  const { language, t } = useTranslation()
  const labels = t.programs.studyPlan
  const [selectedLevel, setSelectedLevel] = useState<StudyLevel>('000')
  const [selectedSemesterNumber, setSelectedSemesterNumber] =
    useState<StudyPlanSemester['number']>(1)
  const [courseSearch, setCourseSearch] = useState('')

  const semestersForLevel = useMemo(
    () => studyPlanSemesters.filter((semester) => semester.level === selectedLevel),
    [selectedLevel],
  )

  const selectedSemester = semestersForLevel.find(
    (semester) => semester.number === selectedSemesterNumber,
  )

  const searchResults = useMemo(() => {
    const query = courseSearch.trim().toLocaleLowerCase(language)
    if (!query) return []

    const semesterCourses: CourseSearchResult[] = studyPlanSemesters.flatMap(
      (semester) =>
        semester.courses.map((course) => ({
          code: course.code,
          titleAr: course.titleAr.value,
          location: 'semester',
          level: semester.level,
          semesterNumber: semester.number,
        })),
    )
    const otherCourses: CourseSearchResult[] = [
      ...electiveCourses.map((course) => ({
        code: course.code,
        titleAr: course.titleAr,
        location: 'electives' as const,
      })),
      ...trainingAndProjects.map((course) => ({
        code: course.code,
        titleAr: course.titleAr.value,
        location: 'training' as const,
      })),
    ]

    return [...semesterCourses, ...otherCourses].filter((course) =>
      `${course.code} ${course.titleAr}`.toLocaleLowerCase(language).includes(query),
    )
  }, [courseSearch, language])

  const calculatedLevelCredits = (level: StudyLevel) =>
    studyPlanSemesters
      .filter((semester) => semester.level === level)
      .reduce(
        (sum, semester) =>
          sum +
          semester.courses.reduce(
            (courseSum, course) => courseSum + course.workload.credits,
            0,
          ),
        0,
      )

  const calculatedOverall = studyPlanSemesters.reduce(
    (sum, semester) =>
      sum +
      semester.courses.reduce(
        (courseSum, course) => courseSum + course.workload.credits,
        0,
      ),
    0,
  )

  const semesterLabel = (semester: StudyPlanSemester) =>
    `${labels.semester} ${semester.number}`

  const handleLevelChange = (level: StudyLevel) => {
    const firstSemester = studyPlanSemesters.find(
      (semester) => semester.level === level,
    )
    setSelectedLevel(level)
    if (firstSemester) setSelectedSemesterNumber(firstSemester.number)
  }

  return (
    <main className="study-plan" id="main-content">
      <section className="study-plan__hero">
        <Container>
          <nav className="study-plan__breadcrumb" aria-label={labels.breadcrumbNavigationLabel}>
            <Link to={routes.programs}>{labels.breadcrumbPrograms}</Link>
            <span aria-hidden="true">/</span>
            <Link to={routes.biomedicalProgram}>
              {biomedicalProgram.name[language]}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{labels.title}</span>
          </nav>
          <p className="study-plan__eyebrow">{labels.eyebrow}</p>
          <h1>{labels.title}</h1>
          <p className="study-plan__hero-note">{labels.description}</p>
        </Container>
      </section>

      <Container>
        <nav className="study-plan__section-nav" aria-label={labels.programNavigationLabel}>
          <Link to={routes.biomedicalProgram}>{labels.overview}</Link>
          <a href="#semester-plan" aria-current="location">{labels.semesterPlan}</a>
          <a href="#electives">{labels.electives}</a>
          <a href="#training-projects">{labels.trainingProjects}</a>
        </nav>

        <section className="study-plan__summary" aria-label={labels.summary}>
          <article>
            <span>{labels.totalCredits}</span>
            <strong dir="ltr">{calculatedOverall} / {overallCredits}</strong>
          </article>
          {levelTotals.map((item) => (
            <article key={item.level}>
              <span>{labels.level} {item.level}</span>
              <strong dir="ltr">
                {calculatedLevelCredits(item.level)} / {item.credits}
              </strong>
            </article>
          ))}
        </section>
        <p className="study-plan__structure-summary">{labels.structureSummary}</p>

        {calculatedOverall !== overallCredits && (
          <p className="study-plan__notice" role="status">
            {labels.calculatedMismatch}: {calculatedOverall} / {overallCredits}
          </p>
        )}

        <p className="study-plan__translation-note">{labels.englishTitleNotice}</p>

        <section id="semester-plan" className="study-plan__section">
          <div className="study-plan__section-heading">
            <p className="study-plan__eyebrow">{labels.eyebrow}</p>
            <h2>{labels.semesterPlan}</h2>
          </div>

          <div className="study-plan__search">
            <label htmlFor="study-plan-course-search">{labels.searchCourses}</label>
            <input
              id="study-plan-course-search"
              type="search"
              value={courseSearch}
              onChange={(event) => setCourseSearch(event.target.value)}
              placeholder={labels.searchPlaceholder}
              autoComplete="off"
            />
            {courseSearch.trim() && (
              <div className="study-plan__search-results" role="region" aria-live="polite">
                {searchResults.length === 0 ? (
                  <p>{labels.noSearchResults}</p>
                ) : (
                  <ul>
                    {searchResults.map((result) => (
                      <li key={`${result.location}-${result.code}`}>
                        <button
                          type="button"
                          onClick={() => {
                            if (
                              result.location === 'semester' &&
                              result.level &&
                              result.semesterNumber
                            ) {
                              setSelectedLevel(result.level)
                              setSelectedSemesterNumber(result.semesterNumber)
                              return
                            }
                            document
                              .getElementById(
                                result.location === 'electives'
                                  ? 'electives'
                                  : 'training-projects',
                              )
                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                          }}
                        >
                          <span dir="ltr">{result.code}</span>
                          <span lang="ar" dir="rtl">{result.titleAr}</span>
                          <small>
                            {result.location === 'semester'
                              ? `${labels.level} ${result.level} · ${labels.semester} ${result.semesterNumber}`
                              : result.location === 'electives'
                                ? labels.searchElective
                                : labels.searchTraining}
                          </small>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="study-plan__filters" role="group" aria-label={labels.filterByLevel}>
            {levelTotals.map((item) => (
              <button
                type="button"
                key={item.level}
                className={selectedLevel === item.level ? 'is-active' : ''}
                aria-pressed={selectedLevel === item.level}
                onClick={() => handleLevelChange(item.level)}
              >
                {labels.level} {item.level}
              </button>
            ))}
          </div>

          <div className="study-plan__semester-selector" role="group" aria-label={labels.selectSemester}>
            <span>{labels.selectSemester}</span>
            {semestersForLevel.map((semester) => (
              <button
                type="button"
                key={semester.number}
                className={selectedSemesterNumber === semester.number ? 'is-active' : ''}
                aria-pressed={selectedSemesterNumber === semester.number}
                onClick={() => setSelectedSemesterNumber(semester.number)}
              >
                {semesterLabel(semester)}
              </button>
            ))}
          </div>

          {selectedSemester && (
            <article className="study-plan__semester" key={selectedSemester.number}>
              <header>
                <div>
                  <p>{labels.level} {selectedSemester.level}</p>
                  <h3>{semesterLabel(selectedSemester)}</h3>
                </div>
                <dl>
                  <div>
                    <dt>{labels.semesterCredits}</dt>
                    <dd dir="ltr">
                      {selectedSemester.courses.reduce(
                        (sum, course) => sum + course.workload.credits,
                        0,
                      )} / {selectedSemester.totalCredits}
                    </dd>
                  </div>
                  <div><dt>{labels.contactHours}</dt><dd dir="ltr">{selectedSemester.totalContactHours}</dd></div>
                  <div><dt>SWL</dt><dd dir="ltr">{selectedSemester.totalSwl}</dd></div>
                </dl>
              </header>

              <div
                className="study-plan__table-wrap"
                tabIndex={0}
                aria-label={`${semesterLabel(selectedSemester)} ${labels.courseTable}`}
              >
                <table>
                  <caption>
                    {semesterLabel(selectedSemester)} · {labels.level} {selectedSemester.level}
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">{labels.code}</th>
                      <th scope="col">{labels.course}</th>
                      <th scope="col">{labels.credits}</th>
                      <th scope="col">{labels.lecture}</th>
                      <th scope="col">{labels.tutorial}</th>
                      <th scope="col">{labels.lab}</th>
                      <th scope="col">SWL</th>
                      <th scope="col">{labels.prerequisites}</th>
                      <th scope="col">{labels.details}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSemester.courses.map((course, index) => {
                      const prerequisites = course.prerequisites?.value ?? []
                      const prerequisiteText = prerequisites
                        .map((prerequisite) => prerequisite.sourceText)
                        .join(' · ')

                      return (
                        <tr key={`${course.code}-${index}`}>
                          <th scope="row" dir="ltr">{course.code}</th>
                          <td dir="auto">
                            <span>{course.titleAr.value}</span>
                            {course.titleAr.needsReview && (
                              <span className="study-plan__review-badge">{labels.reviewNeeded}</span>
                            )}
                            <span className={`study-plan__course-type study-plan__course-type--${course.courseType}`}>
                              {labels.courseTypes[course.courseType]}
                            </span>
                          </td>
                          <td dir="ltr">{course.workload.credits}</td>
                          <td dir="ltr">{course.workload.lectures}</td>
                          <td dir="ltr">{course.workload.tutorials}</td>
                          <td dir="ltr">{course.workload.lab}</td>
                          <td dir="ltr">{course.workload.swl}</td>
                          <td lang="ar" dir="rtl">
                            {prerequisiteText || labels.notListed}
                            {course.prerequisites?.needsReview && (
                              <span className="study-plan__review-badge">{labels.reviewNeeded}</span>
                            )}
                          </td>
                          <td>
                            <details className="study-plan__details">
                              <summary>{labels.details}</summary>
                              <dl>
                                <div>
                                  <dt>{labels.courseType}</dt>
                                  <dd>{labels.courseTypes[course.courseType]}</dd>
                                </div>
                                <div>
                                  <dt>{labels.credits}</dt>
                                  <dd dir="ltr">{course.workload.credits}</dd>
                                </div>
                                <div>
                                  <dt>{labels.contactHours}</dt>
                                  <dd dir="ltr">
                                    {labels.lecture} {course.workload.lectures} · {labels.tutorial} {course.workload.tutorials} · {labels.lab} {course.workload.lab}
                                  </dd>
                                </div>
                                <div><dt>SWL</dt><dd dir="ltr">{course.workload.swl}</dd></div>
                                <div>
                                  <dt>{labels.prerequisites}</dt>
                                  <dd dir="auto">
                                    {prerequisiteText || labels.notListed}
                                    {course.prerequisites?.needsReview && (
                                      <span className="study-plan__review-badge">{labels.reviewNeeded}</span>
                                    )}
                                  </dd>
                                </div>
                                <div>
                                  <dt>{labels.source}</dt>
                                  <dd>{labels.printedPage} {course.sourcePage}</dd>
                                </div>
                                {course.graduationRequirement && (
                                  <div>
                                    <dt>{labels.graduationRequirement}</dt>
                                    <dd>(*)</dd>
                                  </div>
                                )}
                              </dl>
                            </details>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <p className="study-plan__source">
                {labels.sourceLead}{' '}
                <cite lang="ar" dir="rtl">{regulationSourceTitle}</cite>
                {' · '}{labels.printedPage} {selectedSemester.sourcePage}
              </p>
            </article>
          )}
        </section>

        <section id="electives" className="study-plan__section study-plan__section--tinted">
          <div className="study-plan__section-heading">
            <p className="study-plan__eyebrow">{labels.eyebrow}</p>
            <h2>{labels.electives}</h2>
          </div>
          <p className="study-plan__rule">{labels.electiveRule}</p>
          <div className="study-plan__elective-grid">
            {electiveCourses.map((course) => (
              <article key={course.code}>
                <code dir="ltr">{course.code}</code>
                <h3 lang="ar" dir="rtl">{course.titleAr}</h3>
                <span className="study-plan__course-type study-plan__course-type--elective">
                  {labels.courseTypes[course.courseType]}
                </span>
                <p>{labels.credits}: <strong dir="ltr">{course.credits}</strong></p>
              </article>
            ))}
          </div>
          <p className="study-plan__source">
            {labels.sourceLead} <cite lang="ar" dir="rtl">{regulationSourceTitle}</cite>
            {' · '}{labels.printedPage} 27
          </p>
        </section>

        <section id="training-projects" className="study-plan__section">
          <div className="study-plan__section-heading">
            <p className="study-plan__eyebrow">{labels.eyebrow}</p>
            <h2>{labels.trainingProjects}</h2>
          </div>
          <p className="study-plan__rule">{labels.trainingCreditsRule}</p>
          <p className="study-plan__notation-note">{labels.trainingNotationNote}</p>
          <div className="study-plan__table-wrap" tabIndex={0} aria-label={labels.trainingProjects}>
            <table>
              <caption>{labels.trainingProjects}</caption>
              <thead>
                <tr>
                  <th scope="col">{labels.code}</th>
                  <th scope="col">{labels.course}</th>
                  <th scope="col">{labels.courseType}</th>
                  <th scope="col">{labels.credits}</th>
                  <th scope="col">{labels.sourceMarker}</th>
                </tr>
              </thead>
              <tbody>
                {trainingAndProjects.map((course) => (
                  <tr key={course.code}>
                    <th scope="row" dir="ltr">{course.code}</th>
                    <td lang="ar" dir="rtl">
                      {course.titleAr.value}
                      {course.titleAr.needsReview && (
                        <span className="study-plan__review-badge">{labels.reviewNeeded}</span>
                      )}
                    </td>
                    <td>
                      <span className={`study-plan__course-type study-plan__course-type--${course.courseType}`}>
                        {labels.courseTypes[course.courseType]}
                      </span>
                    </td>
                    <td dir="ltr">{course.creditHours}</td>
                    <td>{course.graduationRequirement ? '(*)' : '--'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="study-plan__source">
            {labels.sourceLead} <cite lang="ar" dir="rtl">{regulationSourceTitle}</cite>
            {' · '}{labels.printedPage} 28
          </p>
        </section>
      </Container>
    </main>
  )
}
