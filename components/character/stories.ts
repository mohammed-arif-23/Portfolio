import { portfolioContent } from '@/lib/portfolio-content';

const { institutionalScreens, valliExperience } = portfolioContent;

export const stories = {
  about: {
    label: 'Meet Arif', category: 'About me', title: 'Hey, I’m Arif.',
    summary: 'I’m a full-stack developer from Salem. I build public websites and the tools people use behind them.',
    detail: 'My work has taken me from college publishing and student result systems to staff software at Valli Hospital and the public and admin sides of a product launch. I like getting involved early and staying close to the people who use what I build.',
    href: '#about', action: 'More about me', image: null, imageAlt: '',
    tools: ['Full-stack development', 'Product design', 'Automation'],
  },
  education: {
    label: 'Campus platforms', category: 'Education', title: 'College systems students can use on a phone.',
    summary: 'I built and maintained websites for three colleges and developed a mobile-first semester-results lookup for Sakthi Kailash Women’s College.',
    detail: institutionalScreens[0].contribution,
    href: institutionalScreens[1].href, action: 'Visit the public site',
    image: institutionalScreens[1].src, imageAlt: institutionalScreens[1].alt,
    tools: ['PHP', 'MySQL', 'REST APIs'],
  },
  healthcare: {
    label: 'Hospital operations', category: 'Healthcare', title: 'Software for a hospital shift.',
    summary: valliExperience.highlights[1],
    detail: 'I also maintain the hospital’s public website and support its day-to-day IT and event operations.',
    href: 'https://www.vallihospital.in/', action: 'Visit the hospital website',
    image: '/images/case-valli-home.jpg', imageAlt: valliExperience.visual.alt,
    tools: ['Progressive web app', 'Task management', 'Web operations'],
  },
  product: {
    label: 'Product launch', category: 'Product engineering', title: 'Hash Prime, from website to admin tools.',
    summary: 'I designed the responsive public site and built the application and admin workflows behind it.',
    detail: 'The build included a custom CMS, two-factor authentication, and workflows for verification and support.',
    href: 'https://www.hashprime.in/', action: 'Visit the product website',
    image: '/images/case-hashprime-home.jpg', imageAlt: 'Hash Prime public homepage',
    tools: ['Next.js', 'MongoDB', 'CMS'],
  },
} as const;

export type StoryId = keyof typeof stories;

export const featured = [
  { id: 'education', anchor: 'college', shortTitle: 'Campus platforms' },
  { id: 'healthcare', anchor: 'health', shortTitle: 'Valli Hospital' },
  { id: 'product', anchor: 'hash', shortTitle: 'Hash Prime' },
] as const;
