/**
 * Page Metadata Configuration
 * 
 * Centralized SEO metadata for all static pages. Single source of truth
 * for titles and descriptions to ensure consistency across the site.
 * 
 * @module pages.config
 */

interface PageMeta {
  title: string;
  description: string;
  heading?: string;
  intro?: string;
}

export const pagesConfig = {
  home: {
    title: 'Home',
    description: 'Software Engineer at Closer Venture building React, Next.js and TypeScript products: ad rights tracking, admin consoles, fast marketing sites and creator-marketing workflows.',
  },
  
  projects: {
    title: 'Projects',
    description: 'Case studies from Closer Venture and Reelax: an ad rights tracker, a sole-engineer admin console, a 95+ Lighthouse marketing site and a creator CRM.',
    heading: 'Projects',
    intro: 'Work from Closer Venture and Reelax. Each case study covers the problem, the decisions I made, what I built and what I would change. My role is stated on every one.',
  },
  
  decisions: {
    title: 'Decisions',
    description: 'Engineering decision records from production work: usage rights, live ad checks, session handling, legacy migration and video playback.',
    heading: 'Decisions',
    intro: 'Short decision records written as the code was built: the context, the options I weighed, and why I chose what I did.',
  },
  
  journey: {
    title: 'Journey',
    description: 'From internships at Honest Digital and Reelax to a full-time Software Engineer role at Closer Venture.',
    heading: 'Journey',
    intro: 'Three companies, from intern to full-time software engineer in under two years.',
  },
  
  writing: {
    title: 'Writing',
    description: 'Technical articles and notes.',
    heading: 'Writing',
    intro: 'Articles will appear here when published.',
  },

  speaking: {
    title: 'Speaking',
    description: 'Conference talks and presentations.',
    heading: 'Speaking',
    intro: 'Talks will appear here when scheduled.',
  },
  
  uses: {
    title: 'Uses',
    description: 'The languages, frameworks and tools I use to ship production web apps.',
    heading: 'Uses',
    intro: 'The stack and tooling behind the work on this site.',
  },
  
  contact: {
    title: 'Contact',
    description: 'Contact Udayan Mishra, Software Engineer at Closer Venture, about products, collaborations or engineering conversations.',
    heading: 'Let\'s talk',
  },
} as const;

export type PagesConfig = typeof pagesConfig;
export type PageConfig = PageMeta;
