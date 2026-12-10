export type RegulationPage = 22 | 23 | 24

export type AcademicText = {
  en: string
  ar?: string
}

export type SourcedText = {
  text: AcademicText
  sourcePage: RegulationPage
}

export type BiomedicalCompetency = {
  code: string
  description: string
  sourcePage: 24
}

export const regulationSourceTitle =
  'اللائحة الموحدة لبرامج البكالوريوس بنظام الساعات المعتمدة'

export const biomedicalProgram = {
  name: {
    en: 'Biomedical & Biological Engineering',
    ar: 'الهندسة الطبية والحيوية',
  },
  definition: {
    statement: {
      text: {
        en: 'The program focuses on applying different engineering disciplines to medical and biological fields.',
      },
      sourcePage: 22,
    },
    applications: [
      {
        text: {
          en: 'Medical diagnosis, including radiology and biological laboratories.',
        },
        sourcePage: 22,
      },
      {
        text: {
          en: 'Medical treatment and assistive or prosthetic devices.',
        },
        sourcePage: 22,
      },
      {
        text: { en: 'Pharmaceutical industries.' },
        sourcePage: 22,
      },
      {
        text: {
          en: 'Sterile rooms, blood banks, sera, and vaccines.',
        },
        sourcePage: 22,
      },
      {
        text: {
          en: 'Integrated systems combining electronics, communications, power, design, and control engineering.',
        },
        sourcePage: 22,
      },
      {
        text: {
          en: 'Applying engineering knowledge alongside basic biological knowledge to solve medical and biological problems.',
        },
        sourcePage: 22,
      },
    ],
    foundation: {
      text: {
        en: 'The program aims to provide students with suitable foundational knowledge across multiple engineering disciplines and basic medical knowledge.',
      },
      sourcePage: 22,
    },
    learning: {
      text: {
        en: 'It develops students’ ability to learn independently, deal with complex multidisciplinary systems, and solve practical problems through case studies and projects.',
      },
      sourcePage: 22,
    },
  },
  vision: {
    text: {
      ar: 'الوصول إلى مرتبة الإبداع والريادة محليًا وإقليميًا في مجال الهندسة الطبية وتطبيقاتها.',
      en: 'To attain a position of creativity and leadership locally and regionally in biomedical engineering and its applications.',
    },
    sourcePage: 22,
  },
  mission: {
    text: {
      ar: 'إعداد كوادر هندسية متميزة ورواد أكفاء في مجال الهندسة الطبية والحيوية، ليكونوا قادرين على المنافسة محليًا وإقليميًا في التطبيقات العملية والبحث العلمي، ويكونوا نموذجًا يحتذى به في تطوير المجتمع وتنمية موارده.',
      en: 'Prepare distinguished engineering professionals and capable leaders in Biomedical & Biological Engineering, able to compete locally and regionally in practical applications and scientific research, and to serve as role models in developing society and its resources.',
    },
    sourcePage: 23,
  },
  objectives: [
    {
      text: {
        en: 'Achieve integration between medical education and engineering education in research and practical applications.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Serve society through maintenance of medical equipment in hospitals.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Prepare engineers with a good medical background to work in medical equipment maintenance and marketing.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Prepare highly qualified engineering professionals capable of leading medical equipment maintenance teams in specialized companies or representing medical equipment manufacturers in Egypt.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Address gaps in the labor market caused by engineers from other engineering disciplines lacking sufficient understanding of the medical foundations behind complex medical equipment.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Connect medical teams using equipment with technicians responsible for maintaining it.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Develop engineering research to improve the technological foundations of medical equipment and expand the use of computers in medical fields to support diagnosis and treatment.',
      },
      sourcePage: 23,
    },
  ],
  graduateProfile: [
    {
      text: {
        en: 'Apply general and specialized knowledge and theories in Biomedical & Biological Engineering.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Use critical thinking to solve predictable and unpredictable problems in the field while considering relevant variables.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Master an extended set of specialized skills.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Critically evaluate completed tasks and develop technical experience.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Identify occupational risks and ways to reduce them.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Apply cost-effectiveness measures.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Manage familiar and unfamiliar contexts in medical engineering.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Use digital media and tools to address professional and academic challenges innovatively.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Study and work independently within applicable rules and regulations.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Make sound decisions in medical engineering contexts.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Take responsibility for oneself and the work team.',
      },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Make optimal use of workplace resources and develop them.',
      },
      sourcePage: 23,
    },
    {
      text: { en: 'Apply work ethics.' },
      sourcePage: 23,
    },
    {
      text: {
        en: 'Apply quality assurance standards to procedures related to medical engineering.',
      },
      sourcePage: 23,
    },
  ],
  narsCompetencies: [
    {
      code: 'A1',
      description: 'Define, formulate, and solve complex engineering problems.',
      sourcePage: 24,
    },
    {
      code: 'A2',
      description:
        'Develop, analyze, and evaluate experiments and simulations, and use statistical analysis to draw conclusions.',
      sourcePage: 24,
    },
    {
      code: 'A3',
      description:
        'Apply engineering design processes to produce innovative, cost-effective solutions that meet society’s needs.',
      sourcePage: 24,
    },
    {
      code: 'A4',
      description:
        'Make optimal use of contemporary technology, health and safety requirements, and crisis-management principles.',
      sourcePage: 24,
    },
    {
      code: 'A5',
      description:
        'Implement research techniques as an essential part of learning.',
      sourcePage: 24,
    },
    {
      code: 'A6',
      description:
        'Plan, supervise, and monitor engineering project implementation.',
      sourcePage: 24,
    },
    {
      code: 'A7',
      description:
        'Work effectively as a member of a multidisciplinary and multicultural team.',
      sourcePage: 24,
    },
    {
      code: 'A8',
      description:
        'Communicate effectively with audiences through modern communication methods.',
      sourcePage: 24,
    },
    {
      code: 'A9',
      description:
        'Use innovative and critical thinking and develop leadership skills to face new situations.',
      sourcePage: 24,
    },
    {
      code: 'A10',
      description:
        'Acquire and apply new knowledge and lifelong learning strategies.',
      sourcePage: 24,
    },
  ],
  programSpecificCompetencies: [
    {
      code: 'B1',
      description:
        'Design and analyze electrical, electronic, and digital systems appropriately for specific applications.',
      sourcePage: 24,
    },
    {
      code: 'B2',
      description:
        'Measure the performance of electrical, electronic, and digital systems and evaluate their suitability for a particular application.',
      sourcePage: 24,
    },
    {
      code: 'B3',
      description:
        'Adopt national and international standards and codes for the design, construction, operation, inspection, and maintenance of electronic equipment, systems, and services.',
      sourcePage: 24,
    },
    {
      code: 'D1',
      description:
        'Design, analyze, and measure the performance of medical systems in different fields.',
      sourcePage: 24,
    },
    {
      code: 'D2',
      description:
        'Use and calibrate medical equipment to verify the results required for diagnosis.',
      sourcePage: 24,
    },
    {
      code: 'D3',
      description:
        'Use digital technology and computer-aided diagnosis to support early disease diagnosis.',
      sourcePage: 24,
    },
  ],
} satisfies {
  name: { en: string; ar: string }
  definition: {
    statement: SourcedText
    applications: SourcedText[]
    foundation: SourcedText
    learning: SourcedText
  }
  vision: SourcedText
  mission: SourcedText
  objectives: SourcedText[]
  graduateProfile: SourcedText[]
  narsCompetencies: BiomedicalCompetency[]
  programSpecificCompetencies: BiomedicalCompetency[]
}
