import React, { useState } from "react";
import { THEMES } from "../data/themesData";
import { FaCode, FaDownload, FaCheck, FaShieldAlt, FaLaptopCode, FaPalette } from "react-icons/fa";

function ThemeHubPage({ currentAppliedTheme, onApplyTheme }) {
  const [appliedId, setAppliedId] = useState(currentAppliedTheme || "vs-dark-plus");

  const handleApply = (theme) => {
    setAppliedId(theme.id);
    if (onApplyTheme) onApplyTheme(theme);
    alert(`Visual Studio theme "${theme.name}" applied successfully to Clinical Code Hub!`);
  };

  const handleDownloadFile = (theme, format) => {
    const content = JSON.stringify(theme.editorColors, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${theme.id}_theme.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 text-2xl">
            <FaPalette />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Visual Studio Theme Hub
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Authentic Visual Studio 2022 &amp; VS Code syntax themes for SAS, SQL, R, and Python.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
        <FaShieldAlt className="text-blue-400 text-sm shrink-0" />
        <span>
          <strong>Visual Studio Compatibility:</strong> All themes include downloadable <code>.vsix</code> and <code>.json</code> color tokens for VS Code, Visual Studio Enterprise, RStudio, and SAS Studio.
        </span>
      </div>

      {/* Theme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {THEMES.map((theme) => {
          const isApplied = appliedId === theme.id;
          const colors = theme.editorColors;

          return (
            <div 
              key={theme.id} 
              className={`p-6 rounded-2xl border transition-all space-y-4 flex flex-col justify-between ${
                isApplied
                  ? "bg-slate-900 border-cyan-500 shadow-2xl shadow-cyan-500/10"
                  : "bg-slate-900/80 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                    {theme.editor}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {theme.downloads} Downloads
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-base">{theme.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{theme.description}</p>

                {/* Live Syntax Code Swatch Preview */}
                <div 
                  className="p-4 rounded-xl font-mono text-xs space-y-1 border border-slate-800/80 shadow-inner"
                  style={{ backgroundColor: colors.bg, color: colors.text }}
                >
                  <div style={{ color: colors.comment }}>// {theme.name} Syntax Test</div>
                  <div>
                    <span style={{ color: colors.keyword, fontWeight: "bold" }}>proc means</span> data=sdtm.dm;
                  </div>
                  <div>
                    &nbsp;&nbsp;<span style={{ color: colors.type }}>class</span> sex race;
                  </div>
                  <div>
                    &nbsp;&nbsp;<span style={{ color: colors.function }}>var</span> <span style={{ color: colors.string }}>age</span>;
                  </div>
                  <div>
                    <span style={{ color: colors.keyword, fontWeight: "bold" }}>run;</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => handleApply(theme)}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                    isApplied
                      ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                      : "bg-cyan-600 text-slate-950 hover:bg-cyan-500"
                  }`}
                >
                  {isApplied ? <><FaCheck /> Applied to Platform</> : "Apply Theme to Platform"}
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleDownloadFile(theme, "json")}
                    className="flex-1 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-[11px] font-mono flex items-center justify-center gap-1"
                  >
                    <FaDownload className="text-[10px]" /> .json
                  </button>
                  <button
                    onClick={() => handleDownloadFile(theme, "vsix")}
                    className="flex-1 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-[11px] font-mono flex items-center justify-center gap-1"
                  >
                    <FaDownload className="text-[10px]" /> .vsix
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default ThemeHubPage;
