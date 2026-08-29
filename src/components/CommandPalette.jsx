import React, { useState, useEffect } from "react";
import { FaSearch, FaTimes, FaCode, FaBook, FaTerminal, FaBrain, FaBriefcase, FaFolderOpen, FaCrown } from "react-icons/fa";

function CommandPalette({ isOpen, onClose, onSelectView }) {
  const [query, setQuery] = useState("");

  const commands = [
    { title: "Go to SAS Academy", view: "sas", category: "Navigation", icon: FaTerminal },
    { title: "Go to SDTM Master Center & DM", view: "sdtm-master", category: "Navigation", icon: FaCode },
    { title: "Search DM Variables (USUBJID, RFSTDTC)", view: "sdtm-master", category: "SDTM", icon: FaCode },
    { title: "Go to ADaM Academy & BDS", view: "adam-academy", category: "Navigation", icon: FaCode },
    { title: "Go to TLF Center & Spec Builder", view: "tlf-academy", category: "Navigation", icon: FaBook },
    { title: "Open Interactive Code Lab", view: "code-lab", category: "Tools", icon: FaTerminal },
    { title: "Ask Clinical Code AI Assistant", view: "ai-tutor", category: "AI", icon: FaBrain },
    { title: "Browse Synthetic Datasets (Data Lab)", view: "data-lab", category: "Data", icon: FaFolderOpen },
    { title: "Open Interview Command Center", view: "interview", category: "Career", icon: FaBriefcase },
    { title: "Open Flagship Project Simulator", view: "projects", category: "Projects", icon: FaCode },
    { title: "Open Developer Theme Hub", view: "themes", category: "Themes", icon: FaCode },
    { title: "Browse Document Vault", view: "documents", category: "Vault", icon: FaFolderOpen },
    { title: "Download Application (Android APK, Windows EXE, PWA)", view: "download-app", category: "Downloads", icon: FaFolderOpen },
    { title: "Unlock Clinical Code Hub Pro", view: "premium", category: "Premium", icon: FaCrown }
  ];

  const filteredCommands = query
    ? commands.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase()))
    : commands;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true);
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-950">
          <FaSearch className="text-cyan-400 text-base mr-3" />
          <input
            type="text"
            placeholder="Type a command or search (e.g. 'SDTM DM', 'PROC SQL', 'ADSL', 'Code Lab')..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none font-mono"
            autoFocus
          />
          <button 
            onClick={() => onClose()}
            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white text-xs"
          >
            <FaTimes />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectView(cmd.view);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50">
                      <Icon className="text-sm" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300">
                        {cmd.title}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        Command Target: #{cmd.view}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                    {cmd.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-500 text-xs font-mono">
              No matching commands or resources found for "{query}".
            </div>
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Navigate with mouse or keyboard</span>
          <span>Press ESC to exit</span>
        </div>

      </div>
    </div>
  );
}

export default CommandPalette;
