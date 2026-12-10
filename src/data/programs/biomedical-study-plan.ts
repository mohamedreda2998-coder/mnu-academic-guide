export type RegulationPage = 27 | 28 | 29 | 30 | 31 | 32 | 33

export type StudyLevel = '000' | '100' | '200' | '300' | '400'

export type CourseType =
  | 'compulsory'
  | 'elective'
  | 'practical-training'
  | 'graduation-project'
  | 'clinical-engineering'

export type ReviewStatus = {
  needsReview: boolean
}

export type ReviewedField<T> = {
  value: T
} & ReviewStatus

export type Prerequisite = {
  sourceText: string
  courseCodes: string[]
}

export type CourseWorkload = {
  credits: number
  lectures: number
  tutorials: number
  lab: number
  swl: number
  freeWork: number
}

export type CourseGrades = {
  total: number
  finalExam: number
  coursework: number
  lab: number
  semesterWork: number
  midterm: number
}

export type Course = {
  code: string
  titleAr: ReviewedField<string>
  prerequisites?: ReviewedField<Prerequisite[]>
  courseType: CourseType
  workload: CourseWorkload
  grades?: CourseGrades
  sourcePage: RegulationPage
  graduationRequirement?: boolean
}

export type StudyPlanCourse = Course

export type TrainingProjectCourse = {
  code: string
  titleAr: ReviewedField<string>
  courseType: CourseType
  creditHours: number | '--'
  sourcePage: 28
  graduationRequirement: boolean
}

export type ElectiveCourse = {
  code: string
  titleAr: string
  courseType: 'elective'
  credits: 3
  sourcePage: 27
}

export type Semester = {
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  level: StudyLevel
  sourcePage: RegulationPage
  courses: StudyPlanCourse[]
  totalCredits: number
  totalContactHours: number
  totalSwl: number
  electiveSlot?: 1 | 2 | 3 | 4
}

export type StudyPlanSemester = Semester

export const regulationSourceTitle =
  'اللائحة الموحدة لبرامج البكالوريوس بنظام الساعات المعتمدة'

const course = (
  code: string,
  titleAr: string,
  prerequisites: string[] | undefined,
  workload: CourseWorkload,
  sourcePage: RegulationPage,
  grades?: CourseGrades,
  graduationRequirement = false,
  titleNeedsReview = false,
  courseType: CourseType = 'compulsory',
  prerequisitesNeedReview = true,
): Course => ({
  code,
  titleAr: { value: titleAr, needsReview: titleNeedsReview },
  ...(prerequisites?.length
    ? {
        prerequisites: {
          value: prerequisites.map((sourceText) => ({
            sourceText,
            courseCodes: sourceText.match(/[A-Z]{2,3}\s?\d{3}/g) ?? [],
          })),
          needsReview: prerequisitesNeedReview,
        },
      }
    : {}),
  courseType,
  workload,
  sourcePage,
  ...(grades ? { grades } : {}),
  ...(graduationRequirement ? { graduationRequirement } : {}),
})

export const electiveCourses: ElectiveCourse[] = [
  { code: 'CSE362', titleAr: 'اتخاذ القرار الطبي', courseType: 'elective', credits: 3, sourcePage: 27 },
  {
    code: 'CSE363',
    titleAr: 'نظم المعلومات المتعلقة بالرعاية الصحية (HCIS)',
    courseType: 'elective',
    credits: 3,
    sourcePage: 27,
  },
  {
    code: 'CSE364',
    titleAr: 'إنترنت الأشياء الطبية (IoMT)',
    courseType: 'elective',
    credits: 3,
    sourcePage: 27,
  },
  { code: 'BME365', titleAr: 'صحة عامة', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'ECE366', titleAr: 'الإلكترونيات الضوئية', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'ECE367', titleAr: 'التعرف على الأنماط', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'ECE421', titleAr: 'مقدمة للتعلم العميق', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'ECE422', titleAr: 'مقدمة إلى النانوتكنولوجيا', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'BME431', titleAr: 'إجراءات طبية وصيدلانية', courseType: 'elective', credits: 3, sourcePage: 27 },
  {
    code: 'BME432',
    titleAr: 'سريان الموائع في الأنظمة الحيوية',
    courseType: 'elective',
    credits: 3,
    sourcePage: 27,
  },
  { code: 'BME 433', titleAr: 'الباثولوجيا الإكلينيكية', courseType: 'elective', credits: 3, sourcePage: 27 },
  { code: 'BME 434', titleAr: 'الصيدلة الصناعية', courseType: 'elective', credits: 3, sourcePage: 27 },
]

