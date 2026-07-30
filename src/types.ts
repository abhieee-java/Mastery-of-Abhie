export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[]; // e.g. ["React", "TypeScript", "Tailwind"]
  repoUrl: string;
  demoUrl?: string;
}

export interface TechCategory {
  category: string; // e.g. "Frontend", "Backend", "Cloud & DevOps"
  items: string[];
}

export interface SocialLink {
  platform: string; // "Portfolio" | "LinkedIn" | "Email" | "X" | "Discord" | "YouTube"
  url: string;
  badgeLogo?: string;
}

export type StatsTheme = 
  | 'tokyonight'
  | 'synthwave'
  | 'radical'
  | 'dracula'
  | 'dark'
  | 'cyberpunk'
  | 'matrix'
  | 'onedark'
  | 'nord';

export interface ProfileData {
  githubUsername: string;
  displayName: string;
  taglines: string[]; // for typing-svg e.g. ["Hi there! I'm Alex", "Full Stack Engineer", "AI Enthusiast"]
  typingColor: string; // hex without # e.g. "00FF66"
  location: string;
  
  // Profile Views Badge
  showProfileViews: boolean;
  profileViewsColor: string;
  
  // About Me
  philosophy: string; // 2-3 sentences
  coreDomains: {
    emoji: string;
    label: string;
  }[];

  // Tech Stack
  skillIcons: string[]; // e.g. ["react", "ts", "tailwind", "nodejs", "python", "docker", "postgres"]
  skillTheme: 'dark' | 'light';
  techCategories: TechCategory[];

  // Projects
  projects: Project[];

  // GitHub Analytics
  statsTheme: StatsTheme;
  showStats: boolean;
  showTopLangs: boolean;
  showStreak: boolean;
  showTrophies: boolean;
  showSnake: boolean;

  // Connect & Footer
  socialLinks: SocialLink[];
  footerBannerColor: string; // e.g. "gradient" or custom colors
}

export interface PresetProfile {
  id: string;
  name: string;
  description: string;
  badge: string;
  data: Partial<ProfileData>;
}
