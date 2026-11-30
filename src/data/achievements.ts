export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  location: string;
  date: string;
  award: string;
  description: string;
  type: 'hackathon' | 'state-competition';
  badge: string;
  accentColor: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialBadge: string;
  color: string;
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
    accentColor: '#f43f5e' // crimson red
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
    accentColor: '#fb7185' // rose
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-js-essentials',
    title: 'JavaScript Essentials',
    issuer: 'Cisco Networking Academy',
    date: 'February 2026',
    credentialBadge: 'Cisco Certified',
    color: '#06b6d4'
  },
  {
    id: 'google-coursera-ai',
    title: 'Introduction to AI',
    issuer: 'Google — Coursera',
    date: 'November 2025',
    credentialBadge: 'Google Coursera Verified',
    color: '#a855f7'
  },
  {
    id: 'google-coursera-ai',
    title: 'Programming in Java',
    issuer: 'NPTEL - IIT KANPUR',
    date: 'November 2026',
    credentialBadge: 'NPTEL Verified',
    color: '#a855f7'
  }

];