export const trainingAndProjects: TrainingProjectCourse[] = [
  { code: 'BME191', titleAr: { value: 'تدريب عملي على الهندسة الطبية والحيوية', needsReview: false }, courseType: 'practical-training', creditHours: '--', sourcePage: 28, graduationRequirement: true },
  { code: 'BME291', titleAr: { value: 'تدريب (1) على الهندسة الطبية والحيوية', needsReview: false }, courseType: 'practical-training', creditHours: '--', sourcePage: 28, graduationRequirement: true },
  { code: 'BME391', titleAr: { value: 'تدريب (2) على الهندسة الطبية والحيوية', needsReview: false }, courseType: 'practical-training', creditHours: '--', sourcePage: 28, graduationRequirement: true },
  { code: 'BME392', titleAr: { value: 'هندسة إكلينيكية', needsReview: false }, courseType: 'clinical-engineering', creditHours: 2, sourcePage: 28, graduationRequirement: false },
  { code: 'BME393', titleAr: { value: 'مشروع (1) في الهندسة الطبية والحيوية', needsReview: true }, courseType: 'graduation-project', creditHours: 3, sourcePage: 28, graduationRequirement: false },
  { code: 'BME494', titleAr: { value: 'مشروع (2) في الهندسة الطبية والحيوية', needsReview: true }, courseType: 'graduation-project', creditHours: 3, sourcePage: 28, graduationRequirement: false },
  { code: 'BME495', titleAr: { value: 'مشروع (3) في الهندسة الطبية والحيوية', needsReview: true }, courseType: 'graduation-project', creditHours: 3, sourcePage: 28, graduationRequirement: false },
]

