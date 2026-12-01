export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  badge: string;
  themeColor: string;
  category: string;
  metrics: { label: string; value: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-enterprise-management',
    title: 'SMART ENTERPRISE MANAGEMENT SYSTEM',
    subtitle: 'Centralized Multi-Branch Enterprise Platform with AI Analytics',
    period: 'Aug 2026 – Present',
    description: 'A centralized multi-branch enterprise management platform engineered to streamline business operations through role-specific dashboards, modular operations, and intelligent operational management.',
    technologies: ['React', 'Java', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL'],
    features: [
      'Three role-specific dashboards customized for Owner, Manager, and Workers',
      'Centralized multi-branch enterprise management with synchronized data',
      '10+ operational modules: tasks, attendance, shifts, inventory, billing, expenses, logistics, and sales',
      '4 AI-powered analytic capabilities: demand forecasting, sales trend analysis, productivity insights, and anomaly detection',
      'Secure stateless authentication using JWT and role-based access control with Spring Security',
      'High-throughput relational data modeling using optimized MySQL queries'
    ],
    githubUrl: 'https://sems-frontend-4n7n.onrender.com/', // placeholder until actual repo URL is supplied
    badge: 'Enterprise Architecture',
    themeColor: '#10b981', // emerald green
    category: 'Full Stack & Enterprise Cloud',
    metrics: [
      { label: 'Dashboards', value: '3 Roles' },
      { label: 'Modules', value: '10+' },
      { label: 'AI Analytics', value: '4 Engines' }
    ]
  },
  {
    id: 'automated-production-data-display',
    title: 'AUTOMATED PRODUCTION DATA DISPLAY SYSTEM',
    subtitle: 'Real-Time Industrial Manufacturing Telemetry & Event Simulation',
    period: 'Oct 2025',
    description: 'A real-time production monitoring dashboard designed to track manufacturing metrics, product-line activity, and hourly production throughput with automated telemetry simulation.',
    technologies: ['React', 'Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs', 'MySQL'],
    features: [
      'Real-time industrial production monitoring dashboard tracking continuous floor activity',
      'Multi-line telemetry monitoring for 2 distinct manufacturing product lines',
      'Real-time output tracking across 4 mattress sizes with granular dimensional data',
      'Hourly work trend visualization and throughput deviation analytics',
      'Robust 3-layer Controller-Service-Repository architecture with Spring Data JPA',
      'Automated scheduled cron simulation generating dynamic manufacturing events for continuous testing'
    ],
    githubUrl: 'https://github.com/shwe-m31/Mattress_production', // placeholder until actual repo URL is supplied
    badge: 'Industrial Automation',
    themeColor: '#14b8a6', // teal / emerald
    category: 'Real-Time Systems & Analytics',
    metrics: [
      { label: 'Product Lines', value: '2 Lines' },
      { label: 'Mattress Variants', value: '4 Sizes' },
      { label: 'Telemetry', value: 'Hourly Real-Time' }
    ]
  },
  {
    id: 'leave-and-attendance-management',
    title: 'LEAVE AND ATTENDANCE MANAGEMENT SYSTEM',
    subtitle: 'Streamlined Workforce Workflows & SQL Processing Engine',
    period: 'Mar 2025',
    description: 'A web-based leave and attendance management application designed to streamline employee leave requests, attendance verification, and administrative user governance.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Node.js', 'Express.js'],
    features: [
      'Two role-based workflows facilitating self-service requests and manager approvals',
      '5+ streamlined application modules for complete leave and attendance lifecycle',
      'SQL-based CRUD operations across relational database tables for users and leave records',
      '4 core processing features: automated date-range calculations, multi-field filtering, live status tracking, and data validation',
      'Responsive user interface built with clean vanilla web standards and expressive interactions',
      'Secure backend REST endpoints powered by Node.js and Express'
    ],
    githubUrl: 'https://github.com/shwe-m31/leave_app', // placeholder until actual repo URL is supplied
    badge: 'Workflow Engineering',
    themeColor: '#059669', // deep green
    category: 'Web Applications & Backend',
    metrics: [
      { label: 'Workflows', value: '2 Roles' },
      { label: 'Modules', value: '5+ Modules' },
      { label: 'Core Engines', value: '4 Processors' }
    ]
  }
];
