interface SkillLogoProps {
  skillId: string;
  className?: string;
}

const SKILL_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  java: { src: '/assets/images/skills/java.png', alt: 'Java' },
  'c-lang': { src: '/assets/images/skills/c.png', alt: 'C Language' },
  javascript: { src: '/assets/images/skills/js.png', alt: 'JavaScript' },
  'js-fe': { src: '/assets/images/skills/js.png', alt: 'JavaScript' },
  vite: { src: '/assets/images/skills/image.png', alt: 'Vite' },
  springboot: { src: '/assets/images/skills/springboot.png', alt: 'Spring Boot' },
  'my-sql': { src: '/assets/images/skills/mysql.png', alt: 'MySQL' },
  'rest-api': { src: '/assets/images/skills/rest.png', alt: 'REST APIs' },
  vercel: { src: '/assets/images/skills/vercel.png', alt: 'Vercel' },
  render: { src: '/assets/images/skills/render.png', alt: 'Render' },
  aiven: { src: '/assets/images/skills/aiven.png', alt: 'Aiven' },
  docker: { src: '/assets/images/skills/docker.png', alt: 'Docker' },
  dsa: { src: '/assets/images/skills/dsa.png', alt: 'Data Structures & Algorithms (DSA)' },
  oop: { src: '/assets/images/skills/java.png', alt: 'Object-Oriented Programming (OOP)' },
  cn: { src: '/assets/images/skills/cn.png', alt: 'Computer Networks' }
};

