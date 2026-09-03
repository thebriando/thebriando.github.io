export const site = {
  name: 'Brian Do',
  tagline: 'Senior Software Engineer',
  description:
    "Brian Do is a senior software engineer in Seattle. Payment rails at SoFi, growth features in Jira, and the Parcel build pipeline behind Atlassian's largest frontends.",
  url: 'https://thebriando.github.io',
  email: 'thebriando@gmail.com',
  github: 'https://github.com/thebriando',
  githubHandle: 'thebriando',
  location: 'Seattle, WA',
  role: 'Senior Software Engineer',
  company: { name: 'SoFi', url: 'https://www.sofi.com' },
  resumePath: '/brian-do-resume.pdf',
  nav: [
    { label: 'Work', href: '/work/' },
    { label: 'Now', href: '/now/' },
    { label: 'Uses', href: '/uses/' },
  ],
  education: {
    school: 'University of Washington',
    url: 'https://www.washington.edu',
    degree: 'B.S. Informatics',
    focus: 'Software Development and Computer Science',
    start: '2017',
    end: '2020',
  },
  projects: [
    {
      name: 'UW Marketplace',
      role: 'Full-stack developer',
      description:
        'An online marketplace for students to buy and sell, built on Go microservices behind nginx with a React frontend. Redis, MySQL, MongoDB, and RabbitMQ handle sessions, listings, and real-time updates.',
      url: 'https://github.com/mollyyli/UW-MarketPlace',
    },
    {
      name: 'Unknown Target',
      role: 'Creator and designer',
      description:
        'A small product brand: designed the products, ran the store and social channels, and shipped every order, earning over $5,000 in sales. Built a React admin portal with real-time financial analytics.',
      url: 'https://unknown-target.com',
    },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
export type Project = (typeof site.projects)[number];
