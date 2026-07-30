import { ProfileData, PresetProfile } from '../types';

export const ALL_SKILL_ICONS = [
  { id: 'react', name: 'React' },
  { id: 'ts', name: 'TypeScript' },
  { id: 'js', name: 'JavaScript' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'express', name: 'Express' },
  { id: 'python', name: 'Python' },
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'postgres', name: 'PostgreSQL' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'redis', name: 'Redis' },
  { id: 'docker', name: 'Docker' },
  { id: 'aws', name: 'AWS' },
  { id: 'gcp', name: 'Google Cloud' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
  { id: 'graphql', name: 'GraphQL' },
  { id: 'rust', name: 'Rust' },
  { id: 'go', name: 'Go' },
  { id: 'cpp', name: 'C++' },
  { id: 'vue', name: 'Vue.js' },
  { id: 'angular', name: 'Angular' },
  { id: 'svelte', name: 'Svelte' },
  { id: 'pytorch', name: 'PyTorch' },
  { id: 'tensorflow', name: 'TensorFlow' },
  { id: 'linux', name: 'Linux' },
  { id: 'bash', name: 'Bash' },
  { id: 'figma', name: 'Figma' },
  { id: 'vercel', name: 'Vercel' },
];

export const DEFAULT_PROFILE: ProfileData = {
  githubUsername: 'abhieee-java',
  displayName: 'Developer Abhie',
  taglines: [
    "Developer Abhie // Full-Stack & AI Engineer",
    "Building High-Speed Web Apps & Custom AI Models",
    "Python Automation • Scrapers • React • ML",
    "Gemini Flash Assistants & Hardware Systems"
  ],
  typingColor: '00FF66',
  location: 'Guwahati, India',

  showProfileViews: true,
  profileViewsColor: '00FF66',

  philosophy: 'Developer Abhie is a full-stack web developer, AI specialist, and software engineer building high-speed web applications, custom AI models, Python scripts, automated scrapers, and robotics integrations.',
  
  coreDomains: [
    { emoji: '💻', label: 'Full Stack Web Apps (React/TS/Node)' },
    { emoji: '🤖', label: 'Machine Learning & AI Model Engineering' },
    { emoji: '⚡', label: 'Python Automation & System Scrapers' }
  ],

  skillIcons: ['python', 'js', 'ts', 'react', 'nextjs', 'tailwind', 'nodejs', 'express', 'pytorch', 'tensorflow', 'docker', 'vercel', 'git', 'github', 'linux', 'bash'],
  skillTheme: 'dark',

  techCategories: [
    {
      category: 'Frontend & Web Apps',
      items: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion']
    },
    {
      category: 'AI & Machine Learning',
      items: ['Gemini Flash', 'PyTorch', 'TensorFlow', 'Computer Vision', 'OpenCV', 'NLP', 'Scikit-learn']
    },
    {
      category: 'Backend & Automation',
      items: ['Python', 'Node.js', 'Express', 'WebSockets', 'Web Scrapers', 'REST APIs', 'FastAPI']
    }
  ],

  projects: [
    {
      id: '1',
      name: 'AI Pose Coach',
      description: 'AI-powered computer vision posture & movement coach with pose estimation and real-time rep counting.',
      techStack: ['React', 'TypeScript', 'Computer Vision', 'OpenCV'],
      repoUrl: 'https://github.com/abhieee-java/AI-Pose-Coach',
      demoUrl: 'https://ai-pose-coach-sepia.vercel.app/'
    },
    {
      id: '2',
      name: 'FRIDAY AI',
      description: 'Real-time Gemini Flash Live voice assistant with WebSockets and low latency natural conversation.',
      techStack: ['Gemini API', 'WebSockets', 'Node.js', 'React'],
      repoUrl: 'https://github.com/abhieee-java/FRIDAY',
      demoUrl: 'https://abhie-ai.ai.studio/'
    },
    {
      id: '3',
      name: 'Florium',
      description: 'Luxury botanical experience and floral e-commerce platform built with React, Vite, and Framer Motion.',
      techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      repoUrl: 'https://github.com/abhieee-java/Florium',
      demoUrl: 'https://florium.netlify.app/'
    },
    {
      id: '4',
      name: 'Abhie AI',
      description: 'Conversational AI companion for intelligent assistance, code analysis, and automated workflows.',
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'Gemini API'],
      repoUrl: 'https://github.com/abhieee-java/Abhie-AI',
      demoUrl: 'https://abhie-ai-520214604014.asia-south1.run.app/'
    },
    {
      id: '5',
      name: 'Luxe Dine',
      description: 'Premium high-end restaurant dining and interactive table reservation application with live scheduling.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      repoUrl: 'https://github.com/abhieee-java/Luxe-Dine',
      demoUrl: 'https://luxe-dine-one.vercel.app/'
    },
    {
      id: '6',
      name: 'DineTech AI',
      description: 'AI-powered restaurant ordering assistant using NLP for personalized dining selections.',
      techStack: ['React', 'Python', 'NLP', 'FastAPI'],
      repoUrl: 'https://github.com/abhieee-java/DineTech-AI',
      demoUrl: 'https://dinetech-ai-murex.vercel.app/'
    },
    {
      id: '7',
      name: 'MayChess',
      description: 'Real-time online chess platform with full moves validation, WebSocket game boards, and analysis tools.',
      techStack: ['React', 'WebSockets', 'HTML5', 'AI Engine'],
      repoUrl: 'https://github.com/abhieee-java/Chesss',
      demoUrl: 'https://maychess.netlify.app/'
    },
    {
      id: '8',
      name: 'MayCompiler',
      description: 'Web-based code editor and real-time execution compiler supporting quick script execution and terminal logs.',
      techStack: ['React', 'Node.js', 'Express', 'Monaco Editor'],
      repoUrl: 'https://github.com/abhieee-java/MayCompiler',
      demoUrl: 'https://maycompiler.netlify.app/'
    },
    {
      id: '9',
      name: 'Heritage Kitchen GHY',
      description: 'Modern animated restaurant showcase celebrating Guwahati culinary culture with recipe engines.',
      techStack: ['React', 'Tailwind CSS', 'Vite'],
      repoUrl: 'https://github.com/abhieee-java/Heritage-Kitchen',
      demoUrl: 'https://heritagekitchenghy.netlify.app/'
    },
    {
      id: '10',
      name: 'Machine Learning Classifier',
      description: 'Predictive engine in Python, Scikit-learn, and Pandas for analyzing telemetry datasets.',
      techStack: ['Python', 'Scikit-learn', 'Pandas'],
      repoUrl: 'https://github.com/abhieee-java/ml-classifier'
    }
  ],

  statsTheme: 'tokyonight',
  showStats: true,
  showTopLangs: true,
  showStreak: true,
  showTrophies: true,
  showSnake: true,

  socialLinks: [
    { platform: 'Portfolio', url: 'https://mayy-kohl.vercel.app/' },
    { platform: 'GitHub', url: 'https://github.com/abhieee-java' },
    { platform: 'Email', url: 'mailto:contact@mayy-kohl.vercel.app' }
  ],

  footerBannerColor: 'gradient'
};

