// All content is synced directly with Lalli Sree S's resume.
export const profile = {
  name: 'LALLI SREE S',
  displayName: 'Lalli Sree S',
  title: 'MERN STACK DEVELOPER',
  email: 'lallisree5@gmail.com',
  phone: '9489131570',
  location: 'Chennai, K.K. Nagar',
  github: 'https://github.com/lallisree',
  githubHandle: 'github.com/lallisree',
  linkedin: 'https://www.linkedin.com/in/lalli-sree-s-a2a5b4341/',
  resume: '/Lalli_Sree_Resume.pdf',
  photo: '/profile.jpg',
  summary:
    'Aspiring Full Stack Developer with a strong foundation in MERN stack technologies (MongoDB, Express.js, React.js, and Node.js). Passionate about problem-solving, learning new technologies, and creating efficient software solutions. Seeking an opportunity to apply my technical skills and grow professionally in a dynamic IT environment.',
}

export const skills = [
  {
    group: 'Web',
    tag: 'Core Web Stack',
    items: [
      {
        name: 'HTML5',
        role: 'Semantic Markup & Structure',
        detail: 'Used across Arogyam Healthy Food, TripMate, and Portfolio Website for clean semantic layouts and accessible structure.',
      },
      {
        name: 'CSS3',
        role: 'Styling & Modern Layouts',
        detail: 'Applied in TripMate and Portfolio Website for custom styling, visual hierarchy, and responsive page presentation.',
      },
      {
        name: 'Tailwind CSS 4',
        role: 'Utility-First Styling',
        detail: 'Modern utility-first CSS workflow for rapid, consistent UI design systems and responsive breakpoints.',
      },
      {
        name: 'JavaScript (ES6+)',
        role: 'Interactive Frontend & Logic',
        detail: 'Powers dynamic UI interactions, travel budget calculation in TripMate, and modern ES6+ application logic.',
      },
      {
        name: 'React (Vite)',
        role: 'Component-Based UI',
        detail: 'Used to build fast, modular interfaces including the Arogyam Healthy Food e-commerce experience and SPA workflows.',
      },
    ],
  },
  {
    group: 'Frontend Development',
    tag: 'Layout & Responsiveness',
    items: [
      {
        name: 'Responsive Web Design',
        role: 'Multi-Device Adaptation',
        detail: 'Ensures smooth shopping, trip planning, and browsing experiences across mobile, tablet, and desktop screens.',
      },
      {
        name: 'CSS Grid',
        role: 'Two-Dimensional Layouts',
        detail: 'Structures product catalogs, category showcases, and editorial portfolio sections cleanly.',
      },
      {
        name: 'Flexbox',
        role: 'Flexible Alignment',
        detail: 'Aligns navigation bars, card headers, action rows, and responsive UI components effortlessly.',
      },
    ],
  },
  {
    group: 'Backend Development',
    tag: 'Server & APIs',
    items: [
      {
        name: 'Node.js',
        role: 'JavaScript Runtime',
        detail: 'Server-side runtime learned and practiced during MERN Stack Full Stack Development Training at SLA Institute.',
      },
      {
        name: 'Express.js',
        role: 'REST API Framework',
        detail: 'Builds structured backend routes, middleware pipelines, and server endpoints for full-stack MERN applications.',
      },
      {
        name: 'CORS',
        role: 'Cross-Origin Security',
        detail: 'Configures secure cross-origin resource sharing between React frontends and Express APIs.',
      },
      {
        name: 'JSON',
        role: 'Data Interchange',
        detail: 'Handles structured request/response payloads, configuration files, and API data serialization.',
      },
      {
        name: 'File System (fs)',
        role: 'Node File Operations',
        detail: 'Reads, writes, and manages files on the server using Node.js built-in fs module.',
      },
      {
        name: 'Path',
        role: 'Cross-Platform Paths',
        detail: 'Resolves and normalizes file and directory paths reliably across operating systems in Node.js.',
      },
      {
        name: 'JWT',
        role: 'Token Authentication',
        detail: 'Implements stateless JSON Web Token authentication and protected route authorization.',
      },
    ],
  },
  {
    group: 'Database Management',
    tag: 'Data Persistence',
    items: [
      {
        name: 'MongoDB',
        role: 'NoSQL Document Database',
        detail: 'Core database in the MERN stack for storing flexible document schemas and querying application data.',
      },
      {
        name: 'MySQL',
        role: 'Relational SQL Database',
        detail: 'Structured relational database management, table design, and SQL querying fundamentals.',
      },
    ],
  },
  {
    group: 'Tools',
    tag: 'Workflow & Testing',
    items: [
      {
        name: 'VS Code',
        role: 'Code Editor',
        detail: 'Primary development environment for writing, debugging, and organizing full-stack projects.',
      },
      {
        name: 'Antigravity',
        role: 'AI Coding Workspace',
        detail: 'Used for modern agentic development workflows, rapid iteration, and building polished web applications.',
      },
      {
        name: 'Canva',
        role: 'Visual & UI Design',
        detail: 'Creates clean visual assets, layouts, and presentation graphics to complement web interfaces.',
      },
      {
        name: 'Git',
        role: 'Version Control',
        detail: 'Tracks code history, manages branches, and maintains clean project commits.',
      },
      {
        name: 'GitHub',
        role: 'Code Hosting & Portfolio',
        detail: 'Hosts repositories and showcases development work at github.com/lallisree.',
      },
      {
        name: 'Postman',
        role: 'API Testing',
        detail: 'Tests REST endpoints, inspects JSON responses, and verifies JWT-protected backend routes.',
      },
    ],
  },
]

