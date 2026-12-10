export const routes = {
  home: '/',
  programs: '/programs',
  biomedicalProgram: '/programs/biomedical-biological-engineering',
  biomedicalStudyPlan:
    '/programs/biomedical-biological-engineering/study-plan',
  biomedicalCourseCoding:
    '/programs/biomedical-biological-engineering/course-coding',
  biomedicalRequirements:
    '/programs/biomedical-biological-engineering/requirements',
  biomedicalElectiveCourses:
    '/programs/biomedical-biological-engineering/elective-courses',
  academicTools: '/academic-tools',
  regulations: '/regulations',
  resources: '/resources',
} as const

export type PlaceholderPageKey =
  | 'academicTools'
  | 'regulations'
  | 'resources'
