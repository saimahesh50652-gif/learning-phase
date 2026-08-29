import React from "react";
import { FaCode, FaGithub, FaLinkedin, FaTwitter, FaTerminal, FaShieldAlt, FaBookOpen } from "react-icons/fa";

function Footer({ onSelectView }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectView("home")}>
            <div className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <FaCode className="text-base" />
            </div>
            <span className="font-extrabold text-base text-slate-100 tracking-tight">
              CLINICAL CODE HUB
            </span>
          </div>
          
          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            Master Code. Master Clinical Data. Build Your Career. The elite public educational platform for SAS, SQL, R, Python, CDISC standards (SDTM, ADaM), and TLFs.
          </p>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <FaShieldAlt className="text-cyan-400 text-sm shrink-0 mt-0.5" />
            <span>
              <strong>Standards Compliance Note:</strong> All clinical standards references align with CDISC SDTMIG v3.3/3.4 and ADaMIG v1.3. Unofficial interpretations are excluded. Educational datasets are synthetic and contain no patient identifiers.
            </span>
          </div>

          <div className="flex gap-3 text-slate-400 text-sm pt-2">
            <a href="#github" className="hover:text-cyan-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800">
              <FaGithub />
            </a>
            <a href="#linkedin" className="hover:text-cyan-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800">
              <FaLinkedin />
            </a>
            <a href="#twitter" className="hover:text-cyan-400 transition-colors p-2 rounded-lg bg-slate-900 border border-slate-800">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Column 1: Academies */}
        <div>
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
            Learning Academies
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => onSelectView("sas")} className="hover:text-cyan-400 transition-colors">
                SAS Clinical Academy
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("sql")} className="hover:text-cyan-400 transition-colors">
                SQL for Clinical Data
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("r")} className="hover:text-cyan-400 transition-colors">
                R &amp; Tidyverse Academy
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("python")} className="hover:text-cyan-400 transition-colors">
                Python Data Engineering
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("clinical")} className="hover:text-cyan-400 transition-colors">
                Clinical Trials Journey
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: CDISC Standards */}
        <div>
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
            CDISC Standards
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => onSelectView("sdtm-master")} className="hover:text-cyan-400 transition-colors">
                SDTM Master &amp; DM Explorer
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("adam-academy")} className="hover:text-cyan-400 transition-colors">
                ADaM ADSL &amp; BDS Academy
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("tlf-academy")} className="hover:text-cyan-400 transition-colors">
                TLF Specifications Builder
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("mapping-workbench")} className="hover:text-cyan-400 transition-colors">
                SDTM Mapping Workbench
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("glossary")} className="hover:text-cyan-400 transition-colors">
                Clinical Glossary &amp; Acronyms
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Platform Tools */}
        <div>
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
            Platform Tools
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => onSelectView("code-lab")} className="hover:text-cyan-400 transition-colors">
                Interactive Code Lab
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("ai-tutor")} className="hover:text-cyan-400 transition-colors">
                Clinical Code AI Assistant
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("interview")} className="hover:text-cyan-400 transition-colors">
                Interview Command Center
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("projects")} className="hover:text-cyan-400 transition-colors">
                Flagship Project Simulator
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("download-app")} className="hover:text-cyan-400 font-bold text-cyan-300 transition-colors">
                Download Application (.apk, .exe)
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView("premium")} className="hover:text-amber-300 font-semibold transition-colors">
                Clinical Code Hub Pro
              </button>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
        <div>
          &copy; {new Date().getFullYear()} Clinical Code Hub. All rights reserved.
        </div>
        <div className="flex gap-4 mt-3 sm:mt-0">
          <a href="#privacy" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#terms" className="hover:text-slate-300">Terms of Service</a>
          <a href="#security" className="hover:text-slate-300">Security</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
