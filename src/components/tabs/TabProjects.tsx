import React from 'react';
import { FolderGit2, Plus, Trash2, Link as LinkIcon, Code } from 'lucide-react';
import { ProfileData, Project } from '../../types';

interface TabProps {
  profile: ProfileData;
  setProfile: React.Dispatch<React.SetStateAction<ProfileData>>;
}

export const TabProjects: React.FC<TabProps> = ({ profile, setProfile }) => {
  const handleProjectChange = (index: number, field: keyof Project, value: any) => {
    const updated = [...profile.projects];
    if (field === 'techStack') {
      const techArray = typeof value === 'string' ? value.split(',').map((s) => s.trim()) : value;
      updated[index] = { ...updated[index], techStack: techArray };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setProfile((prev) => ({ ...prev, projects: updated }));
  };

  const handleAddProject = () => {
    const newProj: Project = {
      id: Date.now().toString(),
      name: 'New Awesome Project',
      description: 'A cutting-edge open source tool engineered for performance.',
      techStack: ['React', 'TypeScript', 'Tailwind'],
      repoUrl: `https://github.com/${profile.githubUsername || 'octocat'}/new-project`,
      demoUrl: ''
    };
    setProfile((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const handleRemoveProject = (index: number) => {
    setProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="border-b border-[#222] pb-2 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-bold text-[#00FF66] flex items-center gap-2 uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5 text-[#00FF66]" />
            FEATURED PROJECTS SHOWCASE
          </h2>
          <p className="text-[10px] text-[#666] mt-0.5 uppercase">
            Renders a clean Markdown table with inline code formatted Tech Stack
          </p>
        </div>
        <button
          onClick={handleAddProject}
          className="px-2.5 py-1 bg-[#00FF66] hover:bg-white text-[#050505] font-black text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer shadow-[0_0_8px_rgba(0,255,102,0.2)]"
        >
          <Plus className="w-3 h-3 text-[#050505]" />
          Add Project
        </button>
      </div>

      <div className="space-y-3">
        {profile.projects.map((proj, idx) => (
          <div key={proj.id || idx} className="p-3 bg-[#111] border border-[#222] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1">
                <span className="text-[10px] font-mono text-[#555]">0{idx + 1}</span>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => handleProjectChange(idx, 'name', e.target.value)}
                  placeholder="Project Title"
                  className="bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#00FF66] font-bold focus:outline-none focus:border-[#00FF66] flex-1"
                />
              </div>
              <button
                onClick={() => handleRemoveProject(idx)}
                className="p-1 text-[#555] hover:text-rose-400 transition-colors"
                title="Delete project"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#777] mb-1 font-bold">DESCRIPTION</label>
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) => handleProjectChange(idx, 'description', e.target.value)}
                placeholder="Brief summary of the project..."
                className="w-full bg-[#080808] border border-[#333] p-2 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] uppercase text-[#777] mb-1 flex items-center gap-1 font-bold">
                  <Code className="w-3 h-3 text-[#00FF66]" />
                  TECH_STACK (COMMA_SEPARATED)
                </label>
                <input
                  type="text"
                  value={proj.techStack.join(', ')}
                  onChange={(e) => handleProjectChange(idx, 'techStack', e.target.value)}
                  placeholder="React, Python, FastAPI..."
                  className="w-full bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#777] mb-1 flex items-center gap-1 font-bold">
                  <LinkIcon className="w-3 h-3 text-[#555]" />
                  REPOSITORY_URL
                </label>
                <input
                  type="text"
                  value={proj.repoUrl}
                  onChange={(e) => handleProjectChange(idx, 'repoUrl', e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] font-mono text-[10px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#777] mb-1 font-bold">LIVE_DEMO_URL (OPTIONAL)</label>
              <input
                type="text"
                value={proj.demoUrl || ''}
                onChange={(e) => handleProjectChange(idx, 'demoUrl', e.target.value)}
                placeholder="https://myproject.example.com"
                className="w-full bg-[#080808] border border-[#333] px-2.5 py-1 text-xs text-[#e0e0e0] focus:outline-none focus:border-[#00FF66] font-mono text-[10px]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
