import { ProfileData } from '../types';

export function generateGitHubProfileMarkdown(profile: ProfileData): string {
  const username = profile.githubUsername.trim() || 'octocat';
  const color = profile.typingColor.replace('#', '') || '00FF66';
  
  // 1. Animated Header
  // Encode lines parameter: replace space with + and separate lines with ;
  const formattedLines = profile.taglines
    .filter((line) => line.trim().length > 0)
    .map((line) => encodeURIComponent(line.trim()).replace(/%20/g, '+'))
    .join(';');

  const typingSvgUrl = `https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=26&duration=4000&pause=1000&color=${color}&center=true&vCenter=true&width=600&height=70&lines=${formattedLines}`;

  // 2. Profile Badges
  const viewsBadgeUrl = `https://komarev.com/ghpvc/?username=${username}&color=${color}&style=flat-square&label=Profile+Views`;
  const locationBadgeUrl = profile.location
    ? `https://img.shields.io/badge/Location-${encodeURIComponent(profile.location).replace(/%20/g, '+')}-${color}?style=flat-square&logo=googlemaps&logoColor=white`
    : '';

  // 3. Tech Stack Skillicons
  const iconsString = profile.skillIcons.join(',');
  const skillIconsUrl = `https://skillicons.dev/icons?i=${iconsString}&theme=${profile.skillTheme}`;

  // 4. Analytics
  const statsTheme = profile.statsTheme || 'tokyonight';
  const statsUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${statsTheme}&hide_border=true&count_private=true`;
  const topLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${statsTheme}&hide_border=true`;
  const streakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${statsTheme}&hide_border=true`;
  const trophiesUrl = `https://github-profile-trophy.vercel.app/?username=${username}&theme=${statsTheme}&margin-w=15&margin-h=15&no-frame=true&no-background=false`;

  // 5. Snake Animation
  const snakeUrl = `https://raw.githubusercontent.com/${username}/${username}/output/github-contribution-grid-snake.svg`;

  // 6. Footer Capsule Render Banner
  const footerBannerUrl = `https://capsule-render.vercel.app/api?type=waving&color=${profile.footerBannerColor || 'gradient'}&customColorList=6,11,20,30,40&height=100&section=footer`;

  // Construct Markdown
  const markdownSections: string[] = [];

  // Section 1: Animated Header
  markdownSections.push(
    `<p align="center">\n  <a href="https://github.com/${username}">\n    <img src="${typingSvgUrl}" alt="Typing SVG Header" />\n  </a>\n</p>`
  );

  // Section 2: Profile Badges
  const badges: string[] = [];
  if (profile.showProfileViews) {
    badges.push(`<a href="https://github.com/${username}"><img src="${viewsBadgeUrl}" alt="Profile Views" /></a>`);
  }
  if (locationBadgeUrl) {
    badges.push(`<img src="${locationBadgeUrl}" alt="Location" />`);
  }
  if (badges.length > 0) {
    markdownSections.push(`<p align="center">\n  ${badges.join('\n  ')}\n</p>`);
  }

  // Section 3: About Me
  let aboutMeSection = `## 🚀 About Me\n\n${profile.philosophy.trim()}\n\n`;
  if (profile.coreDomains && profile.coreDomains.length > 0) {
    const domainBullets = profile.coreDomains
      .filter((d) => d.label.trim().length > 0)
      .map((d) => `- ${d.emoji} **${d.label.trim()}**`)
      .join('\n');
    aboutMeSection += `${domainBullets}\n`;
  }
  markdownSections.push(aboutMeSection);

  // Section 4: Tech Stack & Capabilities
  let techStackSection = `## 🛠️ Tech Stack & Capabilities\n\n`;
  if (profile.skillIcons.length > 0) {
    techStackSection += `<p align="center">\n  <a href="https://skillicons.dev">\n    <img src="${skillIconsUrl}" alt="Tech Stack Icons" />\n  </a>\n</p>\n\n`;
  }

  if (profile.techCategories && profile.techCategories.length > 0) {
    techStackSection += `| Category | Technologies |\n| :--- | :--- |\n`;
    profile.techCategories.forEach((cat) => {
      if (cat.category.trim() && cat.items.length > 0) {
        techStackSection += `| **${cat.category.trim()}** | ${cat.items.join(', ')} |\n`;
      }
    });
  }
  markdownSections.push(techStackSection);

  // Section 5: Featured Projects
  if (profile.projects && profile.projects.length > 0) {
    let projectsSection = `## ⚡ Featured Projects\n\n`;
    projectsSection += `| Project | Description | Tech Stack | Links |\n| :--- | :--- | :--- | :--- |\n`;

    profile.projects.forEach((proj) => {
      if (proj.name.trim()) {
        const formattedTech = proj.techStack
          .map((tech) => `\`${tech.trim()}\``)
          .join(' ');
        
        const links: string[] = [];
        if (proj.repoUrl.trim()) {
          links.push(`[Repo](${proj.repoUrl.trim()})`);
        }
        if (proj.demoUrl && proj.demoUrl.trim()) {
          links.push(`[Live Demo](${proj.demoUrl.trim()})`);
        }
        const linksStr = links.length > 0 ? links.join(' • ') : '-';

        projectsSection += `| **${proj.name.trim()}** | ${proj.description.trim()} | ${formattedTech} | ${linksStr} |\n`;
      }
    });
    markdownSections.push(projectsSection);
  }

  // Section 6: GitHub Analytics
  const analyticsBlocks: string[] = [];
  if (profile.showTrophies) {
    analyticsBlocks.push(`### 🏆 GitHub Trophies\n\n<p align="center">\n  <a href="https://github.com/${username}">\n    <img src="${trophiesUrl}" alt="GitHub Trophies" />\n  </a>\n</p>`);
  }

  const statsCards: string[] = [];
  if (profile.showStats) {
    statsCards.push(`<a href="https://github.com/${username}"><img src="${statsUrl}" alt="GitHub Stats" /></a>`);
  }
  if (profile.showTopLangs) {
    statsCards.push(`<a href="https://github.com/${username}"><img src="${topLangsUrl}" alt="Top Languages" /></a>`);
  }
  if (statsCards.length > 0) {
    analyticsBlocks.push(`### 📊 GitHub Overview\n\n<p align="center">\n  ${statsCards.join('\n  ')}\n</p>`);
  }

  if (profile.showStreak) {
    analyticsBlocks.push(`### 🔥 Contribution Streak\n\n<p align="center">\n  <a href="https://github.com/${username}">\n    <img src="${streakUrl}" alt="GitHub Streak" />\n  </a>\n</p>`);
  }

  if (analyticsBlocks.length > 0) {
    markdownSections.push(`## 📈 GitHub Analytics\n\n` + analyticsBlocks.join('\n\n'));
  }

  // Section 7: Snake Game Animation
  if (profile.showSnake) {
    markdownSections.push(
      `## 🐍 Contribution Snake\n\n<p align="center">\n  <img src="${snakeUrl}" alt="Snake Animation" />\n</p>`
    );
  }

  // Section 8: Footer & Connect Section
  let footerSection = `## 📫 Connect With Me\n\n`;
  if (profile.socialLinks && profile.socialLinks.length > 0) {
    profile.socialLinks.forEach((link) => {
      if (link.platform.trim() && link.url.trim()) {
        footerSection += `- 🌐 **${link.platform.trim()}**: [${link.url.trim()}](${link.url.trim()})\n`;
      }
    });
    footerSection += `\n`;
  }

  footerSection += `<p align="center">\n  <img src="${footerBannerUrl}" alt="Waving Footer Banner" />\n</p>`;
  markdownSections.push(footerSection);

  return markdownSections.join('\n\n');
}
