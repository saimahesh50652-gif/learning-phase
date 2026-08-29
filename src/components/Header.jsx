import React, { useState } from "react";
import { FaDatabase, FaCode, FaTerminal, FaSearch, FaBell, FaSun, FaMoon, FaUserCircle, 
  FaCrown, FaChevronDown, FaLaptopCode, FaBook, FaBrain, FaFolderOpen,
  FaVideo, FaLayerGroup, FaBriefcase, FaBookOpen, FaMobileAlt, FaAndroid, FaDownload
} from "react-icons/fa";
import { SiR, SiPython } from "react-icons/si";


function Header({ 
  activeView, 
  setActiveView, 
  onOpenSearch, 
  onToggleTheme, 
  isDarkMode, 
  onOpenNotifications,
  onOpenProfile,
  onOpenAI,
  onOpenInstall,
  isPremium,
  unreadCount = 2
}) {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleNavClick = (viewId) => {
    setActiveView(viewId);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <FaCode className="text-cyan-400 text-lg group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                  CLINICAL CODE HUB
                </span>
                {isPremium && (
                  <span className="bg-amber-500/20 border border-amber-500/50 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                    <FaCrown className="text-[9px]" /> PRO
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
                Master Code &bull; Master Clinical Data
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 text-sm font-medium">
            <button
              onClick={() => handleNavClick("home")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeView === "home" ? "bg-cyan-500/10 text-cyan-400 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              Home
            </button>

            {/* Learn & Academies Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("learn")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                className={`px-3 py-2 rounded-lg flex items-center gap-1 transition-colors ${
                  ["courses", "sas", "sql", "r", "python", "clinical"].includes(activeView)
                    ? "bg-cyan-500/10 text-cyan-400 font-semibold" 
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                }`}
              >
                Learn <FaChevronDown className="text-[10px] opacity-70" />
              </button>

              {activeDropdown === "learn" && (
                <div className="absolute top-full left-0 w-64 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in duration-150">
                  <button 
                    onClick={() => handleNavClick("courses")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaBook className="text-cyan-400" /> Course Catalogue
                  </button>
                  <button 
                    onClick={() => handleNavClick("sas")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaDatabase className="text-cyan-400 text-sm" /> SAS Academy
                  </button>
                  <button 
                    onClick={() => handleNavClick("sql")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaTerminal className="text-cyan-400" /> SQL Academy
                  </button>
                  <button 
                    onClick={() => handleNavClick("r")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <SiR className="text-cyan-400 text-sm" /> R Academy
                  </button>
                  <button 
                    onClick={() => handleNavClick("python")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <SiPython className="text-cyan-400 text-sm" /> Python Academy
                  </button>
                  <button 
                    onClick={() => handleNavClick("clinical")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaLaptopCode className="text-emerald-400" /> Clinical Programming
                  </button>
                </div>
              )}
            </div>

            {/* CDISC & Clinical Standards Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("cdisc")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                className={`px-3 py-2 rounded-lg flex items-center gap-1 transition-colors ${
                  ["sdtm-master", "adam-academy", "tlf-academy", "data-lab", "mapping-workbench"].includes(activeView)
                    ? "bg-cyan-500/10 text-cyan-400 font-semibold" 
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                }`}
              >
                Clinical CDISC <FaChevronDown className="text-[10px] opacity-70" />
              </button>

              {activeDropdown === "cdisc" && (
                <div className="absolute top-full left-0 w-64 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50">
                  <button 
                    onClick={() => handleNavClick("sdtm-master")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaLayerGroup className="text-cyan-400" /> SDTM Master Center & DM
                  </button>
                  <button 
                    onClick={() => handleNavClick("adam-academy")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaCode className="text-cyan-400" /> ADaM Academy & BDS
                  </button>
                  <button 
                    onClick={() => handleNavClick("tlf-academy")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaBookOpen className="text-cyan-400" /> TLF Center & Spec Builder
                  </button>
                  <button 
                    onClick={() => handleNavClick("mapping-workbench")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaLaptopCode className="text-emerald-400" /> SDTM Mapping Workbench
                  </button>
                  <button 
                    onClick={() => handleNavClick("data-lab")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaFolderOpen className="text-purple-400" /> Data Lab (Synthetic Datasets)
                  </button>
                </div>
              )}
            </div>

            {/* Tools & Environment Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown("tools")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                className={`px-3 py-2 rounded-lg flex items-center gap-1 transition-colors ${
                  ["code-lab", "ai-tutor", "documents", "videos", "themes"].includes(activeView)
                    ? "bg-cyan-500/10 text-cyan-400 font-semibold" 
                    : "text-slate-300 hover:text-white hover:bg-slate-900"
                }`}
              >
                Tools &amp; AI <FaChevronDown className="text-[10px] opacity-70" />
              </button>

              {activeDropdown === "tools" && (
                <div className="absolute top-full left-0 w-64 mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 z-50">
                  <button 
                    onClick={() => handleNavClick("code-lab")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs font-semibold"
                  >
                    <FaTerminal className="text-cyan-400" /> Code Lab (Sandboxed IDE)
                  </button>
                  <button 
                    onClick={() => handleNavClick("ai-tutor")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaBrain className="text-violet-400" /> Clinical Code AI Assistant
                  </button>
                  <button 
                    onClick={() => handleNavClick("documents")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaFolderOpen className="text-emerald-400" /> Document Vault
                  </button>
                  <button 
                    onClick={() => handleNavClick("videos")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaVideo className="text-amber-400" /> Video Center
                  </button>
                  <button 
                    onClick={() => handleNavClick("themes")}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-slate-800 text-slate-200 hover:text-cyan-400 text-xs"
                  >
                    <FaCode className="text-cyan-400" /> Developer Theme Hub
                  </button>
                </div>
              )}
            </div>

            {/* Career & Projects */}
            <button
              onClick={() => handleNavClick("interview")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeView === "interview" ? "bg-cyan-500/10 text-cyan-400 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              Interview
            </button>

            <button
              onClick={() => handleNavClick("projects")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeView === "projects" ? "bg-cyan-500/10 text-cyan-400 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              Projects
            </button>

            <button
              onClick={() => handleNavClick("career")}
              className={`px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
                activeView === "career" ? "bg-cyan-500/10 text-cyan-400 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <FaBriefcase className="text-xs opacity-70" /> Career
            </button>

            <button
              onClick={() => handleNavClick("download-app")}
              className={`px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${
                activeView === "download-app" ? "bg-cyan-500/10 text-cyan-400 font-semibold" : "text-slate-300 hover:text-white hover:bg-slate-900"
              }`}
            >
              <FaDownload className="text-xs opacity-70" /> Download App
            </button>

            <button
              onClick={() => handleNavClick("premium")}
              className="ml-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/40 text-amber-300 hover:border-amber-400 font-semibold text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <FaCrown className="text-amber-400 text-xs" /> Pro
            </button>
          </nav>

          {/* Header Right Utilities */}
          <div className="flex items-center space-x-2">
            
            {/* Install Mobile / PWA App Button */}
            <button
              onClick={onOpenInstall}
              className="p-2 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Install Mobile App / PWA"
            >
              <FaAndroid className="text-emerald-400 text-sm" />
              <span className="hidden xl:inline">Install App</span>
            </button>

            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-2 text-xs"
              title="Search (Ctrl + K)"
            >
              <FaSearch className="text-cyan-400 text-xs" />
              <span className="hidden sm:inline font-mono text-[11px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                Ctrl K
              </span>
            </button>

            {/* AI Assistant Quick Button */}
            <button
              onClick={onOpenAI}
              className="p-2 rounded-lg bg-violet-600/20 border border-violet-500/40 text-violet-300 hover:bg-violet-600/30 transition-colors relative"
              title="Ask Clinical Code AI"
            >
              <FaBrain className="text-violet-400 text-sm" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Toggle Theme"
            >
              {isDarkMode ? <FaSun className="text-amber-400 text-sm" /> : <FaMoon className="text-slate-300 text-sm" />}
            </button>

            {/* Notifications Drawer Toggle */}
            <button
              onClick={onOpenNotifications}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors relative"
              title="Notifications"
            >
              <FaBell className="text-sm" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-slate-950 font-bold text-[9px] rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* User Profile Trigger */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 transition-colors ml-1"
            >
              <FaUserCircle className="text-cyan-400 text-lg" />
              <span className="text-xs font-medium hidden sm:inline">Profile</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;
