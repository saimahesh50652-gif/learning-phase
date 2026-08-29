import React, { useState } from "react";
import { FaLaptopCode, FaChartLine, FaCheckCircle, FaHeartbeat, FaInfoCircle } from "react-icons/fa";

function ClinicalAcademyPage({ onSelectView }) {
  const [activeTab, setActiveTab] = useState("oncology");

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
              Clinical Programming &amp; Biostatistics
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              End-to-end trial workflow, Oncology RECIST 1.1 endpoints &amp; biostatistical programming logic.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("oncology")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${
              activeTab === "oncology" ? "bg-emerald-500 text-slate-950 font-bold" : "bg-slate-900 text-slate-300 border border-slate-800"
            }`}
          >
            Oncology RECIST 1.1
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold ${
              activeTab === "stats" ? "bg-emerald-500 text-slate-950 font-bold" : "bg-slate-900 text-slate-300 border border-slate-800"
            }`}
          >
            Statistics Academy
          </button>
        </div>
      </div>

      {activeTab === "oncology" && (
        <div className="space-y-6">
          
          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2">
            <FaInfoCircle className="text-sm shrink-0 mt-0.5" />
            <span>
              <strong>Educational Disclaimer:</strong> This section provides statistical programming education for Oncology endpoints (RECIST 1.1). It is strictly for software engineering/data processing learning and does NOT constitute medical advice.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
                <FaHeartbeat className="text-emerald-400" /> Target Lesion Burden
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sum of longest diameters (SLD) for target lesions at baseline and post-baseline visits. Progression is defined as &ge;20% increase in SLD from nadir (minimum recorded SLD).
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
                <FaChartLine className="text-cyan-400" /> Progression-Free Survival (PFS)
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Time from randomization to first documented radiological disease progression or death from any cause. Censored for subjects without progression at last tumor assessment.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-100 text-base flex items-center gap-2">
                <FaCheckCircle className="text-violet-400" /> Overall Response Rate (ORR)
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Proportion of subjects achieving Complete Response (CR) or Partial Response (PR) confirmed at subsequent assessments.
              </p>
            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-100 text-sm">
              SAS Code Example: Deriving Nadir &amp; Progressive Disease (PD)
            </h3>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>{`proc sort data=sdtm.tu out=tu_sorted;
    by usubjid tudtc;
run;

data work.nadir_calc;
    set tu_sorted;
    by usubjid;
    retain nadir_sum 999;
    
    if first.usubjid then nadir_sum = sum_diameters;
    else nadir_sum = min(nadir_sum, sum_diameters);
    
    pct_change_nadir = ((sum_diameters - nadir_sum) / nadir_sum) * 100;
    if pct_change_nadir >= 20 and (sum_diameters - nadir_sum) >= 5 then pd_flag = 'Y';
run;`}</pre>
            </div>
          </div>

        </div>
      )}

      {activeTab === "stats" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-slate-100 text-base text-cyan-400">
              Descriptive Statistics &amp; Standard Error
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mean (x̄ = Σ x / n), Standard Deviation (s), Standard Error (SE = s / √n), and 95% Confidence Intervals (x̄ ± 1.96 × SE).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-bold text-slate-100 text-base text-emerald-400">
              Categorical Analysis &amp; Chi-Square Test
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Evaluating proportion differences across treatment arms using Pearson Chi-Square test or Fisher's Exact test for sparse cell counts.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}

export default ClinicalAcademyPage;
