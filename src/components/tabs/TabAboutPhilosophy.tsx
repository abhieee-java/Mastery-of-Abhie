import React from 'react';
import { UserCheck } from 'lucide-react';
import { ProfileData } from '../../types';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

const EMOJI_SUGGESTIONS = ['🤖', '💻', '⚡', '🧠', '⚙️', '🛡️', '🌐', '🎨', '🚀', '☁️', '📊', '🔧'];

export const TabAboutPhilosophy: React.FC<TabProps> = ({ profile, setProfile }) => {
  const handleDomainChange = (index: number, field: 'emoji' | 'label', value: string) => {
    const updated = [...profile.coreDomains];
    if (!updated[index]) {
      updated[index] = { emoji: '💻', label: '' };
    }
    updated[index] = { ...updated[index], [field]: value };
    setProfile((prev) => ({ ...prev, coreDomains: updated }));
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2">
        <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
          <UserCheck className="w-3.5 h-3.5 text-[#00FF66]" />
          ABOUT ME & ENGINEERING PHILOSOPHY
        </h2>
        <p className="text-[10px] text-[#666] mt-0.5 uppercase">
          Introduction bio & 3-bullet core focus domains
        </p>
      </div>

      {/* Philosophy Bio */}
      <div>
        <label className="block text-[10px] uppercase text-[#777] mb-1 font-bold">
          PHILOSOPHY_BIO (2-3 SENTENCES)
        </label>
        <textarea
          rows={4}
          value={profile.philosophy}
          onChange={(e) => setProfile((prev) => ({ ...prev, philosophy: e.target.value }))}
          placeholder="I build high-performance, resilient web platforms and intelligent AI services..."
          className="w-full bg-[#111] border border-[#333] p-2.5 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] leading-relaxed font-sans"
        />
      </div>

      {/* Core Domains (3 Bullets) */}
      <div className="space-y-2">
        <label className="block text-[10px] uppercase text-[#777] font-bold">
          CORE_FOCUS_DOMAINS (3 BULLETS)
        </label>

        {[0, 1, 2].map((idx) => {
          const domain = profile.coreDomains[idx] || { emoji: '💻', label: '' };
          return (
            <div key={idx} className="p-2.5 bg-[#111] border border-[#222] space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#555]">0{idx + 1}</span>
                <input
                  type="text"
                  value={domain.emoji}
                  onChange={(e) => handleDomainChange(idx, 'emoji', e.target.value)}
                  className="w-10 bg-[#080808] border border-[#333] py-1 text-center text-xs focus:outline-none focus:border-[#00FF66]"
                  placeholder="🤖"
                />
                <input
                  type="text"
                  value={domain.label}
                  onChange={(e) => handleDomainChange(idx, 'label', e.target.value)}
                  placeholder="e.g. AI & Generative Systems"
                  className="flex-1 bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66]"
                />
              </div>

              {/* Emoji quick picks */}
              <div className="flex flex-wrap gap-1 items-center pt-0.5">
                <span className="text-[9px] text-[#555] uppercase">PICK:</span>
                {EMOJI_SUGGESTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => handleDomainChange(idx, 'emoji', emoji)}
                    className="w-5 h-5 bg-[#1a1a1a] hover:bg-[#222] text-[10px] flex items-center justify-center transition-all cursor-pointer border border-[#222]"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
