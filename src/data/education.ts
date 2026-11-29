export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  scoreLabel: string;
  location: string;
  details: string;
  highlightColor: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bit-btech',
    institution: 'Bannari Amman Institute of Technology',
    degree: 'B.Tech — Information Technology',
    period: '2024 – 2028',
    score: '8.29',
    scoreLabel: 'CGPA',
    location: 'Sathyamangalam, Erode, Tamil Nadu',
    details: 'Rigorous coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Full-Stack Engineering.',
    highlightColor: '#f43f5e'
  },
  {
    id: 'jayarani-hsc',
    institution: 'Jayarani Matriculation Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC +2)',
    period: '2024',
    score: '93.3%',
    scoreLabel: 'Percentage',
    location: 'Salem, Tamil Nadu',
    details: 'Mathematics, Physics, Chemistry and Computer Science stream with outstanding distinction.',
    highlightColor: '#fb7185'
  },
  {
    id: 'jayarani-sslc',
    institution: 'Jayarani Matriculation Higher Secondary School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    period: '2022',
    score: '90.8%',
    scoreLabel: 'Percentage',
    location: 'Salem, Tamil Nadu',
    details: 'Secondary education with high academic achievement across core science and mathematics.',
    highlightColor: '#fda4af'
  }
];
