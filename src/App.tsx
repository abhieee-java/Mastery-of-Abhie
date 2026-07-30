/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { EditorSidebar, TabType } from './components/EditorSidebar';
import { TabHeaderTyping } from './components/tabs/TabHeaderTyping';
import { TabAboutPhilosophy } from './components/tabs/TabAboutPhilosophy';
import { TabTechStack } from './components/tabs/TabTechStack';
import { TabProjects } from './components/tabs/TabProjects';
import { TabAnalyticsTheme } from './components/tabs/TabAnalyticsTheme';
import { TabConnectFooter } from './components/tabs/TabConnectFooter';
import { LivePreview } from './components/LivePreview';
import { MarkdownOutput } from './components/MarkdownOutput';
import { SnakeWorkflowModal } from './components/SnakeWorkflowModal';
import { DEFAULT_PROFILE } from './data/defaults';
import { generateGitHubProfileMarkdown } from './utils/markdownGenerator';
import { ProfileData, PresetProfile } from './types';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [activeTab, setActiveTab] = useState<TabType>('header');
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [isSnakeModalOpen, setIsSnakeModalOpen] = useState(false);

  // Generate real-time Markdown
  const markdown = useMemo(() => {
    return generateGitHubProfileMarkdown(profile);
  }, [profile]);

  const handleSelectPreset = (preset: PresetProfile) => {
    setProfile((prev) => ({
      ...prev,
      ...preset.data,
      githubUsername: prev.githubUsername || 'octocat'
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col font-mono selection:bg-[#00FF66]/30">
      {/* Top Header Navigation */}
      <Header
        profile={profile}
        setProfile={setProfile}
        markdown={markdown}
        onSelectPreset={handleSelectPreset}
        onOpenSnakeModal={() => setIsSnakeModalOpen(true)}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 flex flex-col lg:flex-row gap-5 mb-8">
        
        {/* Left Control Panel */}
        <div className="w-full lg:w-[480px] bg-[#0a0a0a] border border-[#222] overflow-hidden flex flex-col shrink-0 shadow-2xl">
          <div className="flex flex-col lg:flex-row flex-1">
            <EditorSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="flex-1 p-4 sm:p-5 overflow-y-auto max-h-[calc(100vh-170px)] bg-[#080808]">
              {activeTab === 'header' && (
                <TabHeaderTyping profile={profile} setProfile={setProfile} />
              )}
              {activeTab === 'about' && (
                <TabAboutPhilosophy profile={profile} setProfile={setProfile} />
              )}
              {activeTab === 'skills' && (
                <TabTechStack profile={profile} setProfile={setProfile} />
              )}
              {activeTab === 'projects' && (
                <TabProjects profile={profile} setProfile={setProfile} />
              )}
              {activeTab === 'analytics' && (
                <TabAnalyticsTheme profile={profile} setProfile={setProfile} />
              )}
              {activeTab === 'connect' && (
                <TabConnectFooter profile={profile} setProfile={setProfile} />
              )}
            </div>
          </div>
        </div>

        {/* Right Preview / Markdown Viewer */}
        <div className="flex-1 flex flex-col min-w-0">
          {viewMode === 'preview' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] text-[#777] px-1 uppercase tracking-widest font-mono">
                <span className="flex items-center gap-1.5 text-[#00FF66] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#00FF66] shadow-[0_0_6px_#00FF66] animate-pulse" />
                  LIVE GITHUB SIMULATION // HIGH_DENSITY_RENDER
                </span>
                <span className="hidden sm:inline text-[#555]">TARGET: GITHUB_SPECIAL_REPO / README.MD</span>
              </div>
              <LivePreview profile={profile} />
            </div>
          ) : (
            <div className="space-y-2 h-full">
              <div className="flex items-center justify-between text-[10px] text-[#777] px-1 uppercase tracking-widest font-mono">
                <span className="flex items-center gap-1.5 text-[#00FF66] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#00FF66] shadow-[0_0_6px_#00FF66]" />
                  RAW MARKDOWN SOURCE // ENCODED_UTF8
                </span>
                <span className="text-[#555]">READY FOR PASTE</span>
              </div>
              <MarkdownOutput markdown={markdown} />
            </div>
          )}
        </div>

      </main>

      {/* Bottom Live Console Ticker Bar (High Density Theme) */}
      <footer className="fixed bottom-0 left-0 right-0 h-7 bg-[#00FF66] text-[#050505] flex items-center justify-between px-4 text-[10px] font-black italic tracking-wider font-mono z-50 border-t border-[#00FF66]/80 overflow-hidden select-none">
        <div className="flex items-center gap-4 truncate">
          <span className="flex items-center gap-1.5 shrink-0 bg-[#050505] text-[#00FF66] px-2 py-0.5 not-italic text-[9px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF66] animate-ping" />
            LIVE ENGINE
          </span>
          <span className="truncate">
            &gt;&gt; GENERATING ANIMATED SVG BLOCKS... SHIELDS.IO, GITHUB-STATS, CAPSULE-RENDER, SKILLICONS... STATUS: OK
          </span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[9px] not-italic font-bold tracking-widest shrink-0">
          <span>ENCODING: UTF-8</span>
          <span>COMPRESSION: NONE</span>
          <span>USER: @{profile.githubUsername || 'octocat'}</span>
        </div>
      </footer>

      {/* Snake Workflow Guide Modal */}
      <SnakeWorkflowModal
        username={profile.githubUsername || 'octocat'}
        isOpen={isSnakeModalOpen}
        onClose={() => setIsSnakeModalOpen(false)}
      />
    </div>
  );
}
