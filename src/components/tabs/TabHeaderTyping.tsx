import React from 'react';
import { Plus, Trash2, Eye, MapPin, User, Sparkles } from 'lucide-react';
import { ProfileData } from '../../types';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

const COLOR_PRESETS = [
  { name: 'Neon Green', hex: '00FF66' },
  { name: 'Synthwave Pink', hex: 'FF007F' },
  { name: 'Electric Cyan', hex: '00D2FF' },
  { name: 'Amber Gold', hex: 'FFB800' },
  { name: 'Cyber Purple', hex: 'A855F7' },
  { name: 'Pure White', hex: 'FFFFFF' },
];

export const TabHeaderTyping: React.FC<TabProps> = ({ profile, setProfile }) => {
  const handleTaglineChange = (index: number, value: string) => {
    const updated = [...profile.taglines];
    updated[index] = value;
    setProfile((prev) => ({ ...prev, taglines: updated }));
  };

  const handleAddTagline = () => {
    setProfile((prev) => ({
      ...prev,
      taglines: [...prev.taglines, "New Tagline Here"]
    }));
  };

  const handleRemoveTagline = (index: number) => {
    if (profile.taglines.length <= 1) return;
    const updated = profile.taglines.filter((_, i) => i !== index);
    setProfile((prev) => ({ ...prev, taglines: updated }));
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2">
        <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#00FF66]" />
          ANIMATED HEADER & TYPING SVG
        </h2>
        <p className="text-[10px] text-[#666] mt-0.5 uppercase">
          Configure typing header lines & identity parameters
        </p>
      </div>

      {/* Identity Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] uppercase text-[#777] mb-1 flex items-center gap-1 font-bold">
            <User className="w-3 h-3 text-[#00FF66]" />
            GITHUB_USERNAME
          </label>
          <input
            type="text"
            value={profile.githubUsername}
            onChange={(e) => setProfile((prev) => ({ ...prev, githubUsername: e.target.value }))}
            placeholder="octocat"
            className="w-full bg-[#111] border border-[#333] px-2.5 py-1.5 text-xs text-[#00FF66] focus:outline-none focus:border-[#00FF66] font-mono"
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase text-[#777] mb-1 font-bold">
            DISPLAY_NAME
          </label>
          <input
            type="text"
            value={profile.displayName}
            onChange={(e) => setProfile((prev) => ({ ...prev, displayName: e.target.value }))}
            placeholder="Alex Rivers"
            className="w-full bg-[#111] border border-[#333] px-2.5 py-1.5 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66]"
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase text-[#777] mb-1 flex items-center gap-1 font-bold">
            <MapPin className="w-3 h-3 text-[#00FF66]" />
            LOCATION_BADGE
          </label>
          <input
            type="text"
            value={profile.location}
            onChange={(e) => setProfile((prev) => ({ ...prev, location: e.target.value }))}
            placeholder="San Francisco, CA"
            className="w-full bg-[#111] border border-[#333] px-2.5 py-1.5 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66]"
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase text-[#777] mb-1 font-bold">
            TYPING_COLOR_HEX
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={profile.typingColor}
              onChange={(e) => setProfile((prev) => ({ ...prev, typingColor: e.target.value.replace('#', '') }))}
              placeholder="00FF66"
              className="w-24 bg-[#111] border border-[#333] px-2.5 py-1.5 text-xs text-[#00FF66] focus:outline-none focus:border-[#00FF66] font-mono uppercase"
            />
            <div
              className="w-6 h-6 border border-[#333] shrink-0 shadow-[0_0_6px_rgba(0,255,102,0.2)]"
              style={{ backgroundColor: `#${profile.typingColor}` }}
            />
          </div>
        </div>
      </div>

      {/* Color Presets */}
      <div>
        <span className="block text-[10px] uppercase text-[#666] font-bold mb-1.5">COLOR_PRESETS:</span>
        <div className="flex flex-wrap gap-1.5">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.hex}
              onClick={() => setProfile((prev) => ({ ...prev, typingColor: preset.hex, profileViewsColor: preset.hex }))}
              className={`px-2 py-0.5 text-[10px] font-mono flex items-center gap-1 border transition-all uppercase cursor-pointer ${
                profile.typingColor.toUpperCase() === preset.hex.toUpperCase()
                  ? 'bg-[#00FF66]/20 border-[#00FF66] text-[#00FF66] font-bold'
                  : 'bg-[#111] border-[#222] text-[#888] hover:text-[#eee]'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: `#${preset.hex}` }} />
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Typing Lines */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase text-[#777] font-bold">
            TYPING_SVG_LINES (&lines=)
          </label>
          <button
            onClick={handleAddTagline}
            className="text-[10px] uppercase text-[#00FF66] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            Add Line
          </button>
        </div>

        <div className="space-y-1.5">
          {profile.taglines.map((tagline, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-[#555] w-4 text-right">0{idx + 1}</span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => handleTaglineChange(idx, e.target.value)}
                placeholder="Type tagline..."
                className="flex-1 bg-[#111] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66]"
              />
              <button
                onClick={() => handleRemoveTagline(idx)}
                disabled={profile.taglines.length <= 1}
                className="p-1 text-[#555] hover:text-rose-400 disabled:opacity-30 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Views Badge Toggle */}
      <div className="p-2.5 bg-[#111] border border-[#222] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-3.5 h-3.5 text-[#00FF66]" />
          <div>
            <div className="text-xs font-bold text-[#eee] uppercase">PROFILE_VIEWS_COUNTER</div>
            <div className="text-[9px] text-[#666]">komarev.com/ghpvc badge</div>
          </div>
        </div>
        <input
          type="checkbox"
          checked={profile.showProfileViews}
          onChange={(e) => setProfile((prev) => ({ ...prev, showProfileViews: e.target.checked }))}
          className="w-3.5 h-3.5 accent-[#00FF66] cursor-pointer"
        />
      </div>
    </div>
  );
};
