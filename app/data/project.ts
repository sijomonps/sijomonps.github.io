export type Project = {
  id: string
  number: string
  title: string
  category: string
  description: string
  technologies: string[]
  image: string
  liveUrl: string
  githubUrl?: string
}

export const projects: Project[] = [
  {
    id: 'marian-research',
    number: '01',
    title: 'MarianResearch',
    category: 'FOR A COLLEGE',
    description:
      'Full-stack institutional research management platform streamlining paper submission, review, approval, and administration for 100+ faculty and scholars.',
    technologies: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Google Drive API'],
    image: '/projects/marianresearch.webp',
    liveUrl: 'https://research.mariancollege.org/',
  },
  {
    id: 'axess',
    number: '02',
    title: 'Axess',
    category: 'FREELANCE',
    description:
      'A renting platform that helps people discover and book gear for their needs, wherever they are.',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Prisma',
      'SeaweedFS',
      'AWS EC2',
      'Docker Compose',
      'Nginx',
      'GoDaddy DNS',
      'pnpm',
      'GitHub',
    ],
    image: '/projects/axess.png',
    liveUrl: 'https://axessrental.in/',
  },
  {
    id: 'homline-market',
    number: '03',
    title: 'HOMline Market',
    category: 'MARKETPLACE',
    description:
      'An online marketplace connecting shoppers with products from entrepreneurs with disabilities and other sellers.',
    technologies: ['Next.js App Router', 'TypeScript', 'Cloudflare Pages', 'Supabase Auth'],
    image: '/projects/homline-market.png',
    liveUrl: 'https://market.homline.in/',
  },
  {
    id: 'jobi-babu-portfolio',
    number: '04',
    title: 'Dr. Jobi Babu',
    category: 'FREELANCE',
    description:
      'A personal portfolio showcasing Dr. Jobi Babu’s research, teaching, and community work.',
    technologies: ['Next.js App Router', 'React', 'TypeScript', 'CSS', 'Responsive Design'],
    image: '/projects/jobi-babu-portfolio.png',
    liveUrl: 'https://joby-babu-portfolio-lilac.vercel.app/',
  },
  {
    id: 'pope-john-paul-institute',
    number: '05',
    title: 'Pope John Paul II Institute',
    category: 'FREELANCE',
    description:
      'A modern institutional website built to showcase academic programmes, counselling services and institutional information.',
    technologies: ['Next.js', 'Tailwind CSS'],
    image: '/projects/pope-john-paul-institute.webp',
    liveUrl: 'https://www.popejohnpaulinstitute.com/',
  },
  {
    id: 'gsrt-kerala',
    number: '06',
    title: 'GSRT Kerala',
    category: 'FREELANCE',
    description:
      'A freelance website developed for a non-profit organization.',
    technologies: ['Next.js', 'Tailwind CSS', 'Google Drive API'],
    image: '/projects/gsrt-kerala.webp',
    liveUrl: 'https://www.gsrtckerala.org/',
  },
  {
    id: 'zelenz',
    number: '07',
    title: 'ZELENZ',
    category: 'FREELANCE',
    description:
      'Modern corporate business website engineered with responsive architecture and clean interface design for a client.',
    technologies: ['Next.js', 'Tailwind CSS'],
    image: '/projects/zelenz.webp',
    liveUrl: 'https://www.zelenz.in/',
  },
  {
    id: 'chezmoi',
    number: '08',
    title: 'CHEZ MOI',
    category: 'FREELANCE',
    description:
      'Boutique commercial brand website designed and developed for a small business client with clean aesthetics.',
    technologies: ['Next.js', 'Tailwind CSS'],
    image: '/projects/chezmoi.webp',
    liveUrl: 'https://chezmoi-livid.vercel.app/',
  },
  {
    id: 'mark-gpt',
    number: '09',
    title: 'MARKGPT',
    category: 'CHROME EXTENSION',
    description:
      'Chrome extension that helps 120+ users bookmark and organize important conversations across ChatGPT, Claude, and Gemini.',
    technologies: ['JavaScript', 'Chrome API', 'HTML5', 'CSS3'],
    image: '/projects/markgpt.webp',
    liveUrl: 'https://chromewebstore.google.com/detail/eimdlmdbonaemjmfnnnknjejlijpmcij?utm_source=item-share-cb',
    githubUrl: 'https://github.com/sijomonps/MarkGPT',
  },
  {
    id: 'hp-crafts',
    number: '10',
    title: 'HP CRAFTS',
    category: 'FREELANCE',
    description:
      'First freelance business website built for a friend who sells handmade crafts, featuring responsive product showcases.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: '/projects/hpcrafts.webp',
    liveUrl: 'https://hpcrafts.in/',
    githubUrl: 'https://github.com/sijomonps/HpCrafts',
  },
  {
    id: 'tedx-kcmt',
    number: '11',
    title: 'TEDxKCMT',
    category: 'EVENT WEBSITE',
    description:
      'Official TEDx event landing website built to communicate event details and streamline attendee ticket registrations.',
    technologies: ['HTML5', 'CSS3'],
    image: '/projects/tedxkcmt.webp',
    liveUrl: 'https://sijomonps.github.io/Tedxkcmt/',
    githubUrl: 'https://github.com/sijomonps/Tedxkcmt',
  },
  {
    id: 'havens',
    number: '12',
    title: 'Havens',
    category: 'FREELANCE',
    description:
      'Simple business website developed as freelance work for a small business.',
    technologies: ['Next.js', 'Tailwind CSS'],
    image: '/projects/havens.webp',
    liveUrl: 'https://havenscom.vercel.app/',
    githubUrl: 'https://github.com/sijomonps/Havens',
  },
  {
    id: 'farewell-seniors',
    number: '13',
    title: 'FAREWELL',
    category: 'WEB APPLICATION',
    description:
      'Interactive farewell voting application with real-time poll results and live data synchronization using Firebase.',
    technologies: ['JavaScript', 'Firebase', 'HTML5', 'CSS3'],
    image: '/projects/farewell.webp',
    liveUrl: 'https://sijomonps.github.io/FareWell-Seniors/',
    githubUrl: 'https://github.com/sijomonps/FareWell-Seniors',
  },
  {
    id: 'flappy-aljo',
    number: '14',
    title: 'FLAPPY ALJO',
    category: 'WEB GAME',
    description:
      'Competitive browser arcade game engineered with custom audio, smooth physics, and real-time cloud leaderboards.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Firebase'],
    image: '/projects/flappy-aljo.webp',
    liveUrl: 'https://sijomonps.github.io/My-Flappy-Aljo/',
    githubUrl: 'https://github.com/sijomonps/My-Flappy-Aljo',
  },
]
