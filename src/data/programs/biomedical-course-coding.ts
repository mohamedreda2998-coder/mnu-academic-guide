import {
  electiveCourses,
  studyPlanSemesters,
  trainingAndProjects,
} from './biomedical-study-plan'

export type CourseCodeParts = {
  prefix: string
  digits: string
  levelDigit: string
  specializationDigit: string
  sequenceDigit: string
}

export type CourseCodeEntry = {
  code: string
  titleAr: string
  titleNeedsReview: boolean
  sourcePage: number
}

export type CourseCodePrefixReference = {
  prefix: string
  meaningAr?: string
  meaningEn?: string
  courses: CourseCodeEntry[]
}

export const courseCodeDigitOptions = {
  level: ['0', '1', '2', '3', '4'],
  specialization: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
  sequence: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
} as const

const prefixMeanings: Record<
  string,
  { meaningAr: string; meaningEn: string } | undefined
> = {
  UNR: {
    meaningAr: 'متطلبات الجامعة',
    meaningEn: 'University requirements',
  },
  ENG: {
    meaningAr: 'متطلبات هندسية',
    meaningEn: 'Engineering requirements',
  },
  ELE: {
    meaningAr: 'الهندسة الكهربائية',
    meaningEn: 'Electrical Engineering',
  },
  BAS: {
    meaningAr: 'الرياضيات والعلوم الهندسية',
    meaningEn: 'Mathematics and Engineering Sciences',
  },
  PDE: {
    meaningAr: 'هندسة الإنتاج والتصميم الميكانيكي',
    meaningEn: 'Production and Mechanical Design Engineering',
  },
  ECE: {
    meaningAr: 'هندسة الإلكترونيات والاتصالات',
    meaningEn: 'Electronics and Communications Engineering',
  },
  CSE: {
    meaningAr: 'علوم الحاسبات والتحكم',
    meaningEn: 'Computer and Control Sciences',
  },
  BME: {
    meaningAr: 'الهندسة الطبية والحيوية',
    meaningEn: 'Biomedical and Biological Engineering',
  },
}

function normalizeCourseCode(code: string) {
  return code.replace(/\s+/g, '').toLocaleUpperCase('en')
}

function parseNormalizedCourseCode(code: string): CourseCodeParts | null {
  const match = /^([A-Z]{3})(\d{3})$/.exec(code)
  if (!match) return null

  const [, prefix, digits] = match
  const levelDigit = digits[0]
  const specializationDigit = digits[1]
  const sequenceDigit = digits[2]

  if (
    Number(levelDigit) > 4 ||
    specializationDigit === '0' ||
    sequenceDigit === '0'
  ) {
    return null
  }

  return {
    prefix,
    digits,
    levelDigit,
    specializationDigit,
    sequenceDigit,
  }
}

const sourceCourseEntries: CourseCodeEntry[] = [
  ...studyPlanSemesters.flatMap((semester) =>
    semester.courses.map((course) => ({
      code: course.code,
      titleAr: course.titleAr.value,
      titleNeedsReview: course.titleAr.needsReview,
      sourcePage: semester.sourcePage,
    })),
  ),
  ...electiveCourses.map((course) => ({
    code: course.code,
    titleAr: course.titleAr,
    titleNeedsReview: false,
    sourcePage: course.sourcePage,
  })),
  ...trainingAndProjects.map((course) => ({
    code: course.code,
    titleAr: course.titleAr.value,
    titleNeedsReview: course.titleAr.needsReview,
    sourcePage: course.sourcePage,
  })),
]

const uniqueCourseEntries = new Map<string, CourseCodeEntry>()

for (const course of sourceCourseEntries) {
  const parsedCode = parseNormalizedCourseCode(normalizeCourseCode(course.code))
  if (parsedCode && !uniqueCourseEntries.has(normalizeCourseCode(course.code))) {
    uniqueCourseEntries.set(normalizeCourseCode(course.code), course)
  }
}

export const courseCodeEntries = [...uniqueCourseEntries.values()].sort(
  (first, second) =>
    normalizeCourseCode(first.code).localeCompare(normalizeCourseCode(second.code)),
)

export function parseCourseCode(code: string): CourseCodeParts | null {
  return parseNormalizedCourseCode(normalizeCourseCode(code.trim()))
}

export function getCourseCodeEntry(code: string) {
  const normalizedCode = normalizeCourseCode(code)
  return courseCodeEntries.find(
    (entry) => normalizeCourseCode(entry.code) === normalizedCode,
  )
}

const prefixSet = new Set(
  courseCodeEntries.flatMap((course) => {
    const parsedCode = parseCourseCode(course.code)
    return parsedCode ? [parsedCode.prefix] : []
  }),
)

export const courseCodePrefixReferences: CourseCodePrefixReference[] = [
  ...prefixSet,
]
  .sort()
  .map((prefix) => ({
    prefix,
    ...(prefixMeanings[prefix] ?? {}),
    courses: courseCodeEntries.filter(
      (course) => parseCourseCode(course.code)?.prefix === prefix,
    ),
  }))

const exampleCodes = ['BAS011', 'UNR061', 'ENG111', 'BME128']

export const courseCodeExamples = exampleCodes.map((code) => {
  const course = getCourseCodeEntry(code)
  const parts = parseCourseCode(code)

  if (!course || !parts) {
    throw new Error(`Course-code example ${code} is missing from the study plan.`)
  }

  return { ...course, parts }
})
