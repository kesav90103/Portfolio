/**
 * portfolio.js — SINGLE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────────────────────
 * ALL portfolio content lives here. To update any section of the site,
 * edit this file only. No other file needs to change for content updates.
 *
 * Data flow:  portfolio.js  →  API  →  Store  →  Components  →  DOM
 * ─────────────────────────────────────────────────────────────────────────────
 */

window.Portfolio = window.Portfolio || {};

window.Portfolio.data = {

  // ─── Personal / Meta ──────────────────────────────────────────────────────
  meta: {
    name:      'Chennakesava Naidu Bandaru',
    shortName: 'Kesav',
    initials:  'CKN',
    role:      'Computer Engineering Student | Python Developer | IT Enthusiast',
    email:     'kesav90103@gmail.com',
    github:    'https://github.com/kesav90103',
    linkedin:  'https://www.linkedin.com/in/chennakesava-naidu-bandaru-aa9226317',
    status:    'Open to opportunities & collaborations',
  },

  // ─── Navigation ───────────────────────────────────────────────────────────
  nav: [
    { label: 'About',     href: '#about'     },
    { label: 'Education', href: '#education' },
    { label: 'Skills',    href: '#skills'    },
    { label: 'Projects',  href: '#projects'  },
    { label: 'Journey',   href: '#journey'   },
    { label: 'Demo',      href: '#demo'      },
    { label: 'Contact',   href: '#contact'   },
  ],

  // ─── Hero Section ─────────────────────────────────────────────────────────
  hero: {
    greeting: "Hey, I'm",
    taglines: [
      'Computer Engineering Student',
      'Python Developer',
      'Backend Enthusiast',
      'IT Explorer',
    ],
    intro: 'A curious builder at the intersection of software, networks, and emerging tech — crafting real-world tools while learning every step of the way.',
    cta: {
      primary:   { text: 'View Projects', href: '#projects' },
      secondary: { text: 'Get in Touch',  href: '#contact'  },
    },
  },

  // ─── About Section ────────────────────────────────────────────────────────
  about: {
    summary: "I'm a Diploma in Computer Engineering student with a strong passion for building things that work — from backend APIs to network tools and mobile apps.",
    paragraphs: [
      "My interests span across <strong>software development</strong>, <strong>backend systems</strong>, and <strong>web technologies</strong>. I enjoy working with databases, exploring <strong>Android development</strong>, and understanding <strong>cybersecurity</strong> principles at the system level.",
      "I believe the best way to learn is to build. Each project I take on pushes me to read more, experiment more, and understand how real systems are designed. I'm constantly picking up new tools and frameworks — and I document that journey in my work.",
    ],
    stats: [
      { number: '3+',   label: 'Projects Built'       },
      { number: '15+',  label: 'Technologies Used'    },
      { number: '2027', label: 'Expected Graduation'  },
    ],
    tags: ['Python', 'FastAPI', 'React', 'Kotlin', 'MySQL', 'Git'],
  },

  // ─── Education ────────────────────────────────────────────────────────────
  education: [
    {
      id:           'diploma',
      degree:       'Diploma in Computer Engineering',
      institution:  'Andhra Polytechnic, Kakinada',
      period:       '2024 – 2027',
      status:       'active',
      statusLabel:  'In Progress',
      description:  'Pursuing a comprehensive diploma covering computer architecture, programming paradigms, networking, database systems, and software engineering principles.',
      result:       '89%',
      resultLabel:  'Diploma Studies',
    },
    {
      id:           'school',
      degree:       'Secondary School Certificate (SSC)',
      institution:  'Siva Sivani Public School',
      period:       'Completed 2024',
      status:       'done',
      statusLabel:  'Completed',
      description:  'Completed secondary education with a strong academic foundation and early interest in computers, mathematics, and science.',
      result:       '85%',
      resultLabel:  'Secondary School',
    },
  ],

  // ─── Skills ───────────────────────────────────────────────────────────────
  skills: [
    {
      category: 'Languages',
      icon:     '⟨/⟩',
      variant:  'default',
      items:    ['Python', 'Java', 'C', 'Kotlin', 'JavaScript', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: 'Frameworks & Libraries',
      icon:     '⬡',
      variant:  'accent',
      items:    ['FastAPI', 'React 19', 'Tauri v2', 'REST APIs', 'WebSockets', 'Data Structures (C)'],
    },
    {
      category: 'Databases',
      icon:     '🗄',
      variant:  'blue',
      items:    ['MySQL', 'SQLite', 'SQL', 'SQLAlchemy'],
    },
    {
      category: 'Mobile & Design',
      icon:     '📱',
      variant:  'purple',
      items:    ['Android Studio', 'Kotlin', 'Figma'],
    },
    {
      category: 'Tools & Platforms',
      icon:     '🛠',
      variant:  'green',
      items:    ['Git', 'GitHub', 'VS Code', 'Antigravity', 'PyInstaller', 'Vite', 'uv'],
    },
    {
      category: 'Concepts',
      icon:     '🔐',
      variant:  'red',
      items:    ['Networking', 'Cybersecurity Fundamentals', 'Backend Systems'],
    },
  ],

  // ─── Projects ─────────────────────────────────────────────────────────────
  projects: [
    {
      id:          'smart-lab',
      number:      '01',
      title:       'Smart Lab Management System (SLMS)',
      status:      'done',
      statusLabel: 'Completed',
      description: 'An enterprise-grade laboratory orchestration and real-time hardware telemetry platform built for academic and institutional computer labs. SLMS runs as a Windows Service on the host machine, streams live CPU, RAM, disk, process, and software inventory data from 1–100+ student workstations, and delivers a native Tauri v2 desktop dashboard with Windows Action Center toast notifications — all over a local network with zero cloud dependency.',
      tech:        ['Python', 'FastAPI', 'Tauri v2', 'React 19', 'Vite', 'WebSockets', 'SQLite', 'JWT', 'PyInstaller', 'Inno Setup'],
      highlights: [
        'FastAPI Windows Service (port 18080) with SQLite WAL — auto-restarts within 5s on failure via SCM recovery',
        'Tauri v2 native desktop dashboard (~25–40 MB RAM) with System Tray integration and real-time lab matrix grid',
        'Python Client Agent with DPAPI machine cryptography, durable SQLite outbox (zero data loss on network drops)',
        'JWT-secured REST API + WebSocket streams: CPU, RAM, disk, GPU, process & software inventory every 5 seconds',
        'Silent mass-deployment installer — push to 50+ PCs via a single command with /VERYSILENT flag',
        'Student Notifier (SLMS_Notifier.exe) for broadcast announcements and exam countdown timers on student desktops',
        'Full test suite: pytest for backend & client agent, Vitest for React 19 components',
      ],
      glowVariant: '',
      github:      'https://github.com/kesav90103/SLMS',
      demo:        null,
    },
    {
      id:          'port-detection',
      number:      '02',
      title:       'Python Port Detection Tool',
      status:      'done',
      statusLabel: 'Completed',
      description: 'A network reconnaissance tool built in Python that scans target hosts for open ports, retrieves service banners, and aggregates network information. Includes Groq API integration for intelligent result summarization.',
      tech:        ['Python', 'Networking', 'Groq API', 'Sockets'],
      highlights: [
        'Scans websites and IPs for open ports and services',
        'Retrieves and displays network-level metadata',
        'Groq API integration for AI-powered result interpretation',
      ],
      glowVariant: 'blue',
      github:      'https://github.com/kesav90103',
      demo:        null,
    },
    {
      id:          'numberpulse',
      number:      '03',
      title:       'NumberPulse AI',
      status:      'active',
      statusLabel: 'In Progress',
      description: 'A personal exploration project investigating statistical pattern analysis and probability modeling on numerical datasets. The goal is to understand how models detect and reason about patterns in structured numeric sequences.',
      tech:        ['Python', 'Statistics', 'Probability Models', 'Data Analysis'],
      highlights: [
        'Exploration of numerical pattern detection algorithms',
        'Probability model experimentation and analysis',
        'Personal research project — actively learning and iterating',
      ],
      glowVariant: 'purple',
      github:      'https://github.com/kesav90103',
      demo:        null,
    },
  ],

  // ─── Journey / Timeline ───────────────────────────────────────────────────
  journey: [
    {
      icon:  '🏫',
      title: 'Secondary Schooling',
      body:  'Built strong foundations in mathematics and science at Siva Sivani Public School. Graduated with 85% — first encounters with computers sparked a deeper curiosity about how software works.',
    },
    {
      icon:  '📚',
      title: 'Diploma in Computer Engineering Begins',
      body:  'Enrolled at Andhra Polytechnic, Kakinada. Dived into C, data structures, networking basics, and database design. Started understanding how computers actually communicate.',
    },
    {
      icon:  '🐍',
      title: 'Python & Backend Development',
      body:  'Learned Python seriously — from scripting to building FastAPI backends, working with WebSockets, and designing REST APIs. Discovered how the web works at the protocol level.',
    },
    {
      icon:  '⚙️',
      title: 'Smart Lab Management System (SLMS)',
      body:  'Built an enterprise-grade lab monitoring platform — a FastAPI Windows Service, a Tauri v2 native desktop dashboard, and a Python Client Agent with DPAPI cryptography and SQLite outbox buffering. First full end-to-end system spanning Windows Services, real-time WebSockets, JWT auth, and production deployment with Inno Setup installers for silent mass-rollout across 50+ PCs.',
    },
    {
      icon:  '🔍',
      title: 'Networking & Cybersecurity Exploration',
      body:  'Built the Python Port Detection tool to explore how network scanning works. Integrated the Groq API for intelligent output analysis — first venture into AI tool integration.',
    },
    {
      icon:  '🚀',
      title: 'Now: Expanding Horizons',
      body:  'Actively working on NumberPulse AI, exploring Android development with Kotlin, and deepening knowledge of system design and software architecture. Expected graduation: 2027.',
    },
  ],

  // ─── Interests ────────────────────────────────────────────────────────────
  interests: [
    { icon: '🖥️', title: 'Backend Systems',      body: 'Fascinated by how APIs, servers, and databases work together to serve millions of requests reliably.' },
    { icon: '🌐', title: 'Web Technologies',      body: 'Building fast, modern interfaces with React and powering them with well-designed REST and WebSocket backends.' },
    { icon: '🔐', title: 'Cybersecurity',         body: 'Understanding how systems can be probed and protected — from port scanning to secure API design.' },
    { icon: '📱', title: 'Android Development',   body: 'Building native Android apps with Kotlin and Android Studio, exploring mobile-first user experiences.' },
    { icon: '🤖', title: 'AI & Data',             body: 'Exploring how AI APIs and statistical models can be applied to practical tools and real-world analysis.' },
    { icon: '🛠️', title: 'Building & Tinkering', body: 'The best learning happens by doing. I enjoy picking up new tools, breaking things, and figuring out how they work.' },
  ],

};
