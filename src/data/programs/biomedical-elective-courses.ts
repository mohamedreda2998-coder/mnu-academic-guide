import {
  electiveCourses,
  type ElectiveCourse,
} from './biomedical-study-plan'

export type BiomedicalElectiveCourse = Pick<
  ElectiveCourse,
  'code' | 'credits' | 'sourcePage'
> & {
  titleAr: string
}

export const electiveSelectionRequirements = {
  courseCount: 4,
  creditHours: 12,
  sourcePage: 27,
} as const

const verifiedTitleOverrides: Partial<Record<ElectiveCourse['code'], string>> = {
  CSE362: 'نظم اتخاذ القرار الطبية',
  CSE363: 'أنظمة المعلومات المتعلقة بالرعاية الصحية (HCIS)',
  ECE422: 'مقدمة إلى النانوتكنولوجي',
}

export const biomedicalElectiveCourseCatalog: readonly BiomedicalElectiveCourse[] =
  electiveCourses.map((course) => ({
    code: course.code,
    titleAr: verifiedTitleOverrides[course.code] ?? course.titleAr,
    credits: course.credits,
    sourcePage: course.sourcePage,
  }))

const electiveCourseCodes = new Set(
  biomedicalElectiveCourseCatalog.map((course) => course.code),
)

if (electiveCourseCodes.size !== biomedicalElectiveCourseCatalog.length) {
  throw new Error('The elective course catalog contains duplicate course codes.')
}

if (
  biomedicalElectiveCourseCatalog.length < electiveSelectionRequirements.courseCount ||
  biomedicalElectiveCourseCatalog.some((course) => course.credits <= 0)
) {
  throw new Error('The elective course catalog does not satisfy its source data requirements.')
}
