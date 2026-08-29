import React from "react";
import { FaBriefcase, FaChartBar, FaCheckCircle, FaGraduationCap, FaExternalLinkAlt, FaAward } from "react-icons/fa";

function CareerHubPage({ onSelectView }) {
  const readinessMetrics = [
    { subject: "SAS Clinical Programming", score: 80, level: "Job Ready" },
    { subject: "SDTM Domain Mapping", score: 75, level: "Job Ready" },
    { subject: "TLF Summary Reporting", score: 70, level: "Proficient" },
    { subject: "SQL Data Queries", score: 70, level: "Proficient" },
    { subject: "R & Tidyverse Analysis", score: 65, level: "Intermediate" },
    { subject: "ADaM Dataset Engineering", score: 60, level: "Intermediate" },
    { subject: "Python Clinical Engineering", score: 55, level: "Developing" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl">
            <FaBriefcase />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Career Hub &amp; Job Readiness Center
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Skill matrix analytics, public portfolio generator &amp; clinical programmer career guidance.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Job Readiness Analytics */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <FaChartBar className="text-cyan-400" /> Clinical Job Readiness Score
            </h2>
            <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
              Overall: 71% Ready
            </span>
          </div>

          <div className="space-y-4">
            {readinessMetrics.map((m) => (
              <div key={m.subject} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">{m.subject}</span>
                  <span className="font-mono text-cyan-400">{m.score}% ({m.level})</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2 border border-slate-800">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-teal-400 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${m.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Public Portfolio Generator */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <FaGraduationCap className="text-amber-400" /> Public Developer Portfolio
            </h2>
            <p className="text-xs text-slate-400">
              Showcase completed SDTM/ADaM projects, certificates, and code labs to biostatistical recruiters.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-400 space-y-2">
            <div>Public Portfolio URL:</div>
            <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-slate-300 truncate">
              https://clinicalcodehub.dev/portfolio/user_demo
            </div>
          </div>

          <button 
            onClick={() => alert("Portfolio URL copied to clipboard!")}
            className="w-full py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center justify-center gap-2"
          >
            <FaExternalLinkAlt /> Copy Public Portfolio Link
          </button>
        </div>

      </div>

    </div>
  );
}

export default CareerHubPage;
