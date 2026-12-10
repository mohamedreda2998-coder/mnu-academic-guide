import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { routes, type PlaceholderPageKey } from './app/routes'
import { HomeFooter } from './components/home/HomeFooter'
import { HomeHeader } from './components/home/HomeHeader'
import { HomePage } from './components/home/HomePage'
import { PlaceholderPage } from './components/PlaceholderPage/PlaceholderPage'
import { BiomedicalCourseCodingPage } from './components/programs/BiomedicalCourseCodingPage'
import { BiomedicalElectiveCoursesPage } from './components/programs/BiomedicalElectiveCoursesPage'
import { BiomedicalOverviewPage } from './components/programs/BiomedicalOverviewPage'
import { BiomedicalProgramRequirementsPage } from './components/programs/BiomedicalProgramRequirementsPage'
import { BiomedicalStudyPlanPage } from './components/programs/BiomedicalStudyPlanPage'
import { ProgramExplorerPage } from './components/programs/ProgramExplorerPage'
import { useTranslation } from './localization/useTranslation'
import './App.css'

const placeholderPageByPath: Record<string, PlaceholderPageKey> = {
  [routes.academicTools]: 'academicTools',
  [routes.regulations]: 'regulations',
  [routes.resources]: 'resources',
}

function App() {
  const { t } = useTranslation()
  const location = useLocation()

  useEffect(() => {
    const isHome = location.pathname === routes.home
    const pageKey = placeholderPageByPath[location.pathname]
    const page = pageKey ? t.pages[pageKey] : undefined
    const pageTitle =
      location.pathname === routes.programs
        ? t.programs.explorer.title
        : location.pathname === routes.biomedicalProgram
          ? t.programs.overview.pageTitle
          : location.pathname === routes.biomedicalStudyPlan
            ? t.programs.studyPlan.title
            : location.pathname === routes.biomedicalCourseCoding
              ? t.programs.courseCoding.title
              : location.pathname === routes.biomedicalRequirements
                ? t.programs.requirements.title
                : location.pathname === routes.biomedicalElectiveCourses
                  ? t.programs.electiveCourses.title
          : page?.title ?? t.common.academicGuide
    const pageDescription =
      location.pathname === routes.programs
        ? t.programs.explorer.description
        : location.pathname === routes.biomedicalProgram
          ? t.programs.overview.pageDescription
          : location.pathname === routes.biomedicalStudyPlan
            ? t.programs.studyPlan.description
            : location.pathname === routes.biomedicalCourseCoding
              ? t.programs.courseCoding.description
              : location.pathname === routes.biomedicalRequirements
                ? t.programs.requirements.description
                : location.pathname === routes.biomedicalElectiveCourses
                  ? t.programs.electiveCourses.description
          : page?.description ?? t.common.placeholderNotice

    document.title = isHome
      ? t.footer.officialName
      : `${pageTitle} | ${t.header.university}`

    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        isHome
          ? t.home.hero.description
          : pageDescription,
      )
  }, [location.pathname, t])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        {t.common.skipToContent}
      </a>
      <HomeHeader />
      <Routes>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.programs} element={<ProgramExplorerPage />} />
        <Route
          path={routes.biomedicalProgram}
          element={<BiomedicalOverviewPage />}
        />
        <Route
          path={routes.biomedicalStudyPlan}
          element={<BiomedicalStudyPlanPage />}
        />
        <Route
          path={routes.biomedicalCourseCoding}
          element={<BiomedicalCourseCodingPage />}
        />
        <Route
          path={routes.biomedicalRequirements}
          element={<BiomedicalProgramRequirementsPage />}
        />
        <Route
          path={routes.biomedicalElectiveCourses}
          element={<BiomedicalElectiveCoursesPage />}
        />
        <Route
          path={routes.academicTools}
          element={<PlaceholderPage page="academicTools" />}
        />
        <Route
          path={routes.regulations}
          element={<PlaceholderPage page="regulations" />}
        />
        <Route
          path={routes.resources}
          element={<PlaceholderPage page="resources" />}
        />
        <Route path="*" element={<Navigate to={routes.home} replace />} />
      </Routes>
      <HomeFooter />
    </div>
  )
}

export default App
