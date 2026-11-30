export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  scoreLabel: string;
  location?: string;
  details?: string;
  highlightColor?: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bit-btech',
    institution: 'Bannari Amman Institute of Technology',
    degree: 'B.Tech IT',
    period: '2024–2028',
    score: '8.29',
    scoreLabel: 'CGPA',
    location: 'Sathyamangalam, Tamil Nadu',
    highlightColor: '#f59e0b',
  },
  {
    id: 'jayarani-hsc',
    institution: 'Jayarani Matriculation Higher Secondary School',
    degree: 'HSC +2',
    period: '2024',
    score: '93.3%',
    scoreLabel: 'Percentage',
    location: 'Salem, Tamil Nadu',
    highlightColor: '#fbbf24',
  },
  {
    id: 'jayarani-sslc',
    institution: 'Jayarani Matriculation Higher Secondary School',
    degree: 'SSLC',
    period: '2022',
    score: '90.8%',
    scoreLabel: 'Percentage',
    location: 'Salem, Tamil Nadu',
    highlightColor: '#fde68a',
  },
];
