import React from 'react';
import { ProfileData } from '../types';

interface LivePreviewProps {
  profile: ProfileData;
}

export const LivePreview: React.FC<LivePreviewProps> = ({ profile }) => {
  const username = profile.githubUsername.trim() || 'octocat';
  const color = profile.typingColor.replace('#', '') || '00FF66';

  // Typing SVG URL
  const formattedLines = profile.taglines
    .filter((line) => line.trim().length > 0)
    .map((line) => encodeURIComponent(line.trim()).replace(/%20/g, '+'))
    .join(';');
  const typingSvgUrl = `https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=26&duration=4000&pause=1000&color=${color}&center=true&vCenter=true&width=600&height=70&lines=${formattedLines}`;

  // Badges
  const viewsBadgeUrl = `https://komarev.com/ghpvc/?username=${username}&color=${color}&style=flat-square&label=Profile+Views`;
  const locationBadgeUrl = profile.location
    ? `https://img.shields.io/badge/Location-${encodeURIComponent(profile.location).replace(/%20/g, '+')}-${color}?style=flat-square&logo=googlemaps&logoColor=white`
    : '';

  // Skillicons
  const skillIconsUrl = `https://skillicons.dev/icons?i=${profile.skillIcons.join(',')}&theme=${profile.skillTheme}`;

  // Stats
  const statsTheme = profile.statsTheme || 'tokyonight';
  const statsUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${statsTheme}&hide_border=true&count_private=true`;
  const topLangsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${statsTheme}&hide_border=true`;
  const streakUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${statsTheme}&hide_border=true`;
  const trophiesUrl = `https://github-profile-trophy.vercel.app/?username=${username}&theme=${statsTheme}&margin-w=15&margin-h=15&no-frame=true&no-background=false`;

  // Snake
  const snakeUrl = `https://raw.githubusercontent.com/${username}/${username}/output/github-contribution-grid-snake.svg`;

  // Footer Banner
  const footerBannerUrl = `https://capsule-render.vercel.app/api?type=waving&color=${profile.footerBannerColor || 'gradient'}&customColorList=6,11,20,30,40&height=100&section=footer`;

  return (
    <div id="live-preview-container" className="w-full bg-[#080808] text-[#c9d1d9] border border-[#222] p-4 sm:p-7 font-sans shadow-2xl space-y-7 overflow-x-auto">
      {/* Simulation Terminal Header */}
      <div className="flex items-center justify-between border-b border-[#222] pb-3 text-[10px] font-mono text-[#666]">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          <span className="text-[#888] ml-2 font-bold uppercase">README.md — Rendered Simulation</span>
        </div>
        <span className="text-[#00FF66] font-bold">[THEME: HIGH_DENSITY]</span>
      </div>

      {/* 1. Animated Header */}
      <div className="flex justify-center">
        <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
          <img src={typingSvgUrl} alt="Typing SVG Header" className="max-w-full h-auto" />
        </a>
      </div>

      {/* 2. Profile Badges */}
      {(profile.showProfileViews || locationBadgeUrl) && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {profile.showProfileViews && (
            <img src={viewsBadgeUrl} alt="Profile Views" className="h-5" />
          )}
          {locationBadgeUrl && (
            <img src={locationBadgeUrl} alt="Location" className="h-5" />
          )}
        </div>
      )}

      {/* 3. About Me */}
      <section className="space-y-3 border-t border-[#1f1f1f] pt-5">
        <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2 border-b border-[#222] pb-2 font-mono">
          🚀 About Me
        </h2>
        <p className="text-sm text-zinc-300 leading-relaxed font-sans">
          {profile.philosophy}
        </p>

        {profile.coreDomains && profile.coreDomains.length > 0 && (
          <ul className="space-y-1.5 text-sm text-zinc-300 pt-2 list-disc list-inside font-sans">
            {profile.coreDomains.map((domain, idx) => (
              <li key={idx} className="leading-snug">
                <span>{domain.emoji}</span> <strong className="text-zinc-100">{domain.label}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 4. Tech Stack */}
      <section className="space-y-4 border-t border-[#1f1f1f] pt-5">
        <h2 className="text-lg font-bold text-zinc-100 border-b border-[#222] pb-2 font-mono">
          🛠️ Tech Stack & Capabilities
        </h2>

        {profile.skillIcons.length > 0 && (
          <div className="flex justify-center py-2">
            <a href="https://skillicons.dev" target="_blank" rel="noopener noreferrer">
              <img src={skillIconsUrl} alt="Tech Stack Icons" className="max-w-full h-auto" />
            </a>
          </div>
        )}

        {profile.techCategories && profile.techCategories.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse border border-[#222] font-mono">
              <thead>
                <tr className="bg-[#111] border-b border-[#222]">
                  <th className="p-2 border-r border-[#222] font-bold text-[#eee] uppercase">Category</th>
                  <th className="p-2 font-bold text-[#eee] uppercase">Technologies</th>
                </tr>
              </thead>
              <tbody>
                {profile.techCategories.map((cat, idx) => (
                  <tr key={idx} className="border-b border-[#222] hover:bg-[#111]">
                    <td className="p-2 font-bold border-r border-[#222] text-[#00FF66] whitespace-nowrap">
                      {cat.category}
                    </td>
                    <td className="p-2 text-zinc-300">
                      {cat.items.join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* 5. Featured Projects */}
      {profile.projects && profile.projects.length > 0 && (
        <section className="space-y-4 border-t border-[#1f1f1f] pt-5">
          <h2 className="text-lg font-bold text-zinc-100 border-b border-[#222] pb-2 font-mono">
            ⚡ Featured Projects
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse border border-[#222] font-mono">
              <thead>
                <tr className="bg-[#111] border-b border-[#222]">
                  <th className="p-2 border-r border-[#222] font-bold text-[#eee] uppercase">Project</th>
                  <th className="p-2 border-r border-[#222] font-bold text-[#eee] uppercase">Description</th>
                  <th className="p-2 border-r border-[#222] font-bold text-[#eee] uppercase">Tech Stack</th>
                  <th className="p-2 font-bold text-[#eee] uppercase">Links</th>
                </tr>
              </thead>
              <tbody>
                {profile.projects.map((proj, idx) => (
                  <tr key={idx} className="border-b border-[#222] hover:bg-[#111]">
                    <td className="p-2 font-bold border-r border-[#222] text-zinc-100 whitespace-nowrap">
                      {proj.name}
                    </td>
                    <td className="p-2 border-r border-[#222] text-zinc-300 font-sans">
                      {proj.description}
                    </td>
                    <td className="p-2 border-r border-[#222]">
                      <div className="flex flex-wrap gap-1">
                        {proj.techStack.map((tech, tIdx) => (
                          <span key={tIdx} className="px-1.5 py-0.5 bg-[#111] text-[10px] font-mono text-[#00FF66] border border-[#222]">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-2 whitespace-nowrap font-medium text-[#00FF66]">
                      <div className="flex items-center gap-2">
                        {proj.repoUrl && (
                          <a href={proj.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            Repo
                          </a>
                        )}
                        {proj.repoUrl && proj.demoUrl && <span>•</span>}
                        {proj.demoUrl && (
                          <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            Demo
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 6. GitHub Analytics */}
      {(profile.showTrophies || profile.showStats || profile.showTopLangs || profile.showStreak) && (
        <section className="space-y-5 border-t border-[#1f1f1f] pt-5">
          <h2 className="text-lg font-bold text-zinc-100 border-b border-[#222] pb-2 font-mono">
            📈 GitHub Analytics
          </h2>

          {/* Trophies */}
          {profile.showTrophies && (
            <div className="flex justify-center py-1">
              <img src={trophiesUrl} alt="GitHub Trophies" className="max-w-full h-auto" />
            </div>
          )}

          {/* Stats & Top Langs */}
          {(profile.showStats || profile.showTopLangs) && (
            <div className="flex flex-wrap items-center justify-center gap-4">
              {profile.showStats && (
                <img src={statsUrl} alt="GitHub Stats" className="max-w-full h-auto" />
              )}
              {profile.showTopLangs && (
                <img src={topLangsUrl} alt="Top Languages" className="max-w-full h-auto" />
              )}
            </div>
          )}

          {/* Streak */}
          {profile.showStreak && (
            <div className="flex justify-center">
              <img src={streakUrl} alt="GitHub Streak" className="max-w-full h-auto" />
            </div>
          )}
        </section>
      )}

      {/* 7. Contribution Grid Snake */}
      {profile.showSnake && (
        <section className="space-y-3 border-t border-[#1f1f1f] pt-5">
          <h2 className="text-lg font-bold text-zinc-100 border-b border-[#222] pb-2 font-mono">
            🐍 Contribution Snake
          </h2>
          <div className="flex justify-center py-2">
            <div className="p-2 bg-[#111] border border-[#222] text-center">
              <img src={snakeUrl} alt="Snake Animation" className="max-w-full h-auto mx-auto" />
              <p className="text-[10px] text-[#666] mt-2 font-mono">
                Automated contribution snake generated via GitHub Actions workflow
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 8. Connect & Footer Banner */}
      <section className="space-y-4 border-t border-[#1f1f1f] pt-5">
        <h2 className="text-lg font-bold text-zinc-100 border-b border-[#222] pb-2 font-mono">
          📫 Connect With Me
        </h2>

        {profile.socialLinks && profile.socialLinks.length > 0 && (
          <ul className="space-y-1 text-xs text-zinc-300 list-disc list-inside font-mono">
            {profile.socialLinks.map((link, idx) => (
              <li key={idx}>
                <strong>{link.platform}</strong>: {' '}
                <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-[#00FF66] hover:underline">
                  {link.url}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-center pt-3">
          <img src={footerBannerUrl} alt="Waving Footer Banner" className="w-full max-h-24 object-cover" />
        </div>
      </section>

    </div>
  );
};
