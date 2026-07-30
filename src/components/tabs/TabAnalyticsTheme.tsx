import React from 'react';
import { BarChart3, Palette, ShieldCheck, Flame, Trophy, Bug } from 'lucide-react';
import { ProfileData, StatsTheme } from '../../types';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

const THEMES: { id: StatsTheme; name: string; bg: string; text: string; border: string }[] = [
  { id: 'tokyonight', name: 'Tokyo Night', bg: 'bg-[#1a1b26]', text: 'text-[#7aa2f7]', border: 'border-[#7aa2f7]/40' },
  { id: 'synthwave', name: 'Synthwave', bg: 'bg-[#2b213a]', text: 'text-[#e2b714]', border: 'border-[#e2b714]/40' },
  { id: 'radical', name: 'Radical', bg: 'bg-[#141321]', text: 'text-[#fe428e]', border: 'border-[#fe428e]/40' },
  { id: 'dracula', name: 'Dracula', bg: 'bg-[#282a36]', text: 'text-[#bd93f9]', border: 'border-[#bd93f9]/40' },
  { id: 'dark', name: 'Dark Mode', bg: 'bg-[#18181b]', text: 'text-[#22c55e]', border: 'border-[#22c55e]/40' },
  { id: 'cyberpunk', name: 'Cyberpunk', bg: 'bg-[#000b1e]', text: 'text-[#00ff66]', border: 'border-[#00ff66]/40' },
  { id: 'matrix', name: 'Matrix', bg: 'bg-[#000000]', text: 'text-[#00ff00]', border: 'border-[#00ff00]/40' },
  { id: 'onedark', name: 'One Dark', bg: 'bg-[#282c34]', text: 'text-[#61afef]', border: 'border-[#61afef]/40' },
];

export const TabAnalyticsTheme: React.FC<TabProps> = ({ profile, setProfile }) => {
  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2">
        <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5 text-[#00FF66]" />
          GITHUB ANALYTICS & DARK THEMES
        </h2>
        <p className="text-[10px] text-[#666] mt-0.5 uppercase">
          Apply a unified dark futuristic theme across all widgets (&hide_border=true)
        </p>
      </div>

      {/* Theme Picker Grid */}
      <div className="space-y-2">
        <label className="text-[10px] uppercase text-[#777] font-bold flex items-center gap-1">
          <Palette className="w-3 h-3 text-[#00FF66]" />
          UNIFIED_STATS_THEME (&theme=)
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {THEMES.map((t) => {
            const isSelected = profile.statsTheme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setProfile((prev) => ({ ...prev, statsTheme: t.id }))}
                className={`p-2.5 border transition-all text-left cursor-pointer ${t.bg} ${
                  isSelected ? `ring-1 ring-[#00FF66] border-[#00FF66]` : 'border-[#222] hover:border-[#333]'
                }`}
              >
                <div className={`text-xs font-bold ${t.text}`}>{t.name}</div>
                <div className="text-[9px] text-[#666] font-mono mt-0.5">{t.id}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Widget Toggles */}
      <div className="space-y-2 pt-1">
        <label className="text-[10px] uppercase text-[#777] font-bold">WIDGET_DISPLAYS</label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {/* Overview Stats */}
          <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-3.5 h-3.5 text-[#00FF66]" />
              <div>
                <div className="text-xs font-bold text-[#eee] uppercase">STATS_CARD</div>
                <div className="text-[9px] text-[#666]">github-readme-stats</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={profile.showStats}
              onChange={(e) => setProfile((prev) => ({ ...prev, showStats: e.target.checked }))}
              className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
            />
          </div>

          {/* Top Languages */}
          <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
              <div>
                <div className="text-xs font-bold text-[#eee] uppercase">TOP_LANGUAGES</div>
                <div className="text-[9px] text-[#666]">Layout: compact</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={profile.showTopLangs}
              onChange={(e) => setProfile((prev) => ({ ...prev, showTopLangs: e.target.checked }))}
              className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
            />
          </div>

          {/* Streak Stats */}
          <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-[#eee] uppercase">STREAK_STATS</div>
                <div className="text-[9px] text-[#666]">github-readme-streak</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={profile.showStreak}
              onChange={(e) => setProfile((prev) => ({ ...prev, showStreak: e.target.checked }))}
              className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
            />
          </div>

          {/* Trophies */}
          <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              <div>
                <div className="text-xs font-bold text-[#eee] uppercase">GITHUB_TROPHIES</div>
                <div className="text-[9px] text-[#666]">github-profile-trophy</div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={profile.showTrophies}
              onChange={(e) => setProfile((prev) => ({ ...prev, showTrophies: e.target.checked }))}
              className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
            />
          </div>

          {/* Contribution Grid Snake */}
          <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between col-span-1 sm:col-span-2">
            <div className="flex items-center gap-2">
              <Bug className="w-3.5 h-3.5 text-[#00FF66]" />
              <div>
                <div className="text-xs font-bold text-[#eee] uppercase">SNAKE_GRID_ANIMATION</div>
                <div className="text-[9px] text-[#666]">
                  github-contribution-grid-snake.svg
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={profile.showSnake}
              onChange={(e) => setProfile((prev) => ({ ...prev, showSnake: e.target.checked }))}
              className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