export function SkillLogo({ skillId, className = "w-7 h-7 sm:w-8 sm:h-8" }: SkillLogoProps) {
  const mappedImage = SKILL_IMAGE_MAP[skillId];
  if (mappedImage) {
    return (
      <img
        src={mappedImage.src}
        alt={mappedImage.alt}
        className={`${className} max-w-full max-h-full object-contain select-none pointer-events-none`}
        loading="lazy"
      />
    );
  }

  switch (skillId) {
    // -------------------------------------------------------------
    // Java (Classic Coffee Cup with Steam - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'java':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          {/* Steam wisps */}
          <path d="M12 4c1.8 1.8-1 3.5 1 5.5M16 2.5c2 2-1.2 4 1 6M20 4c1.5 1.5-.8 3 .8 4.8" stroke="#f87171" strokeWidth="1.75" strokeLinecap="round" />
          {/* Coffee cup */}
          <path d="M8 13.5h13v6.5a5.5 5.5 0 01-5.5 5.5h-2A5.5 5.5 0 018 20v-6.5z" fill="#38bdf8" />
          <path d="M21 15h2a2.5 2.5 0 010 5h-2" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
          {/* Saucer */}
          <path d="M6 27.5h17" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // -------------------------------------------------------------
    // C / C++ (Stylized C++ emblem - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'c-lang':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="15" cy="16" r="9.5" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="45 15" strokeLinecap="round" />
          <path d="M19 13.5v5M16.5 16h5" stroke="#60a5fa" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M25 13.5v5M22.5 16h5" stroke="#60a5fa" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );

    // -------------------------------------------------------------
    // JavaScript (Official Yellow Badge with JS - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'javascript':
    case 'js-fe':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="28" height="28" rx="4" fill="#f7df1e" />
          <path
            d="M14 13.5v8.2c0 1.6-.9 2.3-2.3 2.3-1.4 0-2.2-.7-2.6-1.7l2-1.2c.2.6.4.9.8.9.4 0 .7-.3.7-.9v-7.6H14zm6.8 5.6c.7 1.1 1.6 1.8 2.9 1.8 1.2 0 1.9-.6 1.9-1.5 0-1-.9-1.5-2.3-2.1-1.9-.8-3.2-1.8-3.2-3.8 0-1.9 1.5-3.3 3.8-3.3 1.7 0 2.9.7 3.6 2l-2.1 1.3c-.4-.7-.9-1-1.5-1-.7 0-1.1.4-1.1 1 0 .7.5 1.1 1.8 1.6 2.2 1 3.7 1.9 3.7 4 0 2.3-1.8 3.7-4.3 3.7-2.4 0-4-1.2-4.7-2.7l2.2-1.4z"
            fill="#000000"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // SQL / MySQL (Database Cylinder Stack - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'mysql-lang':
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="16" cy="8.5" rx="8" ry="3.5" stroke="#fb923c" strokeWidth="2.2" />
          <path d="M8 8.5v7c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-7" stroke="#fb923c" strokeWidth="2.2" />
          <path d="M8 15.5v7c0 1.93 3.58 3.5 8 3.5s8-1.57 8-3.5v-7" stroke="#fb923c" strokeWidth="2.2" />
        </svg>
      );

    // -------------------------------------------------------------
    // HTML5 (Orange Shield with H5 - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.5l2.4 24.5 8.1 2.5 8.1-2.5 2.4-24.5H5.5z" fill="#e44d26" />
          <path d="M16 28.2l6.4-2 2-20.2H16v22.2z" fill="#f16529" />
          <text
            x="16"
            y="19"
            fill="#ffffff"
            fontSize="10"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            textAnchor="middle"
          >
            H5
          </text>
        </svg>
      );

    // -------------------------------------------------------------
    // CSS3 (Blue Shield with CSS - inspired by Ref Image 2)
    // -------------------------------------------------------------
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M5.5 3.5l2.4 24.5 8.1 2.5 8.1-2.5 2.4-24.5H5.5z" fill="#1572b6" />
          <path d="M16 28.2l6.4-2 2-20.2H16v22.2z" fill="#33a9dc" />
          <text
            x="16"
            y="18.5"
            fill="#ffffff"
            fontSize="8"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            textAnchor="middle"
          >
            CSS
          </text>
        </svg>
      );

    // -------------------------------------------------------------
    // React (Official React Cyan Atom)
    // -------------------------------------------------------------
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="2.8" fill="#22d3ee" />
          <ellipse cx="16" cy="16" rx="12" ry="4.5" stroke="#22d3ee" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.5"
            stroke="#22d3ee"
            strokeWidth="1.6"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.5"
            stroke="#22d3ee"
            strokeWidth="1.6"
            transform="rotate(120 16 16)"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // Spring Boot & Spring Data JPA (Official Spring Green Leaf / Emblem)
    // -------------------------------------------------------------
    case 'springboot':
    case 'spring-jpa':
    case 'spring-sec':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M26.5 5.5c-4.2.4-11 3.5-14.8 7.5-4 4.1-6.2 9.5-5.2 13.5 4 .9 9.4-1.2 13.5-5.2 4-3.8 7.1-10.6 7.5-14.8-.3-.5-.6-.8-1-1z"
            fill="#4ade80"
          />
          <path
            d="M26.5 5.5c-3 5-9 11.5-16.5 15.5"
            stroke="#166534"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M17 12c-2 2-3.5 5-4.5 7.5"
            stroke="#166534"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // Node.js (Official Hexagon with JS)
    // -------------------------------------------------------------
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 3l11 6.35v13.3L16 29 5 22.65V9.35L16 3z"
            fill="#22c55e"
          />
          <path
            d="M16 5.2l9 5.2v10.4L16 26 7 20.8V10.4L16 5.2z"
            fill="#15803d"
          />
          <path
            d="M13.5 13.5v5.5c0 1.2-.6 1.8-1.6 1.8-.9 0-1.5-.5-1.7-1.2l1.4-.8c.1.4.3.6.5.6.3 0 .4-.2.4-.6v-5.3h1zm5 4c.5.8 1.1 1.2 2 1.2.8 0 1.3-.4 1.3-1 0-.7-.6-1-1.6-1.4-1.3-.5-2.2-1.2-2.2-2.6 0-1.3 1-2.2 2.6-2.2 1.2 0 2 .5 2.5 1.4l-1.4.9c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.2 1.1 1.5.6 2.5 1.3 2.5 2.7 0 1.5-1.2 2.5-3 2.5-1.6 0-2.7-.8-3.2-1.8l1.2-.9z"
            fill="#ffffff"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // Express.js (Minimalist 'ex' mark)
    // -------------------------------------------------------------
    

    // -------------------------------------------------------------
    // Git (Official Orange Branching Diamond)
    // -------------------------------------------------------------
    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M30 14.5L17.5 2a2.12 2.12 0 00-3 0L2 14.5a2.12 2.12 0 000 3L14.5 30a2.12 2.12 0 003 0L30 17.5a2.12 2.12 0 000-3z"
            fill="#f05032"
          />
          {/* Commit dots and paths */}
          <path d="M12.5 14.5l5 5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M12.5 14.5V20" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12.5" cy="14.5" r="2.2" fill="#ffffff" />
          <circle cx="12.5" cy="20.5" r="2.2" fill="#ffffff" />
          <circle cx="17.5" cy="19.5" r="2.2" fill="#ffffff" />
        </svg>
      );

    // -------------------------------------------------------------
    // GitHub (Official Octocat Silhouette)
    // -------------------------------------------------------------
    case 'github':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.82 3 3 8.82 3 16c0 5.75 3.73 10.62 8.9 12.34.65.12.89-.28.89-.62v-2.18c-3.62.79-4.38-1.74-4.38-1.74-.59-1.5-1.44-1.9-1.44-1.9-1.18-.8.09-.79.09-.79 1.3.09 1.99 1.34 1.99 1.34 1.16 1.99 3.04 1.41 3.78 1.08.12-.84.45-1.42.82-1.75-2.89-.33-5.93-1.44-5.93-6.42 0-1.42.51-2.58 1.34-3.49-.13-.33-.58-1.65.13-3.44 0 0 1.09-.35 3.57 1.33 1.04-.29 2.15-.43 3.26-.44 1.11.01 2.23.15 3.27.44 2.48-1.68 3.56-1.33 3.56-1.33.72 1.79.27 3.11.14 3.44.84.91 1.34 2.07 1.34 3.49 0 5-3.05 6.09-5.95 6.41.47.4.88 1.19.88 2.41v3.57c0 .35.23.75.9.62C25.28 26.61 29 21.75 29 16c0-7.18-5.82-13-13-13z"
            fill="#f1f5f9"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // VS Code (Official Blue Folded Ribbon)
    // -------------------------------------------------------------
    case 'vscode':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <path
            d="M22.8 2.3a1.5 1.5 0 00-1.7.3l-12.2 11-4.7-3.6a1.5 1.5 0 00-2 .2l-1.3 1.3a1.5 1.5 0 000 2.1l4 3.7-4 3.7a1.5 1.5 0 000 2.1l1.3 1.3a1.5 1.5 0 002 .2l4.7-3.6 12.2 11a1.5 1.5 0 001.7.3l7-3.4A1.5 1.5 0 0031 27.5v-23a1.5 1.5 0 00-.9-1.4l-7.3-.8z"
            fill="#007acc"
          />
          <path
            d="M23.5 8.2L12.7 16l10.8 7.8V8.2z"
            fill="#ffffff"
            opacity="0.35"
          />
        </svg>
      );

    // -------------------------------------------------------------
    // IntelliJ IDEA (Official JetBrains Black Square with IJ)
    // -------------------------------------------------------------
    case 'intellij':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#000000" />
          <path d="M5 23h9v4H5z" fill="#ec4899" />
          <path d="M14 23h13v4H14z" fill="#06b6d4" />
          <text
            x="8.5"
            y="17"
            fill="#ffffff"
            fontSize="10"
            fontWeight="bold"
            fontFamily="monospace"
          >
            IJ
          </text>
        </svg>
      );

    // -------------------------------------------------------------
    // MySQL Workbench (Official Database & Tool Emblem)
    // -------------------------------------------------------------
    case 'workbench':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="14" cy="9" rx="7" ry="3" stroke="#0ea5e9" strokeWidth="2" />
          <path d="M7 9v6c0 1.66 3.13 3 7 3s7-1.34 7-3V9" stroke="#0ea5e9" strokeWidth="2" />
          <path d="M7 15v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" stroke="#0ea5e9" strokeWidth="2" />
          {/* Wrench symbol */}
          <path d="M22 17l4 4-2 2-4-4" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // -------------------------------------------------------------
    // Skills with no official brand logo:
    // (OOP, DSA, DBMS, CRUD, REST APIs)
    // Strictly per specification: Leave container clean & empty!
    // -------------------------------------------------------------
    case 'rest-api':
    case 'crud':
    case 'oop':
    case 'dsa':
    case 'dbms':
    default:
      return null;
  }
}
