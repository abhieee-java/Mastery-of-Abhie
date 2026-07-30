import React, { useState } from 'react';
import { Wrench, Search, Plus, Trash2, Check } from 'lucide-react';
import { ProfileData } from '../../types';
import { ALL_SKILL_ICONS } from '../../data/defaults';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

export const TabTechStack: React.FC<TabProps> = ({ profile, setProfile }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSkillIcon = (iconId: string) => {
    setProfile((prev) => {
      const exists = prev.skillIcons.includes(iconId);
      const updated = exists
        ? prev.skillIcons.filter((id) => id !== iconId)
        : [...prev.skillIcons, iconId];
      return { ...prev, skillIcons: updated };
    });
  };

  const filteredIcons = ALL_SKILL_ICONS.filter(
    (icon) =>
      icon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      icon.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCategoryChange = (index: number, field: 'category' | 'items', value: any) => {
    const updated = [...profile.techCategories];
    if (field === 'items') {
      const arrayItems = typeof value === 'string' ? value.split(',').map((s) => s.trim()) : value;
      updated[index] = { ...updated[index], items: arrayItems };
    } else {
      updated[index] = { ...updated[index], category: value };
    }
    setProfile((prev) => ({ ...prev, techCategories: updated }));
  };

  const handleAddCategory = () => {
    setProfile((prev) => ({
      ...prev,
      techCategories: [
        ...prev.techCategories,
        { category: 'New Category', items: ['Tool 1', 'Tool 2'] }
      ]
    }));
  };

  const handleRemoveCategory = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      techCategories: prev.techCategories.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2">
        <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
          <Wrench className="w-3.5 h-3.5 text-[#00FF66]" />
          TECH STACK & CAPABILITIES
        </h2>
        <p className="text-[10px] text-[#666] mt-0.5 uppercase">
          SkillIcons.dev visual banner & categorized capabilities table
        </p>
      </div>

      {/* Skillicons visual selector */}
      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label className="text-[10px] uppercase text-[#777] font-bold">
            SKILLICONS_BANNER ({profile.skillIcons.length} SELECTED)
          </label>
          <div className="flex items-center gap-2">
            <span className="text-[9px] text-[#666] uppercase">THEME:</span>
            <button
              onClick={() => setProfile((prev) => ({ ...prev, skillTheme: prev.skillTheme === 'dark' ? 'light' : 'dark' }))}
              className="px-2 py-0.5 bg-[#111] border border-[#333] text-[#00FF66] text-[10px] uppercase font-mono font-bold cursor-pointer"
            >
              {profile.skillTheme}
            </button>
          </div>
        </div>

        {/* Selected Skillicons Preview */}
        {profile.skillIcons.length > 0 && (
          <div className="p-2.5 bg-[#111] border border-[#222]">
            <span className="block text-[9px] uppercase font-mono text-[#555] mb-1">LIVE ICON BANNER PREVIEW:</span>
            <div className="overflow-x-auto py-1">
              <img
                src={`https://skillicons.dev/icons?i=${profile.skillIcons.join(',')}&theme=${profile.skillTheme}`}
                alt="Skillicons Preview"
                className="h-9 object-contain"
              />
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="w-3 h-3 text-[#555] absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Filter icons (react, ts, python, docker...)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#111] border border-[#333] pl-7 pr-2.5 py-1.5 text-xs text-[#00FF66] focus:outline-none focus:border-[#00FF66]"
          />
        </div>

        {/* Icon Chips Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-48 overflow-y-auto p-1 bg-[#050505] border border-[#222]">
          {filteredIcons.map((icon) => {
            const isSelected = profile.skillIcons.includes(icon.id);
            return (
              <button
                key={icon.id}
                onClick={() => toggleSkillIcon(icon.id)}
                className={`flex items-center justify-between px-2 py-1 text-[10px] font-mono transition-all text-left border cursor-pointer ${
                  isSelected
                    ? 'bg-[#00FF66]/20 border-[#00FF66] text-[#00FF66] font-bold'
                    : 'bg-[#111] border-[#222] text-[#888] hover:text-[#eee]'
                }`}
              >
                <span className="truncate">{icon.name}</span>
                {isSelected && <Check className="w-3 h-3 text-[#00FF66] shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categorized Table Editor */}
      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase text-[#777] font-bold">
            CATEGORIZED_CAPABILITIES_TABLE
          </label>
          <button
            onClick={handleAddCategory}
            className="text-[10px] uppercase text-[#00FF66] hover:underline flex items-center gap-0.5 font-bold cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            Add Row
          </button>
        </div>

        <div className="space-y-2">
          {profile.techCategories.map((cat, idx) => (
            <div key={idx} className="p-2.5 bg-[#111] border border-[#222] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={cat.category}
                  onChange={(e) => handleCategoryChange(idx, 'category', e.target.value)}
                  placeholder="Category Name"
                  className="bg-[#080808] border border-[#333] px-2 py-1 text-xs text-[#00FF66] font-bold focus:outline-none focus:border-[#00FF66] w-2/5"
                />
                <button
                  onClick={() => handleRemoveCategory(idx)}
                  className="p-1 text-[#555] hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <input
                  type="text"
                  value={cat.items.join(', ')}
                  onChange={(e) => handleCategoryChange(idx, 'items', e.target.value)}
                  placeholder="Comma-separated items (e.g. React 19, TypeScript, Tailwind CSS)"
                  className="w-full bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