export const studyPlanSemesters: StudyPlanSemester[] = [
  {
    number: 1, level: '000', sourcePage: 29,
    totalCredits: 17, totalContactHours: 24, totalSwl: 49,
    courses: [
      course('BAS011', 'رياضيات (1)', undefined, { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BAS021', 'ميكانيكا (1)', undefined, { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BAS031', 'فيزياء (1)', undefined, { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('BAS041', 'كيمياء هندسية', undefined, { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('PDE052', 'رسم هندسي', undefined, { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 10, freeWork: 6 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, true),
      course('UNR061', 'لغة إنجليزية (1)', undefined, { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 5, freeWork: 2 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
    ],
  },
  {
    number: 2, level: '000', sourcePage: 29,
    totalCredits: 17, totalContactHours: 25, totalSwl: 47,
    courses: [
      course('BAS012', 'رياضيات (2)', ['BAS011'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BAS022', 'ميكانيكا (2)', ['BAS021'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BAS032', 'فيزياء (2)', undefined, { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('CSE042', 'مقدمة لنظم الحاسب', undefined, { credits: 3, lectures: 2, tutorials: 0, lab: 3, swl: 9, freeWork: 4.5 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('PDE051', 'هندسة الإنتاج', undefined, { credits: 3, lectures: 2, tutorials: 0, lab: 3, swl: 8, freeWork: 3 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('UNR062', 'لغة إنجليزية (2)', ['UNR061'], { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 5, freeWork: 2 }, 29, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
    ],
  },
  {
    number: 3, level: '100', sourcePage: 30,
    totalCredits: 16, totalContactHours: 22.5, totalSwl: 45,
    courses: [
      course('BAS113', 'رياضيات (3) / نظرية احتمالات', ['BAS012'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, true),
      course('BAS115', 'احتمالات وإحصاء', ['BAS012'], { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 6, freeWork: 3 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, true),
      course('CSE143', 'تصميم رقمي', ['CSE042 and BAS021'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, false, 'compulsory', true),
      course('PDE161', 'مقاومة مواد', ['BAS031'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'compulsory', true),
      course('ELE163', 'دوائر كهربية', ['BAS031 and BAS032'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'compulsory', true),
      course('ENG111', 'كتابة تقارير فنية', ['UNR061'], { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 6, freeWork: 3 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
    ],
  },
  {
    number: 4, level: '100', sourcePage: 30,
    totalCredits: 16, totalContactHours: 22, totalSwl: 47,
    courses: [
      course('BAS114', 'رياضيات (4)', ['BAS113'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('ECE173', 'إلكترونيات (1)', ['ELE163'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME128', 'كيمياء عضوية', undefined, { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('CSE144', 'خوارزميات وهياكل بيانات', ['CSE042'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('ELE151', 'قوى وآلات كهربية', ['ELE163'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('UNR171', 'تاريخ الهندسة والتكنولوجيا', undefined, { credits: 1, lectures: 1, tutorials: 0, lab: 0, swl: 2, freeWork: 1 }, 30, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME191', 'تدريب عملي على الهندسة الطبية والحيوية', undefined, { credits: 0, lectures: 0, tutorials: 0, lab: 0, swl: 3, freeWork: 3 }, 30, { total: 0, finalExam: 0, coursework: 0, lab: 0, semesterWork: 0, midterm: 0 }, true, false, 'practical-training'),
    ],
  },
  {
    number: 5, level: '200', sourcePage: 31,
    totalCredits: 17, totalContactHours: 24, totalSwl: 47,
    courses: [
      course('BAS215', 'رياضيات (5)', ['BAS113 and ELE163'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'compulsory', true),
      course('ECE284', 'مجالات كهرومغناطيسية', ['BAS113'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'compulsory', true),
      course('UNR241', 'مهارات الاتصال والعرض', undefined, { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 5, freeWork: 2 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME228', 'كيمياء حيوية', ['BME128'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('BME238', 'مقدمة لعلم التشريح', undefined, { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('CSE221', 'تحكم آلي', ['BAS113'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
    ],
  },
  {
    number: 6, level: '200', sourcePage: 31,
    totalCredits: 16, totalContactHours: 23.5, totalSwl: 48,
    courses: [
      course('BME239', 'مقدمة لعلم وظائف الأعضاء', ['BME238'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('ECE262', 'قياسات وأجهزة قياس', ['ELE163'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('CSE222', 'مستشعرات ومؤثرات', ['CSE221'], { credits: 2, lectures: 1, tutorials: 0, lab: 3, swl: 6, freeWork: 2 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('UNR281', 'القانون وحقوق الإنسان', undefined, { credits: 2, lectures: 2, tutorials: 0, lab: 0, swl: 4, freeWork: 2 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('ECE273', 'إلكترونيات (2)', ['ECE173'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('ECE295', 'تحليل إشارات', ['BAS113'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 31, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME291', 'تدريب (1) على الهندسة الطبية والحيوية', undefined, { credits: 0, lectures: 0, tutorials: 0, lab: 0, swl: 3, freeWork: 3 }, 31, { total: 0, finalExam: 0, coursework: 0, lab: 0, semesterWork: 0, midterm: 0 }, true, false, 'practical-training'),
    ],
  },
  {
    number: 7, level: '300', sourcePage: 32,
    totalCredits: 15, totalContactHours: 21.5, totalSwl: 44, electiveSlot: 1,
    courses: [
      course('Elective', 'مقرر اختياري (1)', ['حسب توصيف المقرر'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 9, freeWork: 5 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'elective'),
      course('BME339', 'ميكروبيولوجي', ['BME228 and BME239'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('BME345', 'أجهزة قياس طبية وحيوية', ['ECE262'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('ECE395', 'معالجة إشارات رقمية', ['ECE295'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 8, freeWork: 4 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME358', 'خواص المواد الحيوية', ['PDE161'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
    ],
  },
  {
    number: 8, level: '300', sourcePage: 32,
    totalCredits: 16, totalContactHours: 25, totalSwl: 49, electiveSlot: 2,
    courses: [
      course('BME392', 'هندسة إكلينيكية', ['BME239 and BME345'], { credits: 2, lectures: 1, tutorials: 0, lab: 1, swl: 6, freeWork: 2 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, false, 'clinical-engineering'),
      course('ECE396', 'معالجة صور رقمية', ['ECE395'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('CSE323', 'الأنظمة المتضمنة', ['CSE221'], { credits: 2, lectures: 1, tutorials: 1, lab: 1, swl: 5.5, freeWork: 2 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('Elective', 'مقرر اختياري (2)', ['حسب توصيف المقرر'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 9, freeWork: 5 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'elective'),
      course('BME346', 'معلوماتية حيوية', ['ECE395'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 7, freeWork: 4 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME393', 'مشروع في الهندسة الطبية (1)', ['level 300 completion requirement'], { credits: 3, lectures: 1, tutorials: 1, lab: 1.5, swl: 8.5, freeWork: 4 }, 32, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 50, midterm: 0 }, false, true, 'graduation-project'),
      course('BME391', 'تدريب (2) على الهندسة الطبية والحيوية', undefined, { credits: 0, lectures: 0, tutorials: 0, lab: 0, swl: 3, freeWork: 3 }, 32, { total: 0, finalExam: 0, coursework: 0, lab: 0, semesterWork: 0, midterm: 0 }, true, false, 'practical-training'),
    ],
  },
  {
    number: 9, level: '400', sourcePage: 33,
    totalCredits: 16, totalContactHours: 24.5, totalSwl: 50, electiveSlot: 3,
    courses: [
      course('Elective', 'مقرر اختياري (3)', ['حسب توصيف المقرر'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 9, freeWork: 5 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'elective'),
      course('BME445', 'تصوير طبي', ['ECE396'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }),
      course('BME447', 'أجهزة طبية (1)', ['BME345'], { credits: 3, lectures: 2, tutorials: 0, lab: 3, swl: 8, freeWork: 3 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('ENG412', 'إدارة مشروعات', undefined, { credits: 2, lectures: 1, tutorials: 2, lab: 0, swl: 6, freeWork: 3 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('UNR471', 'التسويق', undefined, { credits: 2, lectures: 2, tutorials: 0, lab: 0, swl: 4, freeWork: 2 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }),
      course('BME494', 'مشروع في الهندسة الطبية (2)', ['level 400 completion requirement'], { credits: 3, lectures: 1, tutorials: 2, lab: 1, swl: 14, freeWork: 8 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 50, midterm: 0 }, false, true, 'graduation-project'),
    ],
  },
  {
    number: 10, level: '400', sourcePage: 33,
    totalCredits: 14, totalContactHours: 21.5, totalSwl: 44, electiveSlot: 4,
    courses: [
      course('BME448', 'أجهزة طبية (2)', ['BME345'], { credits: 3, lectures: 2, tutorials: 0, lab: 3, swl: 8, freeWork: 3 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('UNR461', 'آداب وأخلاقيات المهنة', undefined, { credits: 2, lectures: 2, tutorials: 0, lab: 0, swl: 4, freeWork: 2 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, true),
      course('CSE444', 'نظم قواعد البيانات', ['CSE042'], { credits: 3, lectures: 2, tutorials: 1, lab: 1.5, swl: 9, freeWork: 4.5 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 10, semesterWork: 20, midterm: 20 }, false, true),
      course('Elective', 'مقرر اختياري (4)', ['حسب توصيف المقرر'], { credits: 3, lectures: 2, tutorials: 2, lab: 0, swl: 9, freeWork: 5 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 30, midterm: 20 }, false, false, 'elective'),
      course('BME495', 'مشروع في الهندسة الطبية (3)', ['level 400 completion requirement'], { credits: 3, lectures: 1, tutorials: 2, lab: 1, swl: 14, freeWork: 8 }, 33, { total: 100, finalExam: 50, coursework: 50, lab: 0, semesterWork: 50, midterm: 0 }, false, true, 'graduation-project'),
    ],
  },
]

export const levelTotals = [
  { level: '000', credits: 34 },
  { level: '100', credits: 32 },
  { level: '200', credits: 33 },
  { level: '300', credits: 31 },
  { level: '400', credits: 30 },
] as const

export const overallCredits = 160
