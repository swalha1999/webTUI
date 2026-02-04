export interface Experience {
  company: string
  role: string
  period: string
  description: string
}

export interface Project {
  name: string
  description: string
  url: string
  tech: string[]
}

export interface Profile {
  name: string
  username: string
  title: string
  bio: string
  location: string
  education: string
  email: string
  links: { label: string; url: string; icon: string }[]
  experience: Experience[]
  projects: Project[]
  skills: {
    languages: { name: string; level: number }[]
    frameworks: { name: string; level: number }[]
    tools: { name: string; level: number }[]
    platforms: { name: string; level: number }[]
  }
}

const profile: Profile = {
  name: 'Muhammad Swalha',
  username: 'swalha',
  title: 'Software Engineer',
  bio: 'Final-year Computer Science student at the University of Haifa with hands-on industry experience including a Software Engineering internship at Google. Skilled in building full-stack applications and AI-powered platforms. Passionate about creating innovative solutions and contributing to open-source projects.',
  location: 'Haifa, Israel',
  education: 'B.Sc. Computer Science, University of Haifa (Expected 2025)',
  email: 'mohamd514.m@gmail.com',

  links: [
    { label: 'GitHub', url: 'https://github.com/swalha1999', icon: '  ' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/swalha1999', icon: '  ' },
    { label: 'Email', url: 'mailto:mohamd514.m@gmail.com', icon: '  ' },
    { label: 'Website', url: 'https://swalha1999.com', icon: '  ' },
  ],

  experience: [
    {
      company: 'Google',
      role: 'Software Engineering Intern',
      period: 'Aug 2023 - Mar 2024',
      description: 'Developed a post sign-in security system using Java and proprietary web technologies to protect users from account lockouts—now serving hundreds of millions of users globally. Collaborated with UX/UI designers, Product Managers, and QA teams.',
    },
    {
      company: 'Estatemar.com',
      role: 'Full-Stack Developer',
      period: 'Sep 2024 - Present',
      description: 'Building an AI-powered real estate platform with verified data, professional agent dashboard, and dedicated mobile apps (iOS/Android). Implementing property valuation algorithms for data-driven decision making.',
    },
    {
      company: 'Lamha.ai',
      role: 'Founder & Full-Stack Developer',
      period: 'Jun 2024 - Sep 2024',
      description: 'Built an AI-powered workspace enabling users to generate diagrams, execute code, and create presentations through natural language. Implemented scalable full-stack architecture with multi-provider AI integration.',
    },
    {
      company: 'Azimh.com',
      role: 'Full-Stack Developer',
      period: 'Apr 2024 - Jun 2024',
      description: 'Built a full-stack wedding invitation management platform with Next.js 15, React 19, and PostgreSQL. Implemented automated WhatsApp messaging, real-time delivery tracking, and route optimization for 10,000+ users.',
    },
  ],

  projects: [
    {
      name: 'terminalMe',
      description: 'Web-based terminal portfolio with custom shell commands',
      url: 'https://github.com/swalha1999/terminalMe',
      tech: ['TypeScript', 'Webpack', 'SCSS'],
    },
    {
      name: 'webTUI',
      description: 'This site — a TUI-style dashboard portfolio built with React',
      url: 'https://github.com/swalha1999/webTUI',
      tech: ['React', 'TypeScript', 'Vite'],
    },
  ],

  skills: {
    languages: [
      { name: 'Java', level: 85 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'SQL', level: 80 },
    ],
    frameworks: [
      { name: 'React', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Node.js', level: 85 },
      { name: 'Tailwind CSS', level: 80 },
      { name: 'HTML/CSS', level: 90 },
    ],
    tools: [
      { name: 'Git', level: 90 },
      { name: 'WhatsApp API', level: 75 },
      { name: 'AI/LLM', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'WebSocket', level: 75 },
    ],
    platforms: [
      { name: 'PostgreSQL', level: 80 },
      { name: 'iOS Dev', level: 70 },
      { name: 'Android Dev', level: 70 },
    ],
  },
}

export default profile
