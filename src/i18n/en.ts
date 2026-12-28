import type { Dictionary } from './es';

// Las anclas (#proyectos, #sobre-mi, #contacto) son las mismas en ambos idiomas.
export const en: Dictionary = {
  meta: {
    title: 'Sergio Cruz — Mathematics applied to real products',
    description:
      'Applied Mathematics and Computing student at UNAM. I model the problem, find the simplest solution and turn it into a product. Open to internships and junior roles, in Mexico City or remote.',
    role: 'Applied Mathematics and Computing student',
    ogLocale: 'en_US',
    ogImage: '/og-en.jpg',
    ogAlt: 'Sergio Cruz: Every problem has structure. I find it.',
  },
  nav: {
    skip: 'Skip to content',
    home: 'Sergio Cruz, go to home',
    main: 'Main navigation',
    theme: 'Switch between light and dark theme',
    language: 'Ver esta página en español',
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    title: 'Every problem | has **structure.** | I *find* *it.*',
    intro:
      'I’m Sergio Cruz, and I study <em>Applied Mathematics and Computing</em> at UNAM, Mexico’s national university. I model the problem, look for the simplest solution and make sure it works. <strong>I’m looking for an internship or a junior role</strong>, in Mexico City or remote.',
    projects: 'View projects',
    contact: 'Write to me',
    cv: 'Download résumé',
  },
  method: {
    title: 'Mathematics | is my *edge.*',
    items: [
      {
        verb: 'Model',
        text: 'I turn a real situation into variables, rules and relationships that can actually be solved.',
        slug: 'pedidos-bot',
        proof: 'loose messages turned into structured orders.',
      },
      {
        verb: 'Simplify',
        text: 'I remove everything that isn’t needed until the solution looks obvious.',
        slug: 'gabigurumis',
        proof: 'a complete store with no server and no payment gateway.',
      },
      {
        verb: 'Verify',
        text: 'I look for the case that breaks the idea before someone else finds it.',
        slug: 'snake-pro',
        proof: 'time in fixed steps, so it moves the same on any device.',
      },
    ],
  },
  projects: {
    title: 'From **matrix** | to *interface.*',
    lead: 'This is where mathematics leaves the blackboard and becomes a product.',
    open: 'View case study',
  },
  project: {
    back: 'All projects',
    challenge: 'The challenge',
    solution: 'The solution',
    highlights: 'What I focused on',
    type: 'Type',
    role: 'My role',
    year: 'Year',
    stack: 'Built with',
    repo: 'View repository',
    next: 'Next project',
    ctaTitle: 'Want to know more about this project?',
    ctaBody: 'I can walk you through the decisions on a call.',
    cta: 'Write to me',
  },
  about: {
    title:
      'Mathematics taught me to **break** **down** complex things, find *what* *never* *changes* and take nothing for granted **until** **it’s** **proven.**',
    text: 'The background of this page is an example: a single matrix, applied over and over.',
    portrait: 'Portrait of Sergio Cruz',
    rows: [
      ['Seeking', 'Internship or junior role'],
      ['Hours', 'Part-time, full-time or freelance'],
      ['Location', 'On-site in Mexico City or remote'],
      ['Schedule', 'Flexible availability'],
      ['Degree', 'Applied Mathematics and Computing, FES Acatlán, UNAM'],
      ['Progress', '5th semester, in progress'],
      ['Languages', 'Spanish and English'],
    ],
  },
  stack: {
    label: 'Tools',
    groups: ['Languages', 'Frontend', 'Backend & data', 'Tools'],
    aiApis: 'AI APIs',
  },
  contact: {
    title: 'Got a **hard** problem? | *Let’s* *talk.*',
    lead: 'Available for internships, junior roles or freelance work. Part-time or full-time, in Mexico City or remote.',
    card: 'Email and profiles',
    note: 'I reply personally. No forms, no middlemen.',
    emailLabel: 'Send an email to Sergio Cruz',
    copy: 'Copy',
    copied: '✓ Copied',
    copyError: 'Copy failed',
  },
};
