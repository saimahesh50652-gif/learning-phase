import React, { useState } from "react";
import { 
  FaHome, FaBookOpen, FaTerminal, FaBrain, FaUserCircle, 
  FaBars, FaTimes, FaLayerGroup, FaCrown, FaBriefcase, FaCode,
  FaFolderOpen, FaVideo, FaQuestionCircle, FaLaptopCode
} from "react-icons/fa";

function MobileNav({ activeView, setActiveView, onOpenProfile, onOpenAI }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleMobileNav = (viewId) => {
    setActiveView(viewId);
    setIsDrawerOpen(false);
  };

  return (
    <>
      {/* Bottom Sticky Mobile Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 py-2 px-3 flex items-center justify-around text-slate-400 text-[10px]">
        <button
          onClick={() => handleMobileNav("home")}
          className={`flex flex-col items-center gap-1 ${activeView === "home" ? "text-cyan-400 font-semibold" : ""}`}
        >
          <FaHome className="text-base" />
          <span>Home</span>
        </button>

        <button
          onClick={() => handleMobileNav("courses")}
          className={`flex flex-col items-center gap-1 ${["courses", "sas", "sql", "r", "python"].includes(activeView) ? "text-cyan-400 font-semibold" : ""}`}
        >
          <FaBookOpen className="text-base" />
          <span>Learn</span>
        </button>

        <button
          onClick={() => handleMobileNav("code-lab")}
          className={`flex flex-col items-center gap-1 ${activeView === "code-lab" ? "text-cyan-400 font-semibold" : ""}`}
        >
          <FaTerminal className="text-base" />
          <span>Code</span>
        </button>

        <button
          onClick={onOpenAI}
          className="flex flex-col items-center gap-1 text-violet-400 font-semibold"
        >
          <FaBrain className="text-base animate-pulse" />
          <span>AI</span>
        </button>

        <button
          onClick={() => setIsDrawerOpen(true)}
          className="flex flex-col items-center gap-1 text-slate-300"
        >
          <FaBars className="text-base" />
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex justify-end">
          <div className="w-4/5 max-w-sm bg-slate-900 h-full border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <FaCode className="text-cyan-400 text-lg" />
                  <span className="font-bold text-slate-100 text-sm">CLINICAL CODE HUB</span>
                </div>
                <button 
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="space-y-4 text-xs font-medium text-slate-300">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Academies &amp; Subjects</div>
                <button onClick={() => handleMobileNav("courses")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaBookOpen className="text-cyan-400" /> All Courses
                </button>
                <button onClick={() => handleMobileNav("sas")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaTerminal className="text-cyan-400" /> SAS Academy
                </button>
                <button onClick={() => handleMobileNav("sql")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaTerminal className="text-cyan-400" /> SQL Academy
                </button>
                <button onClick={() => handleMobileNav("r")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaCode className="text-cyan-400" /> R Academy
                </button>
                <button onClick={() => handleMobileNav("python")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaCode className="text-cyan-400" /> Python Academy
                </button>

                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pt-2">CDISC Standards</div>
                <button onClick={() => handleMobileNav("sdtm-master")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaLayerGroup className="text-cyan-400" /> SDTM Master Center &amp; DM
                </button>
                <button onClick={() => handleMobileNav("adam-academy")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaCode className="text-cyan-400" /> ADaM Academy
                </button>
                <button onClick={() => handleMobileNav("tlf-academy")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaBookOpen className="text-cyan-400" /> TLF Builder
                </button>
                <button onClick={() => handleMobileNav("mapping-workbench")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaLaptopCode className="text-emerald-400" /> SDTM Mapping Workbench
                </button>
                <button onClick={() => handleMobileNav("data-lab")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaFolderOpen className="text-purple-400" /> Data Lab (Datasets)
                </button>

                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider pt-2">Tools &amp; Career</div>
                <button onClick={() => handleMobileNav("code-lab")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaTerminal className="text-cyan-400" /> Interactive Code Lab
                </button>
                <button onClick={() => handleMobileNav("interview")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaQuestionCircle className="text-amber-400" /> Interview Center
                </button>
                <button onClick={() => handleMobileNav("projects")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaLaptopCode className="text-emerald-400" /> Project Lab
                </button>
                <button onClick={() => handleMobileNav("career")} className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800">
                  <FaBriefcase className="text-cyan-400" /> Career Hub
                </button>
                <button onClick={() => handleMobileNav("premium")} className="w-full flex items-center gap-3 p-2 rounded-lg bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                  <FaCrown className="text-amber-400" /> Clinical Code Hub Pro
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800">
              <button 
                onClick={() => { onOpenProfile(); setIsDrawerOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
              >
                <FaUserCircle className="text-cyan-400 text-base" /> My Profile &amp; Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileNav;
