// =============================================================================
// CENTRAL PORTFOLIO CONFIGURATION
// Edit all text, links, skills, projects, and contact details right here.
// =============================================================================

export const SITE_CONFIG = {
  name: 'Chitla Shivateja Reddy',
  shortName: 'CSR',
  initials: 'CS',
  location: 'India',
  availabilityBadge: 'Open to opportunities & collaborations',
  copyrightYear: 2026,

  // Optional: set a URL or local path (e.g. '/avatar.jpg') to replace the stylized avatar placeholder
  avatarUrl: '',

  hero: {
    greeting: "Hi, I'm",
    name: 'Chitla Shivateja Reddy',
    roles: [
      'Python Developer',
      'Machine Learning Enthusiast',
      'SQL & Data Explorer',
      'Web Developer',
      'Startup Builder',
    ],
    tagline:
      'Crafting futuristic web experiences, data-driven solutions, and real-world startups with clean code and bold design.',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Contact Me', href: '#contact' },
  },

  about: {
    eyebrow: 'About Me',
    title: 'Turning curiosity into code & real-world impact',
    // Replace these editable paragraphs with your personal story anytime
    paragraphs: [
      "I'm Chitla Shivateja Reddy — a passionate developer who enjoys building modern web applications, exploring machine learning and data, and creating startups that solve real-world problems.",
      'Add your own story here! Share your education, favorite tech stack, hackathon experiences, or the big vision driving what you build next. I love turning ideas into clean, usable products — from smart vision-based safety tools to agritech platforms built for fair trade.',
    ],
    highlights: [
      { value: '4+', label: 'Featured Builds' },
      { value: 'SIH', label: 'Hackathon Builder' },
      { value: '1', label: 'Active Startup' },
    ],
    quickFacts: [
      { label: 'Focus', value: 'Web, Python, ML & Startups' },
      { label: 'Current Mission', value: 'Building FarmHappy' },
      { label: 'Mindset', value: 'Learn fast, ship cleanly' },
    ],
  },

  skills: {
    eyebrow: 'Tech Arsenal',
    title: 'Skills & Core Stack',
    subtitle:
      'The languages, tools, and foundations I rely on to take ideas from notebook experiments to live products.',
    items: [
      {
        name: 'HTML',
        category: 'Frontend',
        icon: 'code',
        level: 90,
        description: 'Semantic markup, accessibility, and clean document architecture.',
        accent: 'cyan',
      },
      {
        name: 'CSS',
        category: 'Frontend',
        icon: 'palette',
        level: 85,
        description: 'Responsive layouts, modern animations, glassmorphism, and crisp UI styling.',
        accent: 'violet',
      },
      {
        name: 'Python',
        category: 'Programming',
        icon: 'terminal',
        level: 88,
        description: 'Scripting, automation, backend logic, and data science workflows.',
        accent: 'cyan',
      },
      {
        name: 'SQL',
        category: 'Data',
        icon: 'database',
        level: 80,
        description: 'Relational queries, joins, aggregations, and structured data analysis.',
        accent: 'violet',
      },
      {
        name: 'Machine Learning (Basics)',
        category: 'AI & Data',
        icon: 'brain',
        level: 72,
        description: 'Supervised models, data preprocessing, evaluation, and predictive insights.',
        accent: 'gradient',
      },
    ],
  },

  featuredProjects: {
    eyebrow: 'Curated Work',
    title: 'Featured Projects',
    subtitle:
      'A handpicked showcase of hackathons, interactive web builds, machine learning models, and my flagship startup milestone.',
    items: [
      {
        id: 'mine-safe-vision',
        title: 'Mine Safe Vision',
        description:
          'A Smart India Hackathon (SIH) project focused on improving mine safety through vision-based monitoring.',
        tags: ['SIH', 'Computer Vision', 'Safety'],
        status: 'Completed',
        liveUrl: '#', // Replace with live demo link
        githubUrl: '#', // Replace with GitHub repo link
        icon: 'shield',
        accent: 'cyan',
        isMilestone: false,
      },
      {
        id: 'visual-website',
        title: 'Visual Website (built with Antigravity)',
        description:
          'A visually driven website created using Antigravity, focused on modern design and interactive user experience.',
        tags: ['Web Development', 'UI/UX', 'Antigravity'],
        status: 'Completed',
        liveUrl: '#', // Replace with live demo link
        githubUrl: '#', // Replace with GitHub repo link
        icon: 'sparkles',
        accent: 'violet',
        isMilestone: false,
      },
      {
        id: 'heart-disease-prediction',
        title: 'Heart Disease Prediction',
        description:
          'A machine learning project that predicts the likelihood of heart disease from patient health data.',
        tags: ['Python', 'Machine Learning', 'Data Analysis'],
        status: 'Completed',
        liveUrl: '#', // Replace with live demo link
        githubUrl: '#', // Replace with GitHub repo link
        icon: 'activity',
        accent: 'cyan',
        isMilestone: false,
      },
      {
        id: 'farmhappy',
        title: 'FarmHappy',
        subtitle: 'Startup · Major Milestone',
        description:
          'A startup platform that lets farmers interact directly with buyers, cutting out middlemen and building fair, transparent trade.',
        tags: ['Startup', 'Agritech', 'Marketplace'],
        status: 'In Progress',
        liveUrl: '#', // Replace with live demo link
        githubUrl: '#', // Replace with GitHub repo link
        icon: 'sprout',
        accent: 'milestone',
        isMilestone: true,
        milestoneLabel: 'Major Milestone',
      },
    ],
  },

  github: {
    eyebrow: 'Open Source',
    title: 'All GitHub Projects',
    subtitle:
      'Live repositories synced straight from my GitHub profile — filter by language and explore the code.',
    username: 'chitlashivateja8099-art',
    apiUrl:
      'https://api.github.com/users/chitlashivateja8099-art/repos?sort=updated&per_page=100',
    profileUrl: 'https://github.com/chitlashivateja8099-art',
  },

  contact: {
    eyebrow: 'Get In Touch',
    title: "Let's build something extraordinary",
    subtitle:
      "Have a project idea, collaboration, internship, or just want to say hi? Drop a message — I'd love to connect.",
    phone: '+91 8099311552',
    phoneHref: 'tel:+918099311552',
    email: 'chitlashivateja8099@gmail.com',
    emailHref: 'mailto:chitlashivateja8099@gmail.com',
    linkedin: 'https://www.linkedin.com/in/chitla-shivateja-reddy-9b734b384/',
    github: 'https://github.com/chitlashivateja8099-art',
  },

  socials: {
    github: 'https://github.com/chitlashivateja8099-art',
    linkedin: 'https://www.linkedin.com/in/chitla-shivateja-reddy-9b734b384/',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'GitHub', href: '#github-projects' },
    { label: 'Contact', href: '#contact' },
  ],
};
