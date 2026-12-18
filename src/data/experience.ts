import type { Experience } from '../types/experience'

export const experience: readonly Experience[] = [
  {
    id: 'everridge',
    company: 'Everridge',
    position: 'Front-End Engineer',
    startYear: 2024,
    endYear: 2026,
    color: {
      timeline: 'linear-gradient(90deg, #477BE8, #8959E9)',
      accent: 'var(--color-accent-light)',
    },
    responsibilities: [
      'Developed and maintained commercial web applications using React and TypeScript, implementing new features and improving existing functionality.',
      'Integrated REST APIs and managed application state using Redux Toolkit.',
      'Refactored legacy code and improved the maintainability and reusability of UI components.',
      'Investigated and resolved production issues, contributed to performance optimization, and collaborated with backend developers.',
    ],
    techStack: ['React.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'REST API', 'HTML', 'CSS', 'Git'],
  },
  {
    id: 'madappgang',
    company: 'MadAppGang',
    position: 'Full-Stack Web Developer Intern',
    startYear: 2022,
    endYear: 2023,
    color: {
      timeline: '#477BE8',
      accent: '#60A5FA',
    },
    responsibilities: [
      'Participated in full-stack web application development, working with both client-side and server-side functionality.',
      'Developed responsive user interfaces and reusable components using React and TypeScript.',
      'Developed and maintained RESTful APIs and server-side application logic using Node.js, Express.js, and MongoDB.',
      'Participated in backend optimization, debugging, automated testing, and data management.',
    ],
    techStack: ['React.js', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Git'],
  },
  {
    id: 'kharkiv-plant',
    company: 'Kharkiv Plant of Special Machines',
    position: 'Economist',
    startYear: 2011,
    endYear: 2022,
    color: {
      timeline: 'var(--color-text-secondary)',
      accent: 'var(--color-text-secondary)',
    },
  },
]
