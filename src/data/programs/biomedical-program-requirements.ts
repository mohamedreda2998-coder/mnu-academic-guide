import {
  overallCredits,
  studyPlanSemesters,
  trainingAndProjects,
  type Course,
} from './biomedical-study-plan'

export type RequirementSourcePage = 25 | 26

export type RequirementCourse = {
  code: string
  titleAr?: string
  titleNeedsReview: boolean
  creditHours: number
  sourcePage: RequirementSourcePage
}

export type DisciplineRequirementItem = {
  id: 'compulsory' | 'elective' | 'projectsAndTraining'
  creditHours: number
  courseCount?: number
}

export type ProgramRequirementCategory = {
  id: 'university' | 'faculty' | 'discipline'
  creditHours: number
  courseCount?: number
  sourcePage?: RequirementSourcePage
  courses?: RequirementCourse[]
  breakdown?: DisciplineRequirementItem[]
}

const universityCourseCodes = [
  'UNR061',
  'UNR062',
  'UNR171',
  'UNR241',
  'UNR281',
  'UNR461',
  'UNR471',
] as const

const facultyCourseCodes = [
  'BAS011',
  'BAS021',
  'BAS012',
  'BAS022',
  'BAS031',
  'BAS032',
  'BAS041',
  'PDE051',
  'PDE052',
  'ENG111',
  'BAS113',
  'BAS114',
  'BAS115',
  'ELE151',
  'BAS215',
  'ENG412',
] as const

const semesterCourses = studyPlanSemesters.flatMap((semester) => semester.courses)

function sumCredits(courses: Course[]) {
  return courses.reduce((total, course) => total + course.workload.credits, 0)
}

function sumRequirementCredits(courses: RequirementCourse[]) {
  return courses.reduce((total, course) => total + course.creditHours, 0)
}

function findRequirementCourses(
  codes: readonly string[],
  sourcePage: RequirementSourcePage,
): RequirementCourse[] {
  return codes.map((code) => {
    const course = semesterCourses.find((item) => item.code === code)

    if (!course) {
      throw new Error(`Requirement course ${code} is missing from the study plan.`)
    }

    if (course.courseType !== 'compulsory') {
      throw new Error(`Requirement course ${code} is not marked compulsory.`)
    }

    return {
      code: course.code,
      titleAr: course.titleAr.needsReview ? undefined : course.titleAr.value,
      titleNeedsReview: course.titleAr.needsReview,
      creditHours: course.workload.credits,
      sourcePage,
    }
  })
}

function assertRequirementTotal(
  name: string,
  actualCredits: number,
  expectedCredits: number,
  actualCourses: number,
  expectedCourses: number,
) {
  if (
    actualCredits !== expectedCredits ||
    actualCourses !== expectedCourses
  ) {
    throw new Error(
      `${name} requirements do not match the regulation totals (${actualCourses} courses, ${actualCredits} credits).`,
    )
  }
}

const universityCourses = findRequirementCourses(universityCourseCodes, 25)
const facultyCourses = findRequirementCourses(facultyCourseCodes, 26)

const universityCredits = sumRequirementCredits(universityCourses)
const facultyCredits = sumRequirementCredits(facultyCourses)

const universityCodes = new Set<string>(universityCourseCodes)
const facultyCodes = new Set<string>(facultyCourseCodes)
const disciplineCourses = semesterCourses.filter(
  (course) =>
    course.courseType === 'compulsory' &&
    !universityCodes.has(course.code) &&
    !facultyCodes.has(course.code),
)

const electiveCourses = semesterCourses.filter(
  (course) => course.courseType === 'elective',
)

const electiveCredits = sumCredits(electiveCourses)
const projectsAndTrainingCredits = trainingAndProjects.reduce(
  (total, course) =>
    total +
    (typeof course.creditHours === 'number' ? course.creditHours : 0),
  0,
)

assertRequirementTotal(
  'University',
  universityCredits,
  13,
  universityCourses.length,
  7,
)
assertRequirementTotal(
  'Faculty',
  facultyCredits,
  45,
  facultyCourses.length,
  16,
)
assertRequirementTotal(
  'Discipline compulsory',
  sumCredits(disciplineCourses),
  79,
  disciplineCourses.length,
  27,
)
assertRequirementTotal(
  'Discipline elective',
  electiveCredits,
  12,
  electiveCourses.length,
  4,
)

const disciplineBreakdown: DisciplineRequirementItem[] = [
  {
    id: 'compulsory',
    creditHours: sumCredits(disciplineCourses),
    courseCount: disciplineCourses.length,
  },
  {
    id: 'elective',
    creditHours: electiveCredits,
    courseCount: electiveCourses.length,
  },
  {
    id: 'projectsAndTraining',
    creditHours: projectsAndTrainingCredits,
  },
]

const disciplineCredits = disciplineBreakdown.reduce(
  (total, item) => total + item.creditHours,
  0,
)

if (disciplineCredits !== 102 || universityCredits + facultyCredits + disciplineCredits !== overallCredits) {
  throw new Error('Program requirements do not add up to the regulation total.')
}

export const biomedicalProgramRequirements: {
  totalCreditHours: number
  categories: ProgramRequirementCategory[]
} = {
  totalCreditHours: overallCredits,
  categories: [
    {
      id: 'university',
      creditHours: universityCredits,
      courseCount: universityCourses.length,
      sourcePage: 25,
      courses: universityCourses,
    },
    {
      id: 'faculty',
      creditHours: facultyCredits,
      courseCount: facultyCourses.length,
      sourcePage: 26,
      courses: facultyCourses,
    },
    {
      id: 'discipline',
      creditHours: disciplineCredits,
      breakdown: disciplineBreakdown,
    },
  ],
}
