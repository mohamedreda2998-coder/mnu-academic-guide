import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { routes } from '../../app/routes'
import {
  courseCodeDigitOptions,
  courseCodeEntries,
  courseCodeExamples,
  courseCodePrefixReferences,
  getCourseCodeEntry,
  parseCourseCode,
  type CourseCodeParts,
} from '../../data/programs/biomedical-course-coding'
import { biomedicalProgram } from '../../data/programs/biomedical-biological-engineering'
import { regulationSourceTitle } from '../../data/programs/biomedical-study-plan'
import { useTranslation } from '../../localization/useTranslation'
import { Container } from '../Container/Container'
import './BiomedicalCourseCodingPage.css'

function CodeBreakdown({
  code,
  parts,
  prefixMeaning,
  labels,
}: {
  code: string
  parts: CourseCodeParts
  prefixMeaning?: string
  labels: ReturnType<typeof useTranslation>['t']['programs']['courseCoding']
}) {
  return (
    <div className="course-coding__breakdown">
      <div
        className="course-coding__code-parts"
        dir="ltr"
        aria-label={`${labels.codeStructure}: ${code}`}
      >
        <span className="course-coding__code-part course-coding__code-part--prefix">
          {parts.prefix}
        </span>
        <span className="course-coding__code-part course-coding__code-part--level">
          {parts.levelDigit}
        </span>
        <span className="course-coding__code-part course-coding__code-part--specialization">
          {parts.specializationDigit}
        </span>
        <span className="course-coding__code-part course-coding__code-part--sequence">
          {parts.sequenceDigit}
        </span>
      </div>
      <dl className="course-coding__parts-list">
        <div>
          <dt>{labels.prefixPart}</dt>
          <dd>{prefixMeaning ?? labels.unspecifiedMeaning}</dd>
        </div>
        <div>
          <dt>{labels.levelDigit}</dt>
          <dd>
            <code dir="ltr">{parts.levelDigit}</code>
            {' · '}
            {labels.level} {parts.levelDigit}00
          </dd>
        </div>
        <div>
          <dt>{labels.specializationDigit}</dt>
          <dd>
            <code dir="ltr">{parts.specializationDigit}</code>
            {' · '}
            {labels.specializationExplanation}
          </dd>
        </div>
        <div>
          <dt>{labels.sequenceDigit}</dt>
          <dd>
            <code dir="ltr">{parts.sequenceDigit}</code>
            {' · '}
            {labels.sequenceExplanation}
          </dd>
        </div>
      </dl>
    </div>
  )
}

function SourceNote({
  page,
  labels,
}: {
  page: number
  labels: ReturnType<typeof useTranslation>['t']['programs']['courseCoding']
}) {
  return (
    <p className="course-coding__source">
      {labels.sourceLead}{' '}
      <cite lang="ar" dir="rtl">
        {regulationSourceTitle}
      </cite>
      {' · '}
      {labels.printedPage} {page}
    </p>
  )
}

