import type { Project } from './projects';

type Translation = Pick<Project, 'category' | 'role' | 'tagline' | 'summary' | 'note' | 'caseStudy'> & {
  imageAlt?: string;
  linkLabels: string[];
};

export const projectsEn: Record<string, Translation> = {
  'pedidos-bot': {
    category: 'Automation · Applied AI',
    role: 'Architecture and development',
    tagline: 'A WhatsApp bot that turns loose messages into validated orders staff can look up.',
    summary:
      'A bot for a bakery that receives orders on WhatsApp, extracts the data with AI, checks that nothing is missing and has it ready to look up. Staff never have to leave the chat.',
    note: 'Private project in production. The code is not public.',
    linkLabels: [],
    caseStudy: {
      challenge:
        'Orders arrived on WhatsApp and got lost between conversations. The staff, with no other app and no technical training, needed to look them up by delivery date and catch mistakes before confirming.',
      solution:
        'I turned the conversation into a clear model: what data an order needs, which rules it must follow and in what order it gets resolved. AI understands the message, code checks every detail, and nothing is saved until the customer confirms it.',
      highlights: [
        'AI proposes, code validates. Never the other way around.',
        'Each person sees only what concerns them.',
        'Dates, minimum notice and catalog items follow exact rules, not interpretations.',
        'One place for everything: the chat the staff already used.',
      ],
    },
  },
  gabigurumis: {
    category: 'Handmade e-commerce',
    role: 'Fullstack design and development',
    tagline: 'A warm, simple store for an amigurumi workshop that sells through WhatsApp.',
    summary:
      'A full redesign and shopping cart for a crochet workshop. Customers build the order in the browser, it is saved between visits, and it is sent as a tidy WhatsApp message.',
    note: 'Client project. Private code, available for review in an interview.',
    imageAlt:
      'Gabigurumis home page with a cream hero, editorial typography and an amigurumi bunny.',
    linkLabels: ['Workshop Instagram'],
    caseStudy: {
      challenge:
        'Sell handmade pieces without a backend or payment gateway, with a flow anyone could complete from their phone and without taking customers away from WhatsApp.',
      solution:
        'A static catalog in Next.js, a cart persisted in localStorage and a side panel that builds the order summary. Submitting it opens WhatsApp with quantities, prices, subtotal and a shipping note already written.',
      highlights: [
        'Cart that persists across reloads and syncs between tabs.',
        'Order message generated automatically: less back and forth, fewer mistakes.',
        'Accessible design: visible focus, keyboard navigation and reduced motion support.',
        'Texture, animation and a handmade tone without hurting readability or performance.',
      ],
    },
  },
  'snake-pro': {
    category: 'Game · Canvas 2D',
    role: 'Frontend development',
    tagline: 'The classic Snake, reduced to its essentials: a board, light and a well-built game loop.',
    summary:
      'A minimalist take on the snake game with the Canvas API, a fixed time step loop, and keyboard and touch controls. No game libraries: just React, TypeScript and the math of movement.',
    linkLabels: ['Live demo', 'Code'],
    caseStudy: {
      challenge:
        'Rework a classic without losing its essence, with a clean look that works equally well with a keyboard and touch gestures.',
      solution:
        'A single canvas scaled by pixel density and a loop with a time accumulator: logic advances in fixed steps while drawing stays smooth. Keyboard and swipe controls share the same direction representation.',
      highlights: [
        'Fixed time step: consistent movement regardless of the device frame rate.',
        'Sharp canvas on HiDPI screens, responsive without losing its proportions.',
        'Keyboard and touch gestures driven by the same direction logic.',
        'Zero game dependencies: state and rendering are my own code.',
      ],
    },
  },
};
