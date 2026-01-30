import { Project, Service, Experience, Certification, Achievement } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'SnapRecipe - AI-Based Photo to Recipe Web App',
    category: 'Exploration',
    tags: ['AI', 'Gemini API'],
    studio: 'Personal Project',
    image: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'Snapchat Link to Video Downloader Bot',
    category: 'Real Project',
    tags: ['Python', 'Bot'],
    studio: 'Telegram Integration',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'DayWise - Daily Productivity and Task Management',
    category: 'Exploration',
    tags: ['Productivity', 'UI'],
    studio: 'Personal Project',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'TipEase - Bill Splitting Made Easy',
    category: 'Real Project',
    tags: ['Fintech', 'Web App'],
    studio: 'Frontend Dev',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'FRONT-END DEV',
    description: 'Building responsive and accessible web interfaces using React.js, JavaScript, and modern HTML/CSS.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '2',
    title: 'AI INTEGRATION',
    description: 'Developing AI-driven applications leveraging Gemini API and advanced image recognition technologies.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '3',
    title: 'CLOUD SOLUTIONS',
    description: 'Implementing cloud-based architectures with AWS and automated deployment workflows.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: '4',
    title: 'OTHER SKILLS',
    description: 'C, C++, Vite, React.js, Data Structures, MySQL, Vibe Coding, Python, SQL, JavaScript, HTML/CSS, Git, AWS, Linux, APIs.',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Ministry of Education (MyGov)',
    role: 'Campus Ambassador',
    period: 'Nov 2025 - Present',
    isCurrent: true
  },
  {
    id: '2',
    company: 'InAmigos Foundation',
    role: 'Front-End Developer & AI Content Writer Intern',
    period: 'Jan 2026',
    isCurrent: false
  },
  {
    id: '3',
    company: 'Electronic Arts (EA)',
    role: 'Software Engineering Simulation Intern',
    period: 'Jan 2026',
    isCurrent: false
  },
  {
    id: '4',
    company: 'Microsoft Student Community',
    role: 'Events Team Member',
    period: 'Sep 2025 - Dec 2025',
    isCurrent: false
  }
];

export const CERTIFICATIONS: Certification[] = [
  { id: '1', title: 'AWS Technical Essentials', issuer: 'Amazon Web Services' },
  { id: '2', title: 'AI App Development with Microsoft Foundry SDK', issuer: 'Microsoft' },
  { id: '3', title: 'Front-End Development', issuer: 'Meta/Coursera' },
  { id: '4', title: 'HackerRank CSS & SQL Certifications', issuer: 'HackerRank' },
  { id: '5', title: 'NASA Sustainable Earth Science AI Application', issuer: 'NASA' },
  { id: '6', title: 'Web Technologies and Front-End Developer Course', issuer: 'Infosys Springboard' },
  { id: '7', title: 'IBM Skill Build', issuer: 'IBM' }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'Analytics Hackathon Winner', detail: 'Awarded for developing an optimized data visualization engine.' },
  { id: '2', title: 'INMO National Top 1%', detail: 'Indian National Mathematical Olympiad qualifier.', year: '2023, 2024, 2025' },
  { id: '3', title: 'INPO National Top 1%', detail: 'Indian National Physics Olympiad - top percentile performance.', year: '2023' },
  { id: '4', title: 'IOQM National Level Qualifier', detail: 'Qualified for the Indian Olympiad Qualifier in Mathematics.' }
];