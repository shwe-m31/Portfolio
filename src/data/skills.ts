export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Core Concepts';
  levelDescription?: string;
  color: string;
  iconName: string;
}

export interface SkillCategoryGroup {
  name: string;
  description: string;
  position: [number, number, number]; // 3D constellation center
  color: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    name: 'Programming',
    description: 'Foundational languages for robust logic and computational performance',
    position: [-8, 4, -4],
    color: '#a855f7',
    skills: [
      { id: 'java', name: 'Java', category: 'Programming', color: '#f87171', iconName: 'Coffee' },
      { id: 'c-lang', name: 'C Language', category: 'Programming', color: '#60a5fa', iconName: 'Terminal' },
      { id: 'javascript', name: 'JavaScript', category: 'Programming', color: '#facc15', iconName: 'Code2' },
      { id: 'mysql-lang', name: 'MySQL', category: 'Programming', color: '#38bdf8', iconName: 'Database' },
    ]
  },
  {
    name: 'Frontend Development',
    description: 'Crafting responsive, dynamic, and intuitive user interfaces',
    position: [-4, 6, -6],
    color: '#ec4899',
    skills: [
      { id: 'react', name: 'React', category: 'Frontend', color: '#22d3ee', iconName: 'Atom' },
      { id: 'html5', name: 'HTML5', category: 'Frontend', color: '#fb923c', iconName: 'FileCode2' },
      { id: 'css3', name: 'CSS3', category: 'Frontend', color: '#38bdf8', iconName: 'Palette' },
      { id: 'js-fe', name: 'JavaScript (ES6+)', category: 'Frontend', color: '#facc15', iconName: 'Sparkles' },
    ]
  },
  {
    name: 'Backend Architecture',
    description: 'Scalable services, secure authentication, and enterprise REST APIs',
    position: [0, 8, -8],
    color: '#8b5cf6',
    skills: [
      { id: 'springboot', name: 'Spring Boot', category: 'Backend', color: '#4ade80', iconName: 'Layers' },
      { id: 'spring-jpa', name: 'Spring Data JPA', category: 'Backend', color: '#34d399', iconName: 'Network' },
      { id: 'rest-api', name: 'REST APIs', category: 'Backend', color: '#c084fc', iconName: 'Globe' },
      { id: 'spring-sec', name: 'Spring Security & JWT', category: 'Backend', color: '#f43f5e', iconName: 'ShieldCheck' },
      { id: 'nodejs', name: 'Node.js', category: 'Backend', color: '#22c55e', iconName: 'Server' },
      { id: 'express', name: 'Express.js', category: 'Backend', color: '#94a3b8', iconName: 'Cpu' },
    ]
  },
  {
    name: 'Database Systems',
    description: 'Relational data modeling, indexing, and complex queries',
    position: [5, 6, -6],
    color: '#06b6d4',
    skills: [
      { id: 'mysql', name: 'MySQL Database', category: 'Database', color: '#38bdf8', iconName: 'Database' },
      { id: 'crud', name: 'Relational Schema & CRUD', category: 'Database', color: '#2dd4bf', iconName: 'Table' },
    ]
  },
  {
    name: 'Developer Tools',
    description: 'Version control, development environments, and administration',
    position: [8, 4, -4],
    color: '#e879f9',
    skills: [
      { id: 'git', name: 'Git', category: 'Tools', color: '#f87171', iconName: 'GitBranch' },
      { id: 'github', name: 'GitHub', category: 'Tools', color: '#e2e8f0', iconName: 'GitFork' },
      { id: 'vscode', name: 'VS Code', category: 'Tools', color: '#38bdf8', iconName: 'Code' },
      { id: 'intellij', name: 'IntelliJ IDEA', category: 'Tools', color: '#ec4899', iconName: 'Cpu' },
      { id: 'workbench', name: 'MySQL Workbench', category: 'Tools', color: '#0ea5e9', iconName: 'HardDrive' },
    ]
  },
  {
    name: 'Core Computer Science',
    description: 'Algorithmic efficiency, software design principles, and problem solving',
    position: [0, 2, -5],
    color: '#f43f5e',
    skills: [
      { id: 'oop', name: 'Object-Oriented Programming (OOP)', category: 'Core Concepts', color: '#fb7185', iconName: 'Box' },
      { id: 'dsa', name: 'Data Structures & Algorithms (DSA)', category: 'Core Concepts', color: '#a78bfa', iconName: 'GitCommit' },
      { id: 'dbms', name: 'Database Management Systems (DBMS)', category: 'Core Concepts', color: '#38bdf8', iconName: 'Binary' },
    ]
  }
];