export function BiomedicalCourseCodingPage() {
  const { language, t } = useTranslation()
  const labels = t.programs.courseCoding
  const [codeInput, setCodeInput] = useState('BME128')
  const [prefixSearch, setPrefixSearch] = useState('')
  const [practiceCode, setPracticeCode] = useState('BME128')
  const [practicePrefix, setPracticePrefix] = useState('')
  const [practiceLevel, setPracticeLevel] = useState('')
  const [practiceSpecialization, setPracticeSpecialization] = useState('')
  const [practiceSequence, setPracticeSequence] = useState('')
  const [practiceSubmitted, setPracticeSubmitted] = useState(false)

  const parsedCode = parseCourseCode(codeInput)
  const matchingCourse = parsedCode ? getCourseCodeEntry(codeInput) : undefined
  const prefixMeaning = parsedCode
    ? courseCodePrefixReferences.find(
        (reference) => reference.prefix === parsedCode.prefix,
      )
    : undefined
  const practiceParts = parseCourseCode(practiceCode)
  const practiceCourse = getCourseCodeEntry(practiceCode)

  const filteredPrefixReferences = useMemo(() => {
    const query = prefixSearch.trim().toLocaleLowerCase(language)
    if (!query) return courseCodePrefixReferences

    return courseCodePrefixReferences.flatMap((reference) => {
      const meaning =
        language === 'ar' ? reference.meaningAr : reference.meaningEn
      const prefixMatches = `${reference.prefix} ${meaning ?? ''}`
        .toLocaleLowerCase(language)
        .includes(query)
      const matchingCourses = reference.courses.filter((course) =>
        `${course.code} ${course.titleAr}`
          .toLocaleLowerCase(language)
          .includes(query),
      )

      if (!prefixMatches && matchingCourses.length === 0) return []

      return [
        {
          ...reference,
          courses: prefixMatches ? reference.courses : matchingCourses,
        },
      ]
    })
  }, [language, prefixSearch])

  const practiceIsCorrect =
    practiceParts !== null &&
    practicePrefix === practiceParts.prefix &&
    practiceLevel === practiceParts.levelDigit &&
    practiceSpecialization === practiceParts.specializationDigit &&
    practiceSequence === practiceParts.sequenceDigit

  const resetPracticeAnswer = () => {
    setPracticePrefix('')
    setPracticeLevel('')
    setPracticeSpecialization('')
    setPracticeSequence('')
    setPracticeSubmitted(false)
  }

  return (
    <main className="course-coding" id="main-content">
      <section className="course-coding__hero">
        <Container>
          <nav
            className="course-coding__breadcrumb"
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
          <p className="course-coding__eyebrow">{labels.eyebrow}</p>
          <h1>{labels.title}</h1>
          <p className="course-coding__hero-note">{labels.description}</p>
        </Container>
      </section>

      <Container>
        <nav
          className="course-coding__section-nav"
          aria-label={labels.programNavigationLabel}
        >
          <Link to={routes.biomedicalProgram}>{labels.overview}</Link>
          <Link to={routes.biomedicalStudyPlan}>{labels.studyPlan}</Link>
          <a href="#course-coding-intro" aria-current="location">
            {labels.title}
          </a>
        </nav>

        <section
          id="course-coding-intro"
          className="course-coding__section"
          aria-labelledby="course-coding-intro-title"
        >
          <div className="course-coding__section-heading">
            <p className="course-coding__eyebrow">{labels.eyebrow}</p>
            <h2 id="course-coding-intro-title">{labels.introductionTitle}</h2>
          </div>
          <p className="course-coding__lead">{labels.introduction}</p>
          <div className="course-coding__structure">
            <h3>{labels.structureTitle}</h3>
            <div className="course-coding__structure-flow" dir="ltr">
              <span>{labels.prefixPart}</span>
              <span>{labels.levelDigit}</span>
              <span>{labels.specializationDigit}</span>
              <span>{labels.sequenceDigit}</span>
            </div>
            <p>{labels.structureExplanation}</p>
          </div>
          <p className="course-coding__notice">{labels.prefixCaveat}</p>
          <SourceNote page={25} labels={labels} />
        </section>

        <section
          className="course-coding__section course-coding__section--tinted"
          aria-labelledby="course-coding-interactive-title"
        >
          <div className="course-coding__section-heading">
            <p className="course-coding__eyebrow">{labels.eyebrow}</p>
            <h2 id="course-coding-interactive-title">
              {labels.interactiveTitle}
            </h2>
          </div>
          <div className="course-coding__controls">
            <div>
              <label htmlFor="course-coding-input">{labels.enterCode}</label>
              <input
                id="course-coding-input"
                type="text"
                value={codeInput}
                onChange={(event) => setCodeInput(event.target.value)}
                placeholder={labels.codePlaceholder}
                autoComplete="off"
                spellCheck={false}
                dir="ltr"
              />
            </div>
            <div>
              <label htmlFor="course-coding-course-select">
                {labels.selectOfficialCourse}
              </label>
              <select
                id="course-coding-course-select"
                value={matchingCourse?.code ?? ''}
                onChange={(event) => setCodeInput(event.target.value)}
              >
                <option value="">{labels.selectCoursePlaceholder}</option>
                {courseCodeEntries.map((course) => (
                  <option key={course.code} value={course.code}>
                    {course.code} · {course.titleAr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {parsedCode ? (
            <div className="course-coding__interactive-result" aria-live="polite">
              {matchingCourse ? (
                <div className="course-coding__selected-course">
                  <code dir="ltr">{matchingCourse.code}</code>
                  <span lang="ar" dir="rtl">
                    {matchingCourse.titleAr}
                  </span>
                  {matchingCourse.titleNeedsReview && (
                    <small>{labels.reviewNeeded}</small>
                  )}
                  <SourceNote page={matchingCourse.sourcePage} labels={labels} />
                </div>
              ) : (
                <p className="course-coding__notice" role="status">
                  {labels.codeNotListed}
                </p>
              )}
              <CodeBreakdown
                code={codeInput.trim()}
                parts={parsedCode}
                prefixMeaning={
                  language === 'ar'
                    ? prefixMeaning?.meaningAr
                    : prefixMeaning?.meaningEn
                }
                labels={labels}
              />
            </div>
          ) : (
            <p className="course-coding__notice" role="status">
              {labels.invalidCode}
            </p>
          )}
        </section>

        <section
          className="course-coding__section"
          aria-labelledby="course-coding-examples-title"
        >
          <div className="course-coding__section-heading">
            <p className="course-coding__eyebrow">{labels.eyebrow}</p>
            <h2 id="course-coding-examples-title">{labels.examplesTitle}</h2>
            <p>{labels.examplesDescription}</p>
          </div>
          <div className="course-coding__example-grid">
            {courseCodeExamples.map((example) => {
              const reference = courseCodePrefixReferences.find(
                (item) => item.prefix === example.parts.prefix,
              )
              const meaning =
                language === 'ar' ? reference?.meaningAr : reference?.meaningEn

              return (
                <article
                  className="course-coding__example"
                  key={example.code}
                >
                  <header>
                    <code dir="ltr">{example.code}</code>
                    <span lang="ar" dir="rtl">
                      {example.titleAr}
                    </span>
                    {example.titleNeedsReview && (
                      <small>{labels.reviewNeeded}</small>
                    )}
                  </header>
                  <CodeBreakdown
                    code={example.code}
                    parts={example.parts}
                    prefixMeaning={meaning}
                    labels={labels}
                  />
                  <SourceNote page={example.sourcePage} labels={labels} />
                </article>
              )
            })}
          </div>
        </section>

        <section
          className="course-coding__section course-coding__section--tinted"
          aria-labelledby="course-coding-prefixes-title"
        >
          <div className="course-coding__section-heading">
            <p className="course-coding__eyebrow">{labels.eyebrow}</p>
            <h2 id="course-coding-prefixes-title">{labels.prefixesTitle}</h2>
            <p>{labels.prefixesDescription}</p>
          </div>
          <div className="course-coding__search">
            <label htmlFor="course-prefix-search">{labels.searchPrefixes}</label>
            <input
              id="course-prefix-search"
              type="search"
              value={prefixSearch}
              onChange={(event) => setPrefixSearch(event.target.value)}
              placeholder={labels.prefixSearchPlaceholder}
              autoComplete="off"
            />
          </div>
          <div className="course-coding__table-wrap" tabIndex={0}>
            <table>
              <caption>{labels.prefixesTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{labels.prefixColumn}</th>
                  <th scope="col">{labels.meaningColumn}</th>
                  <th scope="col">{labels.relatedCoursesColumn}</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrefixReferences.map((reference) => (
                  <tr key={reference.prefix}>
                    <th scope="row">
                      <code dir="ltr">{reference.prefix}</code>
                    </th>
                    <td>
                      {language === 'ar'
                        ? reference.meaningAr ?? labels.unspecifiedMeaning
                        : reference.meaningEn ?? labels.unspecifiedMeaning}
                    </td>
                    <td>
                      <ul className="course-coding__related-courses">
                        {reference.courses.map((course) => (
                          <li key={`${course.code}-${course.sourcePage}`}>
                            <code dir="ltr">{course.code}</code>
                            <span lang="ar" dir="rtl">
                              {course.titleAr}
                            </span>
                            {course.titleNeedsReview && (
                              <small>{labels.reviewNeeded}</small>
                            )}
                            <small>
                              {labels.printedPage} {course.sourcePage}
                            </small>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
                {filteredPrefixReferences.length === 0 && (
                  <tr>
                    <td colSpan={3}>{labels.noPrefixResults}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="course-coding__translation-note">
            {labels.translationNotice}
          </p>
          <SourceNote page={25} labels={labels} />
        </section>

        <section
          className="course-coding__section"
          aria-labelledby="course-coding-practice-title"
        >
          <div className="course-coding__section-heading">
            <p className="course-coding__eyebrow">{labels.eyebrow}</p>
            <h2 id="course-coding-practice-title">{labels.practiceTitle}</h2>
            <p>{labels.practiceInstructions}</p>
          </div>
          <div className="course-coding__practice">
            <label htmlFor="course-coding-practice-course">
              {labels.practiceCourse}
            </label>
            <select
              id="course-coding-practice-course"
              value={practiceCode}
              onChange={(event) => {
                setPracticeCode(event.target.value)
                resetPracticeAnswer()
              }}
            >
              {courseCodeEntries.map((course) => (
                <option key={course.code} value={course.code}>
                  {course.code} · {course.titleAr}
                </option>
              ))}
            </select>
            {practiceCourse && (
              <p className="course-coding__practice-course" lang="ar" dir="rtl">
                {practiceCourse.titleAr}
              </p>
            )}
            <label>
              {labels.practicePrefix}
              <select
                value={practicePrefix}
                onChange={(event) => {
                  setPracticePrefix(event.target.value)
                  setPracticeSubmitted(false)
                }}
              >
                <option value="">{labels.choosePrefix}</option>
                {courseCodePrefixReferences.map((reference) => (
                  <option key={reference.prefix} value={reference.prefix}>
                    {reference.prefix}
                  </option>
                ))}
              </select>
            </label>
            <div className="course-coding__practice-fields">
              <label>
                {labels.levelDigit}
                <select
                  value={practiceLevel}
                  onChange={(event) => {
                    setPracticeLevel(event.target.value)
                    setPracticeSubmitted(false)
                  }}
                >
                  <option value="">{labels.chooseDigit}</option>
                  {courseCodeDigitOptions.level.map((digit) => (
                    <option key={digit} value={digit}>
                      {digit}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {labels.specializationDigit}
                <select
                  value={practiceSpecialization}
                  onChange={(event) => {
                    setPracticeSpecialization(event.target.value)
                    setPracticeSubmitted(false)
                  }}
                >
                  <option value="">{labels.chooseDigit}</option>
                  {courseCodeDigitOptions.specialization.map(
                    (digit) => (
                      <option key={digit} value={digit}>
                        {digit}
                      </option>
                    ),
                  )}
                </select>
              </label>
              <label>
                {labels.sequenceDigit}
                <select
                  value={practiceSequence}
                  onChange={(event) => {
                    setPracticeSequence(event.target.value)
                    setPracticeSubmitted(false)
                  }}
                >
                  <option value="">{labels.chooseDigit}</option>
                  {courseCodeDigitOptions.sequence.map(
                    (digit) => (
                      <option key={digit} value={digit}>
                        {digit}
                      </option>
                    ),
                  )}
                </select>
              </label>
            </div>
            <button
              type="button"
              className="course-coding__submit"
              onClick={() => setPracticeSubmitted(true)}
              disabled={
                !practicePrefix ||
                !practiceLevel ||
                !practiceSpecialization ||
                !practiceSequence ||
                !practiceParts
              }
            >
              {labels.submitPractice}
            </button>
            {practiceSubmitted && practiceParts && (
              <div
                className={`course-coding__feedback ${
                  practiceIsCorrect
                    ? 'course-coding__feedback--correct'
                    : 'course-coding__feedback--incorrect'
                }`}
                role="status"
              >
                <p>
                  {practiceIsCorrect
                    ? labels.practiceCorrect
                    : labels.practiceIncorrect}
                </p>
                <p>{labels.correctAnswer}</p>
                <CodeBreakdown
                  code={practiceCode}
                  parts={practiceParts}
                  prefixMeaning={
                    language === 'ar'
                      ? courseCodePrefixReferences.find(
                          (reference) =>
                            reference.prefix === practiceParts.prefix,
                        )?.meaningAr
                      : courseCodePrefixReferences.find(
                          (reference) =>
                            reference.prefix === practiceParts.prefix,
                        )?.meaningEn
                  }
                  labels={labels}
                />
              </div>
            )}
            {practiceCourse && (
              <SourceNote page={practiceCourse.sourcePage} labels={labels} />
            )}
          </div>
        </section>
      </Container>
    </main>
  )
}
