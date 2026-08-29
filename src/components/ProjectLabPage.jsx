import React, { useState } from "react";
import { PROJECTS, FLAGSHIP_PROJECT } from "../data/projectsData";
import { FaLaptopCode, FaCheckCircle, FaCode, FaChevronRight, FaPlay } from "react-icons/fa";

function ProjectLabPage() {
  const [activeTab, setActiveTab] = useState("flagship"); // flagship | projects
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0]);
  const [flagshipStep, setFlagshipStep] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl">
            <FaLaptopCode />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Project Laboratory &amp; Flagship Simulator
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Build real clinical trial projects from raw EDC data to SDTM, ADaM, and final CSR TLF outputs.
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("flagship")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "flagship" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Flagship Simulator
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "projects" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Project Catalogue ({PROJECTS.length})
          </button>
        </div>
      </div>

      {/* Tab 1: Flagship Project Simulator */}
      {activeTab === "flagship" && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                Flagship Advanced Learning Experience
              </span>
              <h2 className="text-2xl font-bold text-slate-100 mt-2">{FLAGSHIP_PROJECT.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{FLAGSHIP_PROJECT.description}</p>
            </div>

            {/* Stepper Pipeline */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {FLAGSHIP_PROJECT.stages.map((stg) => (
                <button
                  key={stg.step}
                  onClick={() => setFlagshipStep(stg.step)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    flagshipStep === stg.step
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold shadow-lg"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                  }`}
                >
                  <div className="text-xs font-mono font-bold">Step {stg.step}</div>
                  <div className="text-[11px] mt-1 text-slate-200">{stg.name}</div>
                </button>
              ))}
            </div>

            {/* Step Content Box */}
            <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4 text-xs font-sans">
              <h3 className="font-bold text-emerald-400 text-sm">
                Stage {flagshipStep}: {FLAGSHIP_PROJECT.stages[flagshipStep - 1].name}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {FLAGSHIP_PROJECT.stages[flagshipStep - 1].detail}
              </p>

              <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 font-mono text-cyan-300 text-xs">
                <pre>{`/* Sample Pipeline Program for Stage ${flagshipStep} */
proc sort data=sdtm.dm out=dm_sorted;
    by usubjid;
run;

data adam.adsl;
    set dm_sorted;
    by usubjid;
    saffl = ifc(not missing(rfstdtc), 'Y', 'N');
run;`}</pre>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  disabled={flagshipStep === 1}
                  onClick={() => setFlagshipStep(flagshipStep - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 disabled:opacity-40 text-xs font-bold"
                >
                  &larr; Previous Stage
                </button>
                <button
                  disabled={flagshipStep === 5}
                  onClick={() => setFlagshipStep(flagshipStep + 1)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-slate-950 font-bold text-xs hover:bg-emerald-500 disabled:opacity-40"
                >
                  Next Stage &rarr;
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Project Catalogue */}
      {activeTab === "projects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-4 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    {proj.category} &bull; {proj.difficulty}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-sm group-hover:text-emerald-300">
                  {proj.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-400">
                <span>Duration: {proj.duration}</span>
                <span className="group-hover:underline flex items-center gap-1">View Project &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default ProjectLabPage;
