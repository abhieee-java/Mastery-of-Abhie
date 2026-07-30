import React, { useState } from 'react';
import { Sparkles, Download, Copy, Check, Github, Zap, RefreshCw, FileCode, Play } from 'lucide-react';
import { ProfileData, PresetProfile } from '../types';
import { PRESETS } from '../data/defaults';

interface HeaderProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
  markdown: string;
  onSelectPreset: (preset: PresetProfile) => void;
  onOpenSnakeModal: () => void;
  viewMode: 'preview' | 'code';
  setViewMode: (mode: 'preview' | 'code') => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  setProfile,
  markdown,
  onSelectPreset,
  onOpenSnakeModal,
  viewMode,
  setViewMode,
}) => {
  const [githubInput, setGithubInput] = useState('');
  const [isFetchingGitHub, setIsFetchingGitHub] = useState(false);
  const [isAiPolishing, setIsAiPolishing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const handleFetchGitHub = async () => {
    const userToFetch = githubInput.trim() || profile.githubUsername;
    if (!userToFetch) return;

    setIsFetchingGitHub(true);
    setFetchError(null);

    try {
      const res = await fetch(`/api/github-user/${userToFetch}`);
      if (!res.ok) {
        throw new Error('User not found on GitHub');
      }
      const data = await res.json();

      setProfile((prev) => ({
        ...prev,
        githubUsername: data.username,
        displayName: data.name || prev.displayName,
        philosophy: data.bio || prev.philosophy,
        location: data.location || prev.location,
        taglines: [
          `Hi there! I'm ${data.name || data.username}`,
          `GitHub Profile: ${data.publicRepos} Repositories`,
          `Building High Quality Open Source Code`
        ],
        projects: data.projects && data.projects.length > 0 ? data.projects : prev.projects
      }));
    } catch (err: any) {
      setFetchError(err.message || 'Failed to fetch GitHub profile');
    } finally {
      setIsFetchingGitHub(false);
    }
  };

  const handleAiPolish = async () => {
    setIsAiPolishing(true);
    try {
      const res = await fetch('/api/ai-enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Enhance profile for ${profile.displayName} (${profile.githubUsername})`,
          currentProfile: profile
        })
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'AI Polish failed');
      }

      const data = await res.json();
      if (data.enhanced) {
        const e = data.enhanced;
        setProfile((prev) => ({
          ...prev,
          displayName: e.displayName || prev.displayName,
          taglines: e.taglines && e.taglines.length > 0 ? e.taglines : prev.taglines,
          philosophy: e.philosophy || prev.philosophy,
          coreDomains: e.coreDomains && e.coreDomains.length === 3 ? e.coreDomains : prev.coreDomains,
          skillIcons: e.suggestedSkills && e.suggestedSkills.length > 0 ? e.suggestedSkills : prev.skillIcons
        }));
      }
    } catch (err: any) {
      alert(err.message || 'AI Enhancement failed. Please check GEMINI_API_KEY.');
    } finally {
      setIsAiPolishing(false);
    }
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `README.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <header id="app-header" className="sticky top-0 z-40 bg-[#0a0a0a] border-b border-[#222] px-4 py-2.5 font-mono select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#00FF66] rounded-full shadow-[0_0_8px_#00FF66] shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-widest text-[#00FF66] uppercase">
                  GH_ARCHITECT // v2.0.4_STABLE
                </span>
                <span className="text-[9px] uppercase tracking-tighter font-semibold px-1.5 py-0.5 bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30 hidden sm:inline-block">
                  LIVE_ENGINE
                </span>
              </div>
              <p className="text-[10px] text-[#666] uppercase tracking-tight hidden sm:block">
                High-Density Animated & AI Profile Architect
              </p>
            </div>
          </div>

          {/* View Mode Toggle for Mobile */}
          <div className="flex md:hidden items-center p-0.5 bg-[#111] border border-[#222]">
            <button
              id="view-mode-preview-mobile"
              onClick={() => setViewMode('preview')}
              className={`px-2 py-0.5 text-[10px] uppercase font-bold transition-all ${
                viewMode === 'preview' ? 'bg-[#00FF66] text-[#050505]' : 'text-[#777] hover:text-[#eee]'
              }`}
            >
              Preview
            </button>
            <button
              id="view-mode-code-mobile"
              onClick={() => setViewMode('code')}
              className={`px-2 py-0.5 text-[10px] uppercase font-bold transition-all ${
                viewMode === 'code' ? 'bg-[#00FF66] text-[#050505]' : 'text-[#777] hover:text-[#eee]'
              }`}
            >
              Markdown
            </button>
          </div>
        </div>

        {/* Quick GitHub Search & Presets */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {/* GitHub Fetch Box */}
          <div className="flex items-center bg-[#111] border border-[#333] text-xs focus-within:border-[#00FF66] transition-colors">
            <input
              id="github-username-input"
              type="text"
              placeholder="@github_username..."
              value={githubInput}
              onChange={(e) => setGithubInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleFetchGitHub()}
              className="bg-transparent px-2 py-1 text-[#00FF66] placeholder-[#555] focus:outline-none w-32 sm:w-40 text-xs font-mono"
            />
            <button
              id="fetch-github-btn"
              onClick={handleFetchGitHub}
              disabled={isFetchingGitHub}
              className="px-2 py-1 bg-[#222] hover:bg-[#00FF66] hover:text-[#050505] text-[#aaa] text-[10px] font-bold uppercase flex items-center gap-1 transition-all disabled:opacity-50"
            >
              {isFetchingGitHub ? (
                <RefreshCw className="w-3 h-3 animate-spin text-[#00FF66]" />
              ) : (
                <Zap className="w-3 h-3 text-[#00FF66]" />
              )}
              <span>Import</span>
            </button>
          </div>

          {/* Preset Selector */}
          <select
            id="preset-selector"
            onChange={(e) => {
              const selected = PRESETS.find((p) => p.id === e.target.value);
              if (selected) onSelectPreset(selected);
            }}
            defaultValue=""
            className="bg-[#111] border border-[#333] text-[#aaa] text-[11px] font-mono px-2 py-1 focus:outline-none focus:border-[#00FF66] cursor-pointer"
          >
            <option value="" disabled>Presets...</option>
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* AI Polish Button */}
          <button
            id="ai-polish-btn"
            onClick={handleAiPolish}
            disabled={isAiPolishing}
            className="px-2.5 py-1 bg-[#00FF66]/10 hover:bg-[#00FF66]/20 border border-[#00FF66]/40 text-[#00FF66] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all disabled:opacity-50 shrink-0 cursor-pointer"
            title="Use Gemini AI to polish your profile parameters"
          >
            <Sparkles className={`w-3 h-3 text-[#00FF66] ${isAiPolishing ? 'animate-spin' : ''}`} />
            <span>AI Polish</span>
          </button>
        </div>

        {/* View Mode Desktop & Primary Action Buttons */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          {/* Desktop Toggle View */}
          <div className="hidden md:flex items-center p-0.5 bg-[#111] border border-[#222]">
            <button
              id="view-mode-preview-desktop"
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1 text-[10px] uppercase font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'preview' ? 'bg-[#00FF66] text-[#050505]' : 'text-[#777] hover:text-[#eee]'
              }`}
            >
              <Play className="w-3 h-3" />
              Live Preview
            </button>
            <button
              id="view-mode-code-desktop"
              onClick={() => setViewMode('code')}
              className={`px-3 py-1 text-[10px] uppercase font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'code' ? 'bg-[#00FF66] text-[#050505]' : 'text-[#777] hover:text-[#eee]'
              }`}
            >
              <FileCode className="w-3 h-3" />
              Markdown Code
            </button>
          </div>

          {/* Snake Guide Modal Trigger */}
          <button
            id="snake-guide-btn"
            onClick={onOpenSnakeModal}
            className="px-2 py-1 bg-[#111] hover:bg-[#222] border border-[#333] text-[#aaa] text-[10px] font-bold uppercase transition-all"
            title="GitHub Snake Action setup guide"
          >
            🐍 Snake
          </button>

          {/* Copy Markdown Button */}
          <button
            id="copy-markdown-btn"
            onClick={handleCopyMarkdown}
            className="px-3 py-1 bg-[#00FF66] hover:bg-white text-[#050505] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,102,0.2)]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#050505]" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#050505]" />
                <span>DEPLOY CODE</span>
              </>
            )}
          </button>

          {/* Download README.md */}
          <button
            id="download-readme-btn"
            onClick={handleDownloadMarkdown}
            className="p-1 bg-[#111] hover:bg-[#222] border border-[#333] text-[#aaa] text-xs transition-all"
            title="Download README.md file"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {fetchError && (
        <div className="max-w-7xl mx-auto mt-2 text-[11px] font-mono text-rose-400 bg-rose-950/40 border border-rose-500/30 px-3 py-1">
          [ERROR]: {fetchError}
        </div>
      )}
    </header>
  );
};
