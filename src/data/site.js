export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'exploring', label: 'Exploring' },
  { id: 'contact', label: 'Contact' },
]

export const site = {
  brand: 'EmOn',
  name: 'Md. Aktaruzzman Emon',
  initials: 'Em',
  role: 'CSE Student | Developer | Aspiring AI & Cybersecurity Engineer',
  headline:
    'University of Asia Pacific · Systems & Software Development · AI & Defensive Security Focus',
  heroTagline:
    '3rd year Computer Science & Engineering student at the University of Asia Pacific. Building practical software with a strong foundation in C++, Python, database systems, and low-level engineering fundamentals.',
  resumeUrl: '#contact', // Can be replaced with actual /resume.pdf link

  identityCard: {
    command: 'cat dev-profile.json',
    terminalUser: 'emon@uap-cse',
    currentStatus: '3rd Year • 1st Semester',
    started: '2024 (CSE)',
    university: 'University of Asia Pacific',
    degree: 'B.Sc. in Computer Science & Engineering',
    focusAreas: [
      'Software Engineering',
      'Systems Programming & C++',
      'Defensive Cybersecurity',
      'Problem Solving & DSA',
      'Database Architecture',
    ],
    languages: ['C', 'C++', 'Java', 'Python', 'SQL'],
    tools: ['Git', 'GitHub', 'Linux', 'GitHub Actions', 'CMake'],
    security: ['Nmap', 'Wireshark', 'Packet Analysis'],
    currentGoal: 'Building reliable projects & preparing for software engineering internships.',
    liveStatus: 'Active & Building',
  },

  about: {
    title: 'Mindset & Approach',
    description:
      'I believe great engineers master core principles before frameworks — understanding memory, operating systems, clean architecture, and defensive programming.',
    paragraph:
      'As a CSE undergraduate at the University of Asia Pacific, I prioritize understanding how computers and software operate under the hood. In C and C++, I practice data structures and systems concepts. In Java and Python, I build structured OOP tools and exploratory applications. I value clear code, thorough documentation, and steady technical growth.',
    highlights: [
      {
        icon: 'Code2',
        title: 'Core Fundamentals',
        text: 'Mastering memory management, algorithmic efficiency, data structures, and modular design patterns.',
      },
      {
        icon: 'Shield',
        title: 'Defensive Security',
        text: 'Developing awareness of secure development principles, network protocols, and defensive security testing.',
      },
      {
        icon: 'Terminal',
        title: 'Practical Engineering',
        text: 'Writing structured repositories, relational database schemas, and maintainable software utilities.',
      },
      {
        icon: 'Target',
        title: 'Career Target',
        text: 'Systematically preparing for CSE internships and contributing to real-world engineering teams.',
      },
    ],
  },

  hobbies: [
    {
      icon: 'Binary',
      title: 'Algorithmic Problem Solving',
      description: 'Analyzing algorithm efficiency and solving graph, tree, and dynamic programming challenges in C++.',
      tag: 'DSA Practice',
    },
    {
      icon: 'Terminal',
      title: 'Linux & Terminal Workflows',
      description: 'Customizing shell environments, writing automation scripts, and exploring Unix command-line utilities.',
      tag: 'Systems',
    },
    {
      icon: 'BookOpen',
      title: 'CS & Tech Literature',
      description: 'Reading about operating system internals, memory safety developments, and AI security architectures.',
      tag: 'Continuous Learning',
    },
    {
      icon: 'Network',
      title: 'Network & Packet Labs',
      description: 'Experimenting with packet inspection using Wireshark and network mapping with Nmap in isolated testbeds.',
      tag: 'Hands-on Labs',
    },
  ],

  learning: [
    {
      title: 'Advanced DSA & C++ Optimization',
      status: 'Active Practice',
      description: 'Deepening proficiency in graph algorithms, advanced tree structures, memory layouts, and algorithmic time/space optimization in C++.',
      topics: ['Graphs & Trees', 'Dynamic Programming', 'Memory Layouts', 'C++ STL'],
    },
    {
      title: 'AI & Machine Learning Foundations',
      status: 'Exploring',
      description: 'Building strong foundational intuition in linear algebra, data processing, and basic neural network architectures in Python.',
      topics: ['Python Data Stack', 'Neural Network Basics', 'Model Evaluation', 'Math Foundations'],
    },
    {
      title: 'Defensive Security & Network Protocols',
      status: 'Building Foundations',
      description: 'Studying transport layer protocols, socket programming, vulnerability scanning fundamentals, and secure coding practices.',
      topics: ['TCP/IP & Sockets', 'Wireshark Analysis', 'Defensive Hardening', 'Web Security Basics'],
    },
    {
      title: 'Containerization & System Tooling',
      status: 'In Progress',
      description: 'Learning Docker container workflows, system services configuration on Linux, and basic CI/CD automation.',
      topics: ['Docker Containers', 'Linux Systemd', 'GitHub Actions', 'CMake'],
    },
  ],

  education: {
    university: 'University of Asia Pacific',
    shortName: 'UAP',
    degree: 'Bachelor of Science in Computer Science and Engineering (B.Sc. CSE)',
    period: '2024 – Present · 3rd Year, 1st Semester',
    status: 'Currently Enrolled',
    location: 'Dhaka, Bangladesh',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (Java/C++)',
      'Database Management Systems & SQL',
      'Computer Networks',
      'Operating Systems Concepts',
      'Software Engineering Principles',
    ],
    interests: [
      'Systems & Low-level Programming',
      'Defensive Cybersecurity & Lab Testing',
      'Database Architecture & Relational Design',
      'Algorithmic Problem Solving',
    ],
  },

  exploring: {
    label: 'EXPLORING',
    title: 'Areas I Want to Learn',
    description:
      'Exploring different areas of computer science to understand where I can create the most value and build stronger technical skills.',
    footerNote: 'These are areas I am currently interested in exploring and learning.',
    areas: [
      {
        id: 'ai',
        number: '01',
        title: 'Artificial Intelligence',
        description: 'Explore AI concepts, machine learning, and intelligent systems.',
        icon: 'Brain',
        tags: ['Machine Learning', 'Intelligent Systems', 'AI Concepts'],
      },
      {
        id: 'cybersecurity',
        number: '02',
        title: 'Cybersecurity',
        description: 'Learn about secure systems, network security, and practical cybersecurity.',
        icon: 'ShieldCheck',
        tags: ['Secure Systems', 'Network Security', 'Practical Security'],
      },
      {
        id: 'ai-apps',
        number: '03',
        title: 'AI-Powered Applications',
        description: 'Explore how AI can be used to build useful and intelligent software applications.',
        icon: 'Sparkles',
        tags: ['Applied AI', 'Intelligent Software', 'Software Applications'],
      },
      {
        id: 'secure-dev',
        number: '04',
        title: 'Secure Software Development',
        description: 'Learn how to design and develop software with security, reliability, and good engineering practices in mind.',
        icon: 'Lock',
        tags: ['Secure Architecture', 'Reliability', 'Good Practices'],
      },
    ],
  },

  contact: {
    email: 'mdaktaruzzman1156@gmail.com',
    github: 'https://github.com/md-aktaruzzman-emon',
    githubHandle: '@md-aktaruzzman-emon',
    linkedin: 'https://www.linkedin.com/in/mdaktaruzzmanemon/',
    linkedinHandle: '@mdaktaruzzmanemon',
    linkedinLabel: 'Connect on LinkedIn',
    location: 'Dhaka, Bangladesh',
    availability: 'Open for Internships & Collaborative Projects',
    cta:
      'Feel free to reach out for internship opportunities, study collaboration, or project feedback. Email is the fastest way to get in touch!',
  },

  footer: {
    tagline: 'Built with React, Tailwind CSS & Framer Motion · Designed for performance, clarity, and genuine developer identity.',
  },
}
