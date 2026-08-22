import { PortfolioData } from '../types';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Aditi Paul',
    role: 'BCA Computer Science Student & Aspiring Developer',
    course: 'BCA (Bachelor of Computer Applications)',
    year: '2nd Year',
    university: 'Swami Vivekananda University (SVU), Barrackpore',
    location: 'Barrackpore, Kolkata, West Bengal, India',
    email: 'rinapaul9375@gmail.com',
    github: 'https://github.com/aditipaul-dev',
    linkedin: 'https://linkedin.com/in/aditi-paul-bca',
    twitter: 'https://twitter.com/aditi_codes',
    statusBadge: 'Open to Internships & Collaborative Projects',
    bio: 'I am a passionate 2nd-year BCA (Computer Science) student at Swami Vivekananda University, Barrackpore. I enjoy solving algorithmic challenges, building clean software in C and Python, and crafting modern, responsive web experiences with HTML, CSS, and JavaScript. Constantly curious, I strive to expand my technical knowledge and turn ideas into practical, real-world code.',
    shortIntro: 'Crafting algorithmic solutions in C & Python while building modern, responsive web interfaces. Currently exploring Data Structures, full-stack concepts, and open-source development.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
  },
  skills: [
    {
      id: 'skill-c',
      name: 'C Programming',
      category: 'core',
      proficiency: 85,
      level: 'Proficient',
      description: 'Strong foundation in structured programming, pointers, dynamic memory allocation (malloc/calloc), file operations, and data structures (linked lists, stacks, queues).',
      color: '#3b82f6',
      iconName: 'Cpu',
      tags: ['Pointers', 'Data Structures', 'File I/O', 'Memory Management', 'Algorithms'],
      codeSnippet: {
        language: 'c',
        code: `// Linked List Insertion in C
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

void insertAtHead(struct Node** head, int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = *head;
    *head = newNode;
}`
      }
    },
    {
      id: 'skill-python',
      name: 'Python',
      category: 'core',
      proficiency: 80,
      level: 'Proficient',
      description: 'Proficient in Python scripting, Object-Oriented Programming (OOP), modular architecture, data handling, and building CLI utilities & automation workflows.',
      color: '#06b6d4',
      iconName: 'Code',
      tags: ['OOP', 'Scripting', 'Automation', 'Data Analysis', 'CLI Tools'],
      codeSnippet: {
        language: 'python',
        code: `# Automated Student Grade Calculator
class StudentRecord:
    def __init__(self, name: str, scores: list[float]):
        self.name = name
        self.scores = scores
    
    @property
    def gpa(self) -> float:
        return sum(self.scores) / len(self.scores) if self.scores else 0.0

student = StudentRecord("Aditi Paul", [92.5, 88.0, 95.0])
print(f"{student.name}'s Average: {student.gpa:.2f}")`
      }
    },
    {
      id: 'skill-html',
      name: 'HTML5 & Semantic Web',
      category: 'web',
      proficiency: 90,
      level: 'Advanced',
      description: 'Expertise in semantic markup, modern web page layouts, accessibility standards (a11y), responsive structures, and modern web APIs.',
      color: '#f97316',
      iconName: 'Layout',
      tags: ['Semantic Tags', 'DOM Hierarchy', 'Accessibility', 'SEO Basics', 'Forms'],
      codeSnippet: {
        language: 'html',
        code: `<!-- Semantic Student Profile Component -->
<article class="student-card" itemscope itemtype="https://schema.org/Person">
  <header>
    <h2 itemprop="name">Aditi Paul</h2>
    <p itemprop="jobTitle">BCA Student & Aspiring Developer</p>
  </header>
  <div class="skills-badge" itemprop="knowsAbout">C, Python, HTML5</div>
</article>`
      }
    },
    {
      id: 'skill-css',
      name: 'CSS3 & Responsive Design',
      category: 'web',
      proficiency: 82,
      level: 'Intermediate',
      description: 'Creating mobile-first responsive layouts using Flexbox, CSS Grid, custom properties, animations, and modern utility frameworks.',
      color: '#38bdf8',
      iconName: 'Palette',
      tags: ['Flexbox', 'CSS Grid', 'Media Queries', 'Animations', 'Tailwind'],
    },
    {
      id: 'skill-js',
      name: 'JavaScript (ES6+)',
      category: 'web',
      proficiency: 75,
      level: 'Intermediate',
      description: 'DOM manipulation, asynchronous programming (Promises, async/await), event listeners, and interactive UI logic for modern applications.',
      color: '#eab308',
      iconName: 'Zap',
      tags: ['ES6+', 'DOM API', 'Async/Await', 'Fetch API', 'Local Storage'],
    },
    {
      id: 'skill-dsa',
      name: 'Data Structures & Algorithms',
      category: 'academic',
      proficiency: 78,
      level: 'Intermediate',
      description: 'Core concepts including Arrays, Linked Lists, Stacks, Queues, Binary Trees, Searching & Sorting algorithms with time/space complexity analysis.',
      color: '#a855f7',
      iconName: 'Binary',
      tags: ['Time Complexity', 'Recursion', 'Searching', 'Sorting', 'Trees'],
    },
    {
      id: 'skill-dbms',
      name: 'Database Management & SQL',
      category: 'academic',
      proficiency: 72,
      level: 'Intermediate',
      description: 'Relational database schema design, normalization, ER diagrams, writing structured SQL queries (JOINs, aggregations, subqueries).',
      color: '#ec4899',
      iconName: 'Database',
      tags: ['SQL Queries', 'Relational Schemas', 'Normalization', 'MySQL', 'CRUD'],
    },
    {
      id: 'skill-git',
      name: 'Git & Version Control',
      category: 'tools',
      proficiency: 80,
      level: 'Proficient',
      description: 'Branching strategies, commit workflows, merge conflict resolution, repository management on GitHub, and open-source collaboration.',
      color: '#f43f5e',
      iconName: 'GitBranch',
      tags: ['GitHub', 'Commits', 'Branching', 'Pull Requests', 'Markdown'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Student Record Management System in C',
      category: 'c',
      featured: true,
      date: '2024',
      badge: 'Core C Project',
      description: 'A modular console-based management software written in pure C using dynamic structs, binary file handling, and linked lists for tracking university student records.',
      longDescription: 'Developed as part of the academic curriculum at Swami Vivekananda University, this application allows teachers and administrators to perform fast record operations (Add, Search, Modify, Delete, Grade Calculation, and Sorting) with zero database overhead through custom binary file serialization.',
      features: [
        'Dynamic memory management with custom structs and pointer arithmetic',
        'Persistent file storage using binary read/write routines (fread/fwrite)',
        'O(log n) binary search on sorted index arrays',
        'Input validation and formatted tabular report generator'
      ],
      technologies: ['C Language', 'File I/O', 'Data Structures', 'GCC', 'Makefiles'],
      githubUrl: 'https://github.com/aditipaul-dev/student-management-system-c',
      demoUrl: 'https://github.com/aditipaul-dev/student-management-system-c#readme',
    },
    {
      id: 'proj-2',
      title: 'Automated Academic File & Grade Analyzer',
      category: 'python',
      featured: true,
      date: '2024',
      badge: 'Python Automation',
      description: 'A command-line tool built with Python to parse CSV/Excel grade sheets, compute statistical metrics, generate visual charts, and auto-organize academic directories.',
      longDescription: 'Created to solve real academic workflow bottlenecks. The tool watches incoming course downloads, categorizes lecture notes and assignments by subject, and processes test marks into concise visual summaries with automated email notifications.',
      features: [
        'Automated directory sorting based on extension and metadata',
        'Statistical analysis (Mean, Median, Standard Deviation, Percentiles)',
        'Exporting reports to clean HTML and formatted CSV tables',
        'Robust exception handling and customizable YAML configuration'
      ],
      technologies: ['Python 3', 'File System API', 'Data Parsing', 'CLI', 'Matplotlib'],
      githubUrl: 'https://github.com/aditipaul-dev/python-academic-analyzer',
      demoUrl: 'https://github.com/aditipaul-dev/python-academic-analyzer#demo',
    },
    {
      id: 'proj-3',
      title: 'Personal Developer Portfolio & Showcase',
      category: 'web',
      featured: true,
      date: '2025',
      badge: 'Web Application',
      description: 'A modern, responsive portfolio website showcasing technical skills, academic journey, interactive code snippets, and live customization features.',
      longDescription: 'Designed with clean modern aesthetics, glassmorphism cards, glowing purple/cyan accents, and high-contrast typography. Features interactive skill sandboxes, dynamic project filters, live in-browser resume generation, and a reactive contact channel.',
      features: [
        'Glassmorphism UI with responsive dark developer theme',
        'Interactive skill cards with syntax-highlighted code previews',
        'Live customization mode allowing instant profile & data updates',
        'Integrated printable resume generator and instant contact modal'
      ],
      technologies: ['HTML5', 'CSS3 / Tailwind', 'JavaScript', 'Responsive UI', 'Motion'],
      githubUrl: 'https://github.com/aditipaul-dev/aditi-paul-portfolio',
      demoUrl: '#',
    },
    {
      id: 'proj-4',
      title: 'Interactive CS Quiz & Flashcard Hub',
      category: 'web',
      featured: false,
      date: '2024',
      badge: 'Interactive Web',
      description: 'An interactive web-based study portal for BCA students to practice C programming trivia, data structure MCQs, and algorithms with timed tests.',
      longDescription: 'An interactive single-page web app that provides timed quizzes with instant feedback, explanation tabs, score tracking using browser LocalStorage, and difficulty filters.',
      features: [
        '100+ curated Computer Science & C programming questions',
        'Real-time timer, progress indicator, and instantaneous score review',
        'Local storage persistence for high scores and quiz streaks',
        'Dark mode optimized for late-night study sessions'
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'LocalStorage API'],
      githubUrl: 'https://github.com/aditipaul-dev/cs-quiz-hub',
      demoUrl: 'https://github.com/aditipaul-dev/cs-quiz-hub#preview',
    },
    {
      id: 'proj-5',
      title: 'Console Banking & Transaction Engine in C',
      category: 'c',
      featured: false,
      date: '2024',
      badge: 'Academic Project',
      description: 'A secure console simulation for multi-account banking operations, pin authentication, transaction ledgers, and interest calculation.',
      longDescription: 'Built as a semester project demonstrating modular C architecture, encrypted pin storage algorithms, transaction history linked lists, and automated audit logging.',
      features: [
        'Multi-account balance management and transfer simulator',
        'Password masking and secure authentication checks',
        'Transaction audit history saved to permanent data files',
        'Formatted ASCII receipts and account statement generation'
      ],
      technologies: ['C Language', 'Algorithms', 'Security Basics', 'File Management'],
      githubUrl: 'https://github.com/aditipaul-dev/c-banking-engine',
      demoUrl: 'https://github.com/aditipaul-dev/c-banking-engine#readme',
    },
    {
      id: 'proj-6',
      title: 'Python Weather & Air Quality CLI Dashboard',
      category: 'python',
      featured: false,
      date: '2024',
      badge: 'API & Scripting',
      description: 'A lightweight Python CLI tool fetching real-time weather forecasts, humidity, and air quality indices for Barrackpore and global cities.',
      longDescription: 'Demonstrates Python requests handling, JSON deserialization, ANSI color output formatting, and command-line argument parsing with argparse.',
      features: [
        'Real-time weather data retrieval via REST APIs',
        'Clean ASCII table outputs with colored temperature indicators',
        '5-day meteorological trend predictions and summary cards'
      ],
      technologies: ['Python 3', 'REST API', 'JSON Parsing', 'CLI Utilities'],
      githubUrl: 'https://github.com/aditipaul-dev/python-weather-cli',
      demoUrl: 'https://github.com/aditipaul-dev/python-weather-cli#preview',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'BCA (Bachelor of Computer Applications)',
      field: 'Computer Science & Software Development',
      institution: 'Swami Vivekananda University (SVU)',
      location: 'Barrackpore, Kolkata, West Bengal',
      year: '2023 – 2026 (Expected)',
      duration: '3 Years Full-Time Degree',
      current: true,
      score: '2nd Year (Ongoing) — First Class Standing',
      highlights: [
        'Ranked among top academic performers in core Computer Science fundamentals',
        'Active member of SVU Tech Club and Coding Society',
        'Hands-on laboratory excellence in C Programming, Data Structures, and Python'
      ],
      coursework: [
        'Programming with C & Data Structures',
        'Object-Oriented Programming (Python / C++)',
        'Database Management Systems (DBMS) & SQL',
        'Computer Organization & Architecture',
        'Operating Systems & Linux Basics',
        'Discrete Mathematics & Numerical Methods',
        'Web Technologies & Internet Programming'
      ]
    },
    {
      id: 'edu-2',
      degree: 'Higher Secondary Examination (Class XII)',
      field: 'Pure Science (Computer Application / Physics / Chemistry / Math)',
      institution: 'West Bengal Council of Higher Secondary Education (WBCHSE)',
      location: 'Barrackpore, West Bengal',
      year: '2021 – 2023',
      duration: '2 Years',
      current: false,
      score: 'Completed with Distinction',
      highlights: [
        'Developed early passion for computer science and logical problem solving',
        'Scored high grades in Computer Applications and Mathematics',
        'Participated in school science exhibitions and IT quizzes'
      ],
      coursework: [
        'Computer Applications & Fundamentals',
        'Mathematics & Statistics',
        'Physics & Logical Systems',
        'English & Communication'
      ]
    },
    {
      id: 'edu-3',
      degree: 'Secondary School Examination (Class X)',
      field: 'General Academics',
      institution: 'West Bengal Board of Secondary Education (WBBSE)',
      location: 'Barrackpore, West Bengal',
      year: '2021',
      duration: 'High School',
      current: false,
      score: 'First Division with Honors',
      highlights: [
        'Consistent academic track record in mathematics and sciences',
        'Elected class representative and participant in co-curricular debates'
      ],
      coursework: [
        'Mathematics & Geometry',
        'Physical Sciences',
        'Life Sciences',
        'Social Studies & Languages'
      ]
    }
  ],
  achievements: [
    {
      id: 'ach-1',
      title: 'Python Programming Essentials Certificate',
      issuer: 'Cisco Networking Academy / Python Institute',
      date: 'October 2024',
      type: 'certification',
      description: 'Comprehensive certification covering data structures, object-oriented concepts, exception handling, and standard library modules.',
      credentialUrl: 'https://example.com/certificate/python-essentials-aditi',
      badgeText: 'Verified Certificate'
    },
    {
      id: 'ach-2',
      title: 'Hands-on Workshop on Advanced C & Data Structures',
      issuer: 'Swami Vivekananda University (SVU) Tech Society',
      date: 'August 2024',
      type: 'workshop',
      description: 'Intensive 3-day university workshop focused on memory debugging, pointer algorithms, binary tree traversals, and dynamic memory safety.',
      badgeText: 'SVU Workshop'
    },
    {
      id: 'ach-3',
      title: 'Inter-College Code Sprint Hackathon Participant',
      issuer: 'SVU Annual TechFest / Barrackpore Tech League',
      date: 'November 2024',
      type: 'hackathon',
      description: 'Collaborated in a team of 3 to prototype a rapid academic resource sharing system in under 24 hours.',
      badgeText: 'Hackathon Finalist'
    },
    {
      id: 'ach-4',
      title: 'Introduction to Modern Web Development & HTML5',
      issuer: 'freeCodeCamp / Web Standards Project',
      date: 'July 2024',
      type: 'certification',
      description: 'Mastered semantic HTML5 layout structures, responsive web design principles, accessibility tags, and CSS Grid.',
      badgeText: 'Web Certified'
    },
    {
      id: 'ach-5',
      title: 'Academic Excellence in 1st Year BCA',
      issuer: 'Swami Vivekananda University (SVU)',
      date: 'June 2024',
      type: 'academic',
      description: 'Awarded commendation for top GPA performance in First Year BCA examinations and laboratory assessments.',
      badgeText: 'Top Academic Honor'
    }
  ]
};