export const PRESETS: PresetProfile[] = [
  {
    id: 'developer-abhie',
    name: 'Developer Abhie (Portfolio Extracted)',
    description: 'Pre-loaded with all extracted data from https://mayy-kohl.vercel.app and @abhieee-java',
    badge: '🚀 Developer Abhie',
    data: DEFAULT_PROFILE
  },
  {
    id: 'cyberpunk-ai',
    name: 'Cyberpunk AI Engineer',
    description: 'Neon green accents, futuristic AI focus, Tokyo Night stats theme.',
    badge: '🤖 AI & ML',
    data: {
      githubUsername: 'octocat',
      displayName: 'CyberArchitect',
      taglines: [
        "Hi there! I'm CyberArchitect",
        "Generative AI & LLM Specialist",
        "Building Autonomous Agents",
        "Futuristic Code Crafter"
      ],
      typingColor: '00FF66',
      statsTheme: 'tokyonight',
      skillIcons: ['python', 'pytorch', 'tensorflow', 'ts', 'react', 'fastapi', 'docker', 'postgres', 'git'],
      philosophy: 'Pioneering next-generation intelligence engines and real-time agentic workflows. Bridging cutting-edge neural architectures with seamless human interfaces.',
      coreDomains: [
        { emoji: '🧠', label: 'Autonomous Agent Orchestration' },
        { emoji: '⚡', label: 'High-Throughput Vector Pipeline' },
        { emoji: '🎨', label: 'Futuristic AI User Interfaces' }
      ]
    }
  },
  {
    id: 'fullstack-wizard',
    name: 'Full Stack Wizard',
    description: 'Synthwave theme, React & Node core, sleek project showcase.',
    badge: '💻 Full Stack',
    data: {
      githubUsername: 'octocat',
      displayName: 'Alex Rivers',
      taglines: [
        "Hello World! I'm a Full Stack Wizard",
        "React • TypeScript • Node.js",
        "Building High Scale Web Apps",
        "Obsessed with UI/UX & Speed"
      ],
      typingColor: 'FF007F',
      statsTheme: 'synthwave',
      skillIcons: ['react', 'ts', 'nextjs', 'tailwind', 'nodejs', 'express', 'postgres', 'mongodb', 'docker', 'vercel'],
      philosophy: 'Crafting ultra-responsive web applications with bulletproof type safety and reactive state management. Delivering speed, beauty, and scale.',
      coreDomains: [
        { emoji: '🌐', label: 'Frontend & Reactive UI' },
        { emoji: '⚙️', label: 'Microservices & REST/GraphQL APIs' },
        { emoji: '🚀', label: 'Performance & Speed Optimization' }
      ]
    }
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & Systems Architect',
    description: 'Radical theme, Docker/K8s/Go/Rust focus, robust infrastructure.',
    badge: '⚡ Cloud & Systems',
    data: {
      githubUsername: 'octocat',
      displayName: 'Cloud Architect',
      taglines: [
        "Systems Architect & Infrastructure Engineer",
        "Kubernetes • Cloud Native • Rust • Go",
        "Automating Distributed Systems",
        "99.999% Availability Mindset"
      ],
      typingColor: '00D2FF',
      statsTheme: 'radical',
      skillIcons: ['go', 'rust', 'docker', 'aws', 'gcp', 'linux', 'bash', 'postgres', 'redis', 'git'],
      philosophy: 'Designing resilient distributed infrastructure, zero-downtime deployment pipelines, and high-performance backend microservices.',
      coreDomains: [
        { emoji: '☁️', label: 'Distributed Infrastructure' },
        { emoji: '🛡️', label: 'Zero-Trust Security & Automation' },
        { emoji: '⚡', label: 'High Performance Native Binaries' }
      ]
    }
  }
];
