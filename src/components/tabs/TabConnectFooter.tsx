import React from 'react';
import { Share2, Plus, Trash2, Image } from 'lucide-react';
import { ProfileData, SocialLink } from '../../types';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

const BANNER_PRESETS = [
  { label: 'Gradient', value: 'gradient' },
  { label: 'Auto Dark', value: 'auto' },
  { label: 'Time Auto', value: 'timeAuto' },
  { label: 'Neon Emerald', value: '00FF66' },
  { label: 'Synthwave Pink', value: 'FF007F' },
  { label: 'Electric Cyan', value: '00D2FF' },
];

export const TabConnectFooter: React.FC<TabProps> = ({ profile, setProfile }) => {
  const handleSocialChange = (index: number, field: keyof SocialLink, value: string) => {
    const updated = [...profile.socialLinks];
    updated[index] = { ...updated[index], [field]: value };
    setProfile((prev) => ({ ...prev, socialLinks: updated }));
  };

  const handleAddSocial = () => {
    setProfile((prev) => ({
      ...prev,
      socialLinks: [
        ...prev.socialLinks,
        { platform: 'Discord', url: 'https://discord.gg/example' }
      ]
    }));
  };

  const handleRemoveSocial = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2">
        <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
          <Share2 className="w-3.5 h-3.5 text-[#00FF66]" />
          CONNECT & FOOTER WAVING BANNER
        </h2>
        <p className="text-[10px] text-[#666] mt-0.5 uppercase">
          Configure contact links and capsule-render waving SVG footer
        </p>
      </div>

      {/* Social Links List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase text-[#777] font-bold">
            CONTACT & SOCIAL LINKS
          </label>
          <button
            onClick={handleAddSocial}
            className="text-[10px] uppercase text-[#00FF66] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            Add Link
          </button>
        </div>

        <div className="space-y-2">
          {profile.socialLinks.map((link, idx) => (
            <div key={idx} className="p-2.5 bg-[#111] border border-[#222] flex flex-col sm:flex-row items-center gap-2">
              <input
                type="text"
                value={link.platform}
                onChange={(e) => handleSocialChange(idx, 'platform', e.target.value)}
                placeholder="Platform (e.g. Portfolio)"
                className="w-full sm:w-1/3 bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#00FF66] font-bold focus:outline-none focus:border-[#00FF66]"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => handleSocialChange(idx, 'url', e.target.value)}
                placeholder="URL (e.g. https://...)"
                className="w-full sm:flex-1 bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] font-mono text-[10px]"
              />
              <button
                onClick={() => handleRemoveSocial(idx)}
                className="p-1 text-[#555] hover:text-rose-400 transition-colors self-end sm:self-center"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Banner Styling */}
      <div className="space-y-2 pt-1">
        <label className="text-[10px] uppercase text-[#777] font-bold flex items-center gap-1">
          <Image className="w-3 h-3 text-[#00FF66]" />
          WAVING_FOOTER_BANNER_COLOR
        </label>

        <div className="flex flex-wrap gap-1.5">
          {BANNER_PRESETS.map((b) => (
            <button
              key={b.value}
              onClick={() => setProfile((prev) => ({ ...prev, footerBannerColor: b.value }))}
              className={`px-2.5 py-1 text-[10px] uppercase font-bold border transition-all cursor-pointer ${
                profile.footerBannerColor === b.value
                  ? 'bg-[#00FF66]/20 border-[#00FF66] text-[#00FF66]'
                  : 'bg-[#111] border-[#222] text-[#777] hover:text-[#eee]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Live Banner Preview */}
        <div className="p-2.5 bg-[#050505] border border-[#222]">
          <span className="block text-[9px] font-mono text-[#555] uppercase mb-1">FOOTER_BANNER_PREVIEW:</span>
          <img
            src={`https://capsule-render.vercel.app/api?type=waving&color=${profile.footerBannerColor || 'gradient'}&customColorList=6,11,20,30,40&height=100&section=footer`}
            alt="Capsule Render Footer"
            className="w-full h-16 object-cover border border-[#222]"
          />
        </div>
      </div>
    </div>
  );
};
