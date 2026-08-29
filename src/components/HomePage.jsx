import React, { useState } from "react";
import { 
  FaPlay, FaTerminal, FaBrain, FaCheckCircle, FaChevronRight, 
  FaLaptopCode, FaLayerGroup, FaBookOpen, FaCrown, FaFolderOpen, 
  FaVideo, FaQuestionCircle, FaBriefcase, FaArrowRight, FaCode, FaDatabase
} from "react-icons/fa";
import { SiR, SiPython } from "react-icons/si";

function HomePage({ onSelectView, onOpenAI }) {
  const [activeCodeLang, setActiveCodeLang] = useState("SAS");
  const [selectedJourneyStage, setSelectedJourneyStage] = useState(null);

  const codeSnippets = {
    SAS: `proc means data=adam.adsl nway noprint;
    class trt01a;
    var age;
    output out=work.age_stats
        n=n_subjects
        mean=mean_age
        std=sd_age;
run;`,
    SQL: `SELECT 
    TRT01A, 
    COUNT(*) AS n_subjects, 
    AVG(AGE) AS mean_age, 
    STDDEV(AGE) AS sd_age
FROM adam.adsl
WHERE SAFFL = 'Y'
GROUP BY TRT01A;`,
    R: `library(dplyr)

adsl %>%
  filter(SAFFL == "Y") %>%
  group_by(TRT01A) %>%
  summarise(
    n_subjects = n(),
    mean_age   = mean(AGE, na.rm = TRUE),
    sd_age     = sd(AGE, na.rm = TRUE)
  )`,
    Python: `import pandas as pd

adsl = pd.read_csv("adsl.csv")

summary = adsl[adsl["SAFFL"] == "Y"].groupby("TRT01A")["AGE"].agg(
    n_subjects="count",
    mean_age="mean",
    sd_age="std"
).reset_index()`
  };

  const journeyStages = [
    { id: "protocol", title: "Protocol", desc: "Defines clinical study endpoints, eligibility criteria, randomization arms, and visit schedules.", targetView: "clinical" },
    { id: "crf", title: "CRF", desc: "Case Report Form specifications capturing subject data into Electronic Data Capture (EDC) systems.", targetView: "clinical" },
    { id: "raw", title: "Raw Data", desc: "Unstructured, vendor, and raw EDC extracts collected directly from trial investigative sites.", targetView: "clinical" },
    { id: "sdtm", title: "SDTM", desc: "Study Data Tabulation Model mapping raw records into standardized domain structures (DM, AE, LB, VS).", targetView: "sdtm-master" },
    { id: "adam", title: "ADaM", desc: "Analysis Data Model subject-level (ADSL) and basic data structures (BDS) supporting statistical modeling.", targetView: "adam-academy" },
    { id: "tlf", title: "TLFs", desc: "Final Tables, Listings, and Figures incorporated into Clinical Study Reports for regulatory submission.", targetView: "tlf-academy" }
  ];

  const learningPaths = [
    { id: "sas", name: "SAS Programming", desc: "DATA Step, Procs, Macros, ODS, and Clinical SAS validation", icon: FaDatabase, color: "from-blue-600 to-cyan-500", target: "sas" },
    { id: "sql", name: "SQL for Clinical Data", desc: "Joins, Aggregations, CTEs, Window functions & PROC SQL", icon: FaTerminal, color: "from-cyan-600 to-teal-500", target: "sql" },
    { id: "r", name: "R & Tidyverse", desc: "dplyr, tidyr, ggplot2, clinical summaries & Kaplan-Meier plots", icon: SiR, color: "from-blue-500 to-indigo-600", target: "r" },
    { id: "python", name: "Python Data Science", desc: "Pandas clinical data wrangling, SDTM & ADaM in Python", icon: SiPython, color: "from-amber-500 to-yellow-600", target: "python" },
    { id: "sdtm", name: "SDTM Master", desc: "DM, AE, LB, VS, RELREC, SUPPQUAL & Pinnacle 21 validation", icon: FaLayerGroup, color: "from-emerald-600 to-teal-500", target: "sdtm-master" },
    { id: "adam", name: "ADaM Engineering", desc: "ADSL, BDS (ADLB, ADVS, ADTTE) & OCCDS (ADAE) derivations", icon: FaCode, color: "from-violet-600 to-purple-500", target: "adam-academy" },
    { id: "tlf", name: "TLF Center", desc: "Demographics tables, AE summaries, Shift tables & KM figures", icon: FaBookOpen, color: "from-pink-600 to-rose-500", target: "tlf-academy" }
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              Professional Clinical Data &amp; Developer Ecosystem
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-tight">
              Master Clinical Programming.
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0 font-sans">
              Learn SAS, SQL, R, Python, SDTM, ADaM, TLFs and clinical programming through structured courses, practical code, videos, projects and AI-powered learning.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
              <button
                onClick={() => onSelectView("courses")}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-extrabold text-sm hover:brightness-110 shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all"
              >
                START LEARNING <FaArrowRight className="text-xs" />
              </button>

              <button
                onClick={() => onSelectView("clinical")}
                className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-bold text-sm hover:border-slate-500 hover:bg-slate-800 flex items-center gap-2 transition-all"
              >
                EXPLORE CLINICAL PROGRAMMING
              </button>

              <button
                onClick={() => onSelectView("code-lab")}
                className="px-5 py-3.5 rounded-xl bg-slate-900/80 border border-cyan-500/30 text-cyan-300 font-semibold text-xs hover:bg-slate-800 flex items-center gap-2"
              >
                <FaTerminal /> TRY CODE LAB
              </button>

              <button
                onClick={onOpenAI}
                className="px-5 py-3.5 rounded-xl bg-violet-600/20 border border-violet-500/40 text-violet-300 font-semibold text-xs hover:bg-violet-600/30 flex items-center gap-2"
              >
                <FaBrain /> ASK CLINICAL CODE AI
              </button>
            </div>
          </div>

          {/* Right Column: Code Editor Visualization */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
              
              {/* IDE Header Tabs */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>

                <div className="flex space-x-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                  {["SAS", "SQL", "R", "Python"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveCodeLang(lang)}
                      className={`px-3 py-1 rounded-md transition-all ${
                        activeCodeLang === lang
                          ? "bg-cyan-500 text-slate-950 font-bold"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* IDE Body */}
              <div className="p-4 bg-slate-950 font-mono text-xs text-slate-200 overflow-x-auto min-h-[220px]">
                <div className="text-slate-500 mb-2">// Multi-Language Summary Statistic Visualization ({activeCodeLang})</div>
                <pre className="text-cyan-300 leading-relaxed">
                  {codeSnippets[activeCodeLang]}
                </pre>
              </div>

              {/* IDE Status Bar */}
              <div className="bg-slate-950 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Sandbox Engine Ready
                </span>
                <span>ISO 8601 &bull; ADaM v1.3</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Clinical Programming Journey (Interactive Workflow) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
              Clinical Programming Journey
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans">
              Click any stage in the clinical trial data lifecycle to explore standards, derivations, and specifications.
            </p>
          </div>

          {/* Pipeline Nodes */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {journeyStages.map((stage, idx) => (
              <button
                key={stage.id}
                onClick={() => {
                  setSelectedJourneyStage(stage);
                  onSelectView(stage.targetView);
                }}
                className="group relative p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500 text-center transition-all hover:scale-105 flex flex-col items-center justify-between min-h-[120px]"
              >
                <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-slate-100 group-hover:text-cyan-300">
                    {stage.title}
                  </h3>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">Explore &rarr;</span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Learning Paths Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100">
              Learning Paths
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
              Structured learning tracks engineered for clinical SAS programmers and statistical analysts.
            </p>
          </div>
          <button
            onClick={() => onSelectView("courses")}
            className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1"
          >
            All Courses &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {learningPaths.map((lp) => {
            const Icon = lp.icon;
            return (
              <div
                key={lp.id}
                onClick={() => onSelectView(lp.target)}
                className="group p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${lp.color} p-0.5 shadow-lg`}>
                    <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-slate-100 text-xl">
                      <Icon />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-slate-100 group-hover:text-cyan-300">
                      {lp.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {lp.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:underline">
                  <span>Start Track</span>
                  <FaChevronRight className="text-[10px]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Hub Previews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Interview Command Center */}
          <div 
            onClick={() => onSelectView("interview")}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all space-y-4 group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-lg">
              <FaQuestionCircle />
            </div>
            <h3 className="font-bold text-slate-100 text-lg group-hover:text-amber-300">
              Interview Command Center &amp; AI Mock
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              100+ technical SAS, SQL, SDTM, ADaM, and TLF interview questions with interactive multi-round AI mock interview scoring.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 group-hover:underline">
              Prepare Now &rarr;
            </span>
          </div>

          {/* Card 2: Flagship Project Simulator */}
          <div 
            onClick={() => onSelectView("projects")}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition-all space-y-4 group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-lg">
              <FaLaptopCode />
            </div>
            <h3 className="font-bold text-slate-100 text-lg group-hover:text-emerald-300">
              Project Lab &amp; Flagship Simulator
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              10 structured clinical trial projects plus full study simulator from raw EDC to SDTM, ADaM, and final CSR TLF tables.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 group-hover:underline">
              Build Projects &rarr;
            </span>
          </div>

          {/* Card 3: Developer Theme Hub */}
          <div 
            onClick={() => onSelectView("themes")}
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 cursor-pointer transition-all space-y-4 group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-lg">
              <FaCode />
            </div>
            <h3 className="font-bold text-slate-100 text-lg group-hover:text-purple-300">
              Developer Theme Hub
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Custom syntax highlighters and developer themes for VS Code, RStudio, SAS Studio, and terminal workstations.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-400 group-hover:underline">
              Explore Themes &rarr;
            </span>
          </div>

        </div>
      </section>

    </div>
  );
}

export default HomePage;
