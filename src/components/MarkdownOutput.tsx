import React, { useState } from 'react';
import { Copy, Check, Download, FileCode } from 'lucide-react';

interface MarkdownOutputProps {
  markdown: string;
}

export const MarkdownOutput: React.FC<MarkdownOutputProps> = ({ markdown }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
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

  const lines = markdown.split('\n');

  return (
    <div id="markdown-output-card" className="w-full bg-[#080808] border border-[#222] overflow-hidden shadow-2xl flex flex-col h-full font-mono">
      {/* Top Code Header */}
      <div className="bg-[#0a0a0a] border-b border-[#222] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-[#00FF66]" />
          <span className="text-xs font-bold text-[#eee]">README.md</span>
          <span className="text-[10px] text-[#555]">({lines.length} LINES // UTF-8)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1 bg-[#00FF66] hover:bg-white text-[#050505] font-black text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_8px_rgba(0,255,102,0.2)]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#050505]" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#050505]" />
                <span>COPY MARKDOWN</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="px-3 py-1 bg-[#111] hover:bg-[#222] text-[#aaa] font-bold text-[10px] uppercase flex items-center gap-1.5 border border-[#333] transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#00FF66]" />
            <span>DOWNLOAD</span>
          </button>
        </div>
      </div>

      {/* Code Viewer with Line Numbers */}
      <div className="overflow-auto max-h-[calc(100vh-220px)] p-4 font-mono text-xs leading-relaxed text-[#00FF66] selection:bg-[#00FF66]/30 bg-[#050505]">
        <table className="w-full text-left border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-[#111]">
                <td className="w-10 select-none text-right pr-4 text-[#444] text-[10px] font-mono align-top">
                  {idx + 1}
                </td>
                <td className="whitespace-pre-wrap break-all align-top text-[#e0e0e0]">
                  {line}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
