export const skillGroups = [
  {
    title: 'Programming Languages',
    tier: 'Core Proficiency',
    skills: [
      { name: 'C', level: 'Strong' },
      { name: 'C++', level: 'Strong' },
      { name: 'Java', level: 'Comfortable' },
      { name: 'Python', level: 'Comfortable' },
      { name: 'SQL', level: 'Comfortable' },
    ],
  },
  {
    title: 'Tools & DevOps',
    tier: 'Development Workflow',
    skills: [
      { name: 'Git & GitHub', level: 'Strong' },
      { name: 'Linux / Bash', level: 'Comfortable' },
      { name: 'GitHub Actions', level: 'Learning' },
      { name: 'CMake', level: 'Learning' },
      { name: 'VS Code', level: 'Daily Use' },
    ],
  },
  {
    title: 'Security & Networking',
    tier: 'Systems & Security',
    skills: [
      { name: 'Defensive Security', level: 'In Progress' },
      { name: 'Wireshark', level: 'Comfortable' },
      { name: 'Nmap', level: 'Comfortable' },
      { name: 'Network Fundamentals', level: 'Comfortable' },
    ],
  },
  {
    title: 'Computer Science Core',
    tier: 'Academic Focus',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Active Practice' },
      { name: 'Object-Oriented Programming', level: 'Strong' },
      { name: 'Database Systems (RDBMS)', level: 'Comfortable' },
      { name: 'Software Engineering', level: 'Comfortable' },
    ],
  },
]

export const skillTiers = [
  {
    label: 'Strong / Daily Use',
    color: 'accent',
    items: ['C', 'C++', 'Git & GitHub', 'OOP Concepts'],
  },
  {
    label: 'Comfortable',
    color: 'sky',
    items: ['Java', 'Python', 'SQL', 'Linux', 'Wireshark', 'Nmap', 'DBMS'],
  },
  {
    label: 'Currently Learning & In Progress',
    color: 'emerald',
    items: ['GitHub Actions', 'CMake', 'Defensive Cybersecurity', 'React', 'Tailwind CSS'],
  },
]
