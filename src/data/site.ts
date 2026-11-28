export const site = {
  name: 'Brian Do',
  tagline: 'Senior Frontend Engineer',
  description:
    'Brian Do is a senior frontend engineer in Seattle. He builds payment features at SoFi, and before that spent four years at Atlassian on Jira growth and the Parcel build pipeline.',
  url: 'https://thebriando.github.io',
  email: 'thebriando@gmail.com',
  github: 'https://github.com/thebriando',
  githubHandle: 'thebriando',
  location: 'Seattle, WA',
  role: 'Senior Frontend Engineer',
  company: { name: 'SoFi', url: 'https://www.sofi.com' },
  resumePath: '/brian-do-resume.pdf',
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Now', href: '/now/' },
  ],
  education: {
    school: 'University of Washington',
    url: 'https://www.washington.edu',
    degree: 'B.S. Informatics',
    focus: 'software development and computer science',
    start: '2017',
    end: '2020',
  },
  projects: [
    {
      name: 'UW Marketplace',
      role: 'Full-stack developer',
      description:
        'A place for UW students to buy and sell from each other. I worked across the stack: Go microservices behind nginx, a React frontend, and Redis, MySQL, MongoDB, and RabbitMQ for sessions, listings, and live updates.',
      url: 'https://github.com/mollyyli/UW-MarketPlace',
    },
    {
      name: 'Unknown Target',
      role: 'Creator and designer',
      description:
        'A small product brand I started. I designed the products, ran the store and social accounts, and shipped every order, for more than $5,000 in sales. I also built a React admin portal with real-time financial analytics.',
      url: 'https://unknown-target.com',
    },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
export type Project = (typeof site.projects)[number];
