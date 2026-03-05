export const months = [
  {
    id: 'foundations',
    title: 'Foundations',
    subtitle: 'Think Like an Entrepreneur',
    icon: '🧠',
    color: '#3b82f6',
    weeks: [1, 2, 3, 4],
  },
  {
    id: 'build',
    title: 'Build',
    subtitle: 'Create Something Real',
    icon: '🔨',
    color: '#6366f1',
    weeks: [5, 6, 7, 8],
  },
  {
    id: 'grow',
    title: 'Grow',
    subtitle: 'Scale & Sustain',
    icon: '🚀',
    color: '#8b5cf6',
    weeks: [9, 10, 11, 12],
  },
];

export const weeks = [
  {
    week: 1,
    month: 'foundations',
    title: 'The Startup Mindset',
    goal: 'Understand what startups really are and whether this path is for you.',
    keyConcepts: ['Why startups exist', 'Startup vs. small business', 'Counterintuitive truths', 'Entrepreneurial mindset'],
    videos: [
      {
        title: 'How to Start a Startup — Lecture 1',
        speaker: 'Sam Altman & Dustin Moskovitz',
        source: 'Stanford CS183B',
        url: 'https://www.youtube.com/watch?v=CBYhVcO4WgI',
        embedId: 'CBYhVcO4WgI',
        duration: '47 min',
      },
      {
        title: 'Before the Startup',
        speaker: 'Paul Graham',
        source: 'Stanford CS183B',
        url: 'https://www.youtube.com/watch?v=ii1jcLg-eIQ',
        embedId: 'ii1jcLg-eIQ',
        duration: '44 min',
      },
    ],
    readings: [
      {
        title: 'Do Things That Don\'t Scale',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/ds.html',
      },
      {
        title: 'How to Get Startup Ideas',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/startupideas.html',
      },
    ],
    assignment: {
      title: 'Problem Discovery',
      description: 'Write down 10 problems you personally face in your daily life. Rank them by severity (how painful is this?) and frequency (how often does it happen?). Pick the top 3 that could potentially be solved by a startup.',
    },
  },
  {
    week: 2,
    month: 'foundations',
    title: 'Ideas, Validation & Problem-Solution Fit',
    goal: 'Learn to identify real problems and validate ideas without building anything.',
    keyConcepts: ['Idea maze', 'Customer discovery', 'Problem validation', 'Avoiding confirmation bias'],
    videos: [
      {
        title: 'How to Get and Evaluate Startup Ideas',
        speaker: 'Dalton Caldwell & Michael Seibel',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=Th8JoIan4dg',
        embedId: 'Th8JoIan4dg',
        duration: '52 min',
      },
      {
        title: 'How to Talk to Users',
        speaker: 'Eric Migicovsky',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=MT4Ig2uqjTc',
        embedId: 'MT4Ig2uqjTc',
        duration: '18 min',
      },
    ],
    readings: [
      {
        title: 'The Mom Test — Summary & Key Takeaways',
        author: 'Rob Fitzpatrick',
        url: 'https://www.momtestbook.com/',
      },
    ],
    assignment: {
      title: 'Customer Discovery',
      description: 'Interview 5 real people about a problem from your Week 1 list. Use The Mom Test framework: don\'t pitch your idea — ask about their life, their problems, and what they currently do to solve them. Document all findings in a structured format.',
    },
  },
  {
    week: 3,
    month: 'foundations',
    title: 'Business Models & Economics',
    goal: 'Understand how businesses make money and which models work for startups.',
    keyConcepts: ['Revenue models', 'Unit economics', 'CAC & LTV', 'Margins', 'Monopoly vs. competition'],
    videos: [
      {
        title: 'Business Models and Pricing',
        speaker: 'Kevin Hale',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=oWZbWzAyHAE',
        embedId: 'oWZbWzAyHAE',
        duration: '21 min',
      },
      {
        title: 'Competition is for Losers',
        speaker: 'Peter Thiel',
        source: 'Stanford CS183B',
        url: 'https://www.youtube.com/watch?v=3Fx5Q8xGU8k',
        embedId: '3Fx5Q8xGU8k',
        duration: '50 min',
      },
    ],
    readings: [
      {
        title: 'Business Model Canvas — Overview',
        author: 'Strategyzer',
        url: 'https://www.strategyzer.com/library/the-business-model-canvas',
      },
      {
        title: 'Startup = Growth',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/growth.html',
      },
    ],
    assignment: {
      title: 'Business Model Design',
      description: 'Create a Lean Canvas for your top 2 startup ideas. For each, calculate rough unit economics: What will you charge? What does it cost to acquire a customer (CAC)? What is a customer worth over time (LTV)?',
    },
  },
  {
    week: 4,
    month: 'foundations',
    title: 'Finance & Accounting Essentials',
    goal: 'Speak the language of money — enough to run a business and talk to investors.',
    keyConcepts: ['Income statement', 'Balance sheet', 'Cash flow', 'Burn rate', 'Runway', 'Break-even'],
    videos: [
      {
        title: 'Startup Finances',
        speaker: 'Kirsty Nathoo (YC CFO)',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=LBC16jhiwak',
        embedId: 'LBC16jhiwak',
        duration: '25 min',
      },
      {
        title: 'Accounting Basics — Financial Statements Explained',
        speaker: 'freeCodeCamp / Khan Academy',
        source: 'YouTube',
        url: 'https://www.youtube.com/watch?v=yYX4bvQSqbo',
        embedId: 'yYX4bvQSqbo',
        duration: '30 min',
      },
    ],
    readings: [
      {
        title: 'Default Alive or Default Dead?',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/aord.html',
      },
    ],
    assignment: {
      title: 'Financial Modeling',
      description: 'Build a simple financial model spreadsheet for your startup idea. Include: monthly revenue projections (12 months), fixed & variable costs, burn rate, runway calculation, and break-even point.',
    },
  },
  {
    week: 5,
    month: 'build',
    title: 'Product Development & MVP',
    goal: 'Build the minimum viable product — fast.',
    keyConcepts: ['MVP methodology', 'Build-measure-learn loop', 'Feature prioritization', 'No-code tools', 'Rapid prototyping'],
    videos: [
      {
        title: 'How to Plan an MVP',
        speaker: 'Michael Seibel',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=1hHMwLxN6EM',
        embedId: '1hHMwLxN6EM',
        duration: '22 min',
      },
      {
        title: 'How to Build Products Users Love',
        speaker: 'Kevin Hale',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=sz_LgBAGYyo',
        embedId: 'sz_LgBAGYyo',
        duration: '32 min',
      },
    ],
    readings: [
      {
        title: 'The Lean Startup — Key Concepts',
        author: 'Eric Ries',
        url: 'https://theleanstartup.com/principles',
      },
    ],
    assignment: {
      title: 'Build Your MVP',
      description: 'Define your MVP scope — what is the absolute minimum you can build to test your hypothesis? Build a landing page or prototype using no-code tools (Carrd, Figma, Framer, or similar). It should clearly communicate your value proposition.',
    },
  },
  {
    week: 6,
    month: 'build',
    title: 'Marketing Fundamentals & Customer Acquisition',
    goal: 'Learn how to get your first customers.',
    keyConcepts: ['19 traction channels', 'Growth marketing', 'Content marketing', 'SEO', 'Social media', 'Email marketing'],
    videos: [
      {
        title: 'How to Get Your First Customers',
        speaker: 'Gustaf Alströmer',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=hyYCn_kAngI',
        embedId: 'hyYCn_kAngI',
        duration: '20 min',
      },
      {
        title: 'Sales & Marketing',
        speaker: 'Tyler Bosmeny',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=SHAh6WKBgiE',
        embedId: 'SHAh6WKBgiE',
        duration: '25 min',
      },
    ],
    readings: [
      {
        title: 'Traction — The 19 Channels Framework',
        author: 'Gabriel Weinberg',
        url: 'https://tractionbook.com/',
      },
    ],
    assignment: {
      title: 'Go-to-Market Plan',
      description: 'Create a go-to-market plan for your startup. Pick 3 traction channels from the 19 channels framework. Execute on at least 1 this week — post on social media, run a small ad, do email outreach, or write a blog post.',
    },
  },
  {
    week: 7,
    month: 'build',
    title: 'Sales, Storytelling & Pitching',
    goal: 'Learn to sell your vision — to customers, investors, and teammates.',
    keyConcepts: ['Pitch structure', 'Storytelling framework', 'Investor psychology', 'Sales fundamentals', 'Objection handling'],
    videos: [
      {
        title: 'How to Pitch Your Startup',
        speaker: 'Kevin Hale',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=17XZGUX_9iM',
        embedId: '17XZGUX_9iM',
        duration: '24 min',
      },
      {
        title: 'How to Succeed with a Startup',
        speaker: 'Sam Altman',
        source: 'YC',
        url: 'https://www.youtube.com/watch?v=0lJKucu6HJc',
        embedId: '0lJKucu6HJc',
        duration: '26 min',
      },
    ],
    readings: [
      {
        title: 'How to Convince Investors',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/convince.html',
      },
    ],
    assignment: {
      title: 'Pitch Deck',
      description: 'Create a 3-minute pitch deck (10 slides max) covering: problem, solution, market size, business model, traction, team, ask. Record yourself pitching and get feedback from at least 2 people.',
    },
  },
  {
    week: 8,
    month: 'build',
    title: 'Legal, Operations & Team Building',
    goal: 'Set up the operational backbone of your startup.',
    keyConcepts: ['Legal entities', 'IP protection', 'Co-founder agreements', 'Equity splits', 'Hiring basics', 'Company culture'],
    videos: [
      {
        title: 'Startup Legal Mechanics',
        speaker: 'Kirsty Nathoo & Carolynn Levy',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=EHzvmyMJEK4',
        embedId: 'EHzvmyMJEK4',
        duration: '25 min',
      },
      {
        title: 'How to Work Together',
        speaker: 'YC Partners',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=30a5yFBd7Fo',
        embedId: '30a5yFBd7Fo',
        duration: '20 min',
      },
    ],
    readings: [
      {
        title: 'The Founder\'s Dilemmas — Summary',
        author: 'Noam Wasserman',
        url: 'https://hbr.org/2008/02/the-founders-dilemma',
      },
    ],
    assignment: {
      title: 'Operations Setup',
      description: 'Choose a legal structure for your startup (LLC, C-Corp, etc.). Draft a co-founder agreement template. Create an operations checklist of everything you need to set up (bank account, domain, tools, etc.).',
    },
  },
  {
    week: 9,
    month: 'grow',
    title: 'Growth & Metrics',
    goal: 'Measure what matters and build growth systems.',
    keyConcepts: ['North Star metric', 'KPIs', 'Funnel analysis', 'Cohort analysis', 'A/B testing', 'Growth loops'],
    videos: [
      {
        title: 'Growth for Startups',
        speaker: 'Gustaf Alströmer',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=6lY9CYIY4pQ',
        embedId: '6lY9CYIY4pQ',
        duration: '24 min',
      },
      {
        title: 'How to Measure Your Startup',
        speaker: 'Ilya Volodarsky',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=LLerCc7MOQo',
        embedId: 'LLerCc7MOQo',
        duration: '21 min',
      },
    ],
    readings: [
      {
        title: 'Lean Analytics — Summary & Key Metrics',
        author: 'Alistair Croll',
        url: 'https://leananalyticsbook.com/',
      },
    ],
    assignment: {
      title: 'Analytics Setup',
      description: 'Set up analytics for your MVP or landing page (Google Analytics, Mixpanel, or similar). Define your North Star metric and 3-5 supporting KPIs. Track them for one week and document the results.',
    },
  },
  {
    week: 10,
    month: 'grow',
    title: 'Fundraising & Bootstrapping',
    goal: 'Understand all the ways to fund your startup — and choose the right one.',
    keyConcepts: ['Bootstrapping vs VC', 'Angel investors', 'Seed rounds', 'SAFEs', 'Convertible notes', 'Valuation', 'Cap tables'],
    videos: [
      {
        title: 'Fundraising Fundamentals',
        speaker: 'Geoff Ralston',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=gcevHkNGrWQ',
        embedId: 'gcevHkNGrWQ',
        duration: '23 min',
      },
      {
        title: 'Startup Funding Explained',
        speaker: 'YC',
        source: 'YouTube',
        url: 'https://www.youtube.com/watch?v=677ZtSMr4-4',
        embedId: '677ZtSMr4-4',
        duration: '10 min',
      },
    ],
    readings: [
      {
        title: 'How to Fund a Startup',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/startupfunding.html',
      },
      {
        title: 'SAFEs and Convertible Notes Explained',
        author: 'Y Combinator',
        url: 'https://www.ycombinator.com/documents',
      },
    ],
    assignment: {
      title: 'Funding Strategy',
      description: 'Create a funding strategy document. Decide: will you bootstrap or raise? If raising, prepare a target investor list (10 angels or VCs). Draft an investor outreach email. If bootstrapping, create a 6-month survival plan.',
    },
  },
  {
    week: 11,
    month: 'grow',
    title: 'Scaling, Leadership & Culture',
    goal: 'Learn to scale yourself and your organization.',
    keyConcepts: ['Scaling operations', 'Management vs. leadership', 'Hiring A-players', 'Company culture', 'Delegation'],
    videos: [
      {
        title: 'Later-stage Advice',
        speaker: 'Sam Altman',
        source: 'Stanford CS183B',
        url: 'https://www.youtube.com/watch?v=59ZQ-rf6iIc',
        embedId: '59ZQ-rf6iIc',
        duration: '48 min',
      },
      {
        title: 'Blitzscaling — Session 1',
        speaker: 'Reid Hoffman',
        source: 'Stanford CS183C',
        url: 'https://www.youtube.com/watch?v=s3RrVmv5WwA',
        embedId: 's3RrVmv5WwA',
        duration: '75 min',
      },
    ],
    readings: [
      {
        title: 'The Hard Thing About Hard Things — Summary',
        author: 'Ben Horowitz',
        url: 'https://a16z.com/books/the-hard-thing-about-hard-things/',
      },
    ],
    assignment: {
      title: 'Scale Plan',
      description: 'Create a 12-month roadmap for your startup. Define your hiring plan for the first 3 key hires. Write your company values (5 core principles). Describe the culture you want to build.',
    },
  },
  {
    week: 12,
    month: 'grow',
    title: 'Strategy, Competition & The Long Game',
    goal: 'Think long-term — build something that lasts.',
    keyConcepts: ['Strategic moats', 'Network effects', 'Competitive advantage', 'Long-term thinking', 'Exit strategies'],
    videos: [
      {
        title: 'How to Operate',
        speaker: 'Keith Rabois',
        source: 'Stanford CS183B',
        url: 'https://www.youtube.com/watch?v=6fQHLK1aIBs',
        embedId: '6fQHLK1aIBs',
        duration: '48 min',
      },
      {
        title: 'How to Prioritize Your Time',
        speaker: 'Adora Cheung',
        source: 'YC Startup School',
        url: 'https://www.youtube.com/watch?v=XcCmMOWuAF4',
        embedId: 'XcCmMOWuAF4',
        duration: '30 min',
      },
    ],
    readings: [
      {
        title: 'Startup = Growth',
        author: 'Paul Graham',
        url: 'https://paulgraham.com/growth.html',
      },
    ],
    assignment: {
      title: 'Final Capstone',
      description: 'Present your complete startup: problem, solution, MVP, traction, financials, growth plan, and full pitch deck in a 10-minute presentation. This is your graduation project — make it count.',
    },
  },
];