export const projects = [
  {
    id: 'arogyam',
    title: 'Arogyam Healthy Food',
    subtitle: 'Responsive E-Commerce Website',
    tech: ['HTML5', 'CSS', 'JavaScript', 'React'],
    desc: 'Developed a responsive e-commerce website focused on healthy food products, including millet foods, seeds, health mixes, and healthy snacks. Designed a user-friendly interface to showcase products, categories, and product details, providing a smooth shopping experience across different devices.',
    highlights: [
      'Product categories: millet foods, seeds, health mixes, and healthy snacks',
      'Dedicated product showcase, category browsing, and product detail views',
      'Responsive UI built for smooth shopping across mobile and desktop devices',
    ],
    live: '',
    repo: '',
    palette: ['#e8dcc3', '#6e5440', '#d4622a'],
    previewType: 'arogyam',
  },
  {
    id: 'tripmate',
    title: 'TripMate – Travel Planning Website',
    subtitle: 'Destinations & Budget Planner',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Developed a travel planning website that helps users explore destinations, plan trips, and calculate travel budgets. Designed a user-friendly interface with dedicated sections for destinations, trip planning, special offers, and user registration. Focused on creating an organized and responsive travel website to enhance the user experience.',
    highlights: [
      'Interactive travel budget calculator and trip planning flow',
      'Dedicated sections for destinations, special offers, and user registration',
      'Organized, responsive interface crafted for clear travel exploration',
    ],
    live: '',
    repo: '',
    palette: ['#d9cdb8', '#1b1917', '#d4622a'],
    previewType: 'tripmate',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    subtitle: 'Personal Developer Showcase',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    desc: 'Designed and developed a personal portfolio website to showcase my profile, skills, projects, and contact details. Built a clean and responsive layout with easy navigation to present my work effectively across different devices.',
    highlights: [
      'Structured presentation of profile, technical skills, projects, and contact info',
      'Clean responsive layout adaptable across screen sizes',
      'Easy chapter-based click navigation for effortless exploration',
    ],
    live: '',
    repo: '',
    palette: ['#6e5440', '#f2eee6', '#e8a06f'],
    previewType: 'portfolio',
  },
]

export const education = [
  {
    title: 'B.Sc. Computer Science',
    place: 'Sacred Heart College (Autonomous)',
    affiliation: 'Affiliated to Thiruvalluvar University',
    meta: 'Expected Graduation: 2026',
    years: '2023 – 2026',
    score: '80.6%',
    focus: 'Core computer science foundations, programming fundamentals, data structures, databases, and full-stack web project development.',
  },
  {
    title: 'Higher Secondary (HSC)',
    place: 'Government Higher Secondary School, Kasinayakkanpatti',
    affiliation: 'State Board Higher Secondary',
    meta: '2021 – 2023',
    years: '2021 – 2023',
    score: '76%',
    focus: 'Higher secondary academic foundation leading into undergraduate Computer Science studies.',
  },
]

export const certifications = [
  {
    title: 'MERN Stack Full Stack Development Training',
    org: 'SLA Institute',
    badge: 'Grade A',
    text: 'Successfully completed MERN Stack Full Stack Development Training at SLA Institute with Grade A, gaining practical knowledge of MongoDB, Express.js, React.js, and Node.js.',
    topics: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'JWT Auth'],
  },
  {
    title: 'Technical Pre-Placement Training',
    org: 'Participation Certificate',
    badge: 'Certificate',
    text: 'Participation in Technical Pre-Placement Training: Programming Fundamentals, DSA & OOPs, Front-End Technologies, Database Management & Backend Development, and Project Implementation.',
    topics: [
      'Programming Fundamentals',
      'DSA & OOPs',
      'Front-End Technologies',
      'Database Management',
      'Backend Development',
      'Project Implementation',
    ],
  },
]

export const nav = [
  { id: 'home', label: 'Home', num: '00', dark: false },
  { id: 'about', label: 'About', num: '01', dark: true },
  { id: 'skills', label: 'Skills', num: '02', dark: false },
  { id: 'projects', label: 'Projects', num: '03', dark: false },
  { id: 'education', label: 'Education', num: '04', dark: false },
  { id: 'certifications', label: 'Certificates', num: '05', dark: false },
  { id: 'contact', label: 'Contact', num: '06', dark: true },
]
