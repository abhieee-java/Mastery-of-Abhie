import React from 'react';
import { Type, User, Wrench, FolderGit2, BarChart2, Share2 } from 'lucide-react';

export type TabType = 'header' | 'about' | 'skills' | 'projects' | 'analytics' | 'connect';

interface EditorSidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const EditorSidebar: React.FC<EditorSidebarProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'header', label: 'Header & Typing', icon: <Type className="w-4 h-4" /> },
    { id: 'about', label: 'About & Philosophy', icon: <User className="w-4 h-4" /> },
    { id: 'skills', label: 'Tech Stack', icon: <Wrench className="w-4 h-4" /> },
    { id: 'projects', label: 'Featured Projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics & Theme', icon: <BarChart2 className="w-4 h-4" /> },
    { id: 'connect', label: 'Connect & Footer', icon: <Share2 className="w-4 h-4" /> },
  ];

  return (
    <aside id="editor-sidebar" className="w-full lg:w-56 bg-[#0a0a0a] border-b lg:border-b-0 lg:border-r border-[#222] p-2 shrink-0 font-mono">
      <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-1 lg:pb-0">
        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 text-[11px] font-bold uppercase transition-all text-left whitespace-nowrap shrink-0 lg:shrink cursor-pointer ${
                isActive
                  ? 'bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66] shadow-[0_0_8px_rgba(0,255,102,0.15)]'
                  : 'text-[#888] hover:text-[#eee] hover:bg-[#111] border border-[#1a1a1a]'
              }`}
            >
              <div className="flex items-center gap-2 truncate">
                <span className={isActive ? 'text-[#00FF66]' : 'text-[#555]'}>{tab.icon}</span>
                <span className="truncate">{tab.label}</span>
              </div>
              <span className="text-[9px] text-[#444] font-mono hidden lg:inline">0{idx + 1}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
