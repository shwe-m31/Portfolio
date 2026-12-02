export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  location: string;
  date: string;
  award: string;
  description: string;
  type: 'hackathon' | 'state-competition' | 'academic';
  badge: string;
  accentColor: string;
  url?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialBadge: string;
  color: string;
  url?: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'bit-hackathon-2',
    title: 'BIT HACKATHON SEASON 2',
    organizer: 'Bannari Amman Institute of Technology',
    location: 'Erode, Tamil Nadu',
    date: 'March 2025',
    award: '3rd Place Winner — Cash Prize',
    description: 'Secured 3rd Place with a Cash Prize in the Full-Stack Development domain, designing and prototyping a rapid end-to-end full stack web application under rigorous evaluation.',
    type: 'hackathon',
    badge: '3rd Place & Cash Prize',
    accentColor: '#f43f5e',
    url: 'https://lnkd.in/p/ejbpsNSM'// crimson red
  },
  {
    id: 'tn-skills-2025',
    title: 'TN SKILLS 2025',
    organizer: 'ZOHO Corporation & Government of Tamil Nadu',
    location: 'Chennai, Tamil Nadu',
    date: 'December 2025',
    award: 'State-Level Finalist',
    description: 'Selected as a State-Level Finalist in Software Application Development, competing among top engineering talents statewide with real-world enterprise problem statements.',
    type: 'state-competition',
    badge: 'State-Level Finalist',
    accentColor: '#fb7185',
    url: 'https://drive.google.com/file/d/1G_KaTZX0scIju4IMm6KoG5FrEtKq6N3g/view?usp=sharing' // rose
  },
  {
  id: 'academic-topper-hsc',
  title: 'HIGHER SECONDARY TOPPER',
  organizer: 'Jayarani Matriculation Higher Secondary School',
  location: 'Salem, Tamil Nadu',
  date: 'May 2023 / May 2024',
  award: '3rd Position in HSC +1 & HSC +2',
  description: 'Recognized for academic excellence, securing the 3rd position in both XI and XII grade, demonstrating consistent academic performance and dedication throughout higher secondary education.',
  type: 'academic',
  badge: 'Academic Topper – 3rd Rank',
  accentColor: '#f59e0b',
  url: 'https://drive.google.com/file/d/1dVOGS93Arn4Qy70jQx9tKjcjaiRY03wT/view?usp=sharing'
 }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-coursera-ai',
    title: 'Programming in Java',
    issuer: 'NPTEL - IIT KANPUR',
    date: 'November 2026',
    credentialBadge: 'NPTEL Verified',
    color: '#a855f7',
    url: 'https://beta.nptel.ac.in/verify/NOC-757B-T8B6-VQ8QD',
    description:'Successfully completed the NPTEL certification in Programming in Java, demonstrating proficiency in object-oriented programming concepts, Java fundamentals, exception handling, and application development.'
  },
  {
    id: 'cisco-js-essentials',
    title: 'JavaScript Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'February 2026',
    credentialBadge: 'Cisco Certified',
    color: '#06b6d4',
    url: 'https://drive.google.com/file/d/1KqmIKLcJeMC_PsQCcq08QXnIGTDSr7CT/view?usp=sharing',
    description:'Acquired foundational knowledge of JavaScript programming, including variables, data types, operators, control structures, functions, and essential programming concepts for interactive web development.'
  },
  {
    id: 'google-coursera-ai',
    title: 'Maximize Productivity with AI Tools',
    issuer: 'Google — Coursera',
    date: 'November 2025',
    credentialBadge: 'Google Coursera Verified',
    color: '#a855f7',
    url: 'https://lnkd.in/p/ei_q6rk5',
    description:'Explored practical applications of AI-powered tools to enhance productivity, streamline workflows, generate ideas, and improve efficiency in everyday academic and professional tasks.'
  }
  

];
