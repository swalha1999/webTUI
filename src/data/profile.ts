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
    languages: string[]
    frameworks: string[]
    tools: string[]
    platforms: string[]
  }
  techStack: { name: string; level: number }[]
}

const profile: Profile = {
  name: 'Mohammad Swalha',
  username: 'swalha',
  title: 'Software Engineer',
  bio: 'Motivated software engineer with experience in full-stack development, systems programming, and cloud infrastructure. Passionate about building tools that developers love.',
  location: 'Israel',
  education: 'B.Sc. Computer Science, University of Haifa',
  email: 'mohamd514.m@gmail.com',

  links: [
    { label: 'GitHub', url: 'https://github.com/swalha1999', icon: '  ' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/swalha1999', icon: '  ' },
    { label: 'Email', url: 'mailto:mohamd514.m@gmail.com', icon: '  ' },
    { label: 'CV', url: 'https://docs.google.com/document/d/1mKQ2ki2xilXIz6UJKz_0C6EPwN0Df7XAj0-dSZxGWCc', icon: '  ' },
  ],

  experience: [
    {
      company: 'Google',
      role: 'Software Engineering Intern',
      period: '2022',
      description: 'Worked on internal tooling at Google Tel Aviv office.',
    },
    {
      company: 'FIRST Robotics',
      role: 'Mentor',
      period: '2015 - Present',
      description: 'Mentoring teams in the FIRST Robotics Competition.',
    },
    {
      company: 'University of Haifa',
      role: 'B.Sc. Computer Science',
      period: '2019 - 2023',
      description: 'Computer Science degree with GPA 83.',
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
    languages: ['TypeScript', 'JavaScript', 'Python', 'Go', 'C/C++', 'Java'],
    frameworks: ['React', 'Angular', 'Node.js', 'Express'],
    tools: ['Git', 'Docker', 'Kubernetes', 'Webpack', 'Vite'],
    platforms: ['Linux', 'AWS', 'GCP', 'GitHub Actions'],
  },

  techStack: [
    { name: 'TypeScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Go', level: 80 },
    { name: 'Python', level: 85 },
    { name: 'Docker/K8s', level: 75 },
    { name: 'C/C++', level: 70 },
  ],
}

export default profile
