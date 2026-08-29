import React, { useState } from "react";
import { ADAM_DATASETS } from "../data/adamData";
import { FaCode, FaArrowRight, FaCheckCircle, FaProjectDiagram } from "react-icons/fa";

function AdamAcademyPage() {
  const [selectedDataset, setSelectedDataset] = useState(ADAM_DATASETS[0]);
  const [derivationStep, setDerivationStep] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400 text-2xl">
            <FaCode />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              ADaM Academy &amp; Derivation Builder
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              ADSL, BDS (ADLB, ADVS, ADTTE), OCCDS (ADAE) &amp; step-by-step derivation flow builder.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Visual Derivation Builder */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <FaProjectDiagram className="text-cyan-400" /> Interactive Derivation Pipeline (SDTM &rarr; ADaM &rarr; CHG &rarr; PCHG)
          </h3>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
            Step {derivationStep} of 4
          </span>
        </div>

        {/* Visual Pipeline Nodes */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {[
            { step: 1, label: "1. SDTM Source", detail: "Read SDTM.LB & SDTM.DM" },
            { step: 2, label: "2. Baseline (ABLFL)", detail: "Identify last predose measurement" },
            { step: 3, label: "3. Analysis Value (AVAL)", detail: "Assign AVAL & BASE" },
            { step: 4, label: "4. Derive CHG & PCHG", detail: "CHG = AVAL - BASE" }
          ].map((node) => (
            <button
              key={node.step}
              onClick={() => setDerivationStep(node.step)}
              className={`p-4 rounded-xl border text-left transition-all ${
                derivationStep === node.step
                  ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold shadow-lg"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="text-xs font-mono font-bold">{node.label}</div>
              <div className="text-[10px] text-slate-400 mt-1">{node.detail}</div>
            </button>
          ))}
        </div>

        {/* Dynamic Derivation Step Detail Card */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
          <div className="text-cyan-400 font-bold">
            Derivation Logic for Step {derivationStep}:
          </div>
          {derivationStep === 1 && (
            <pre className="text-slate-300">data work.lb_prep;\n  set sdtm.lb;\n  where lbtestcd = "ALT" and lbstresn is not missing;\nrun;</pre>
          )}
          {derivationStep === 2 && (
            <pre className="text-slate-300">/* Identify latest pre-dose record */\nproc sort data=lb_prep;\n  by usubjid paramcd descending lbdtc;\nrun;\n\ndata lb_base;\n  set lb_prep;\n  by usubjid paramcd;\n  if first.paramcd then ablfl = "Y";\nrun;</pre>
          )}
          {derivationStep === 3 && (
            <pre className="text-slate-300">data adam.adlb;\n  set lb_base;\n  aval = lbstresn;\n  if ablfl = "Y" then base = aval;\n  retain base;\nrun;</pre>
          )}
          {derivationStep === 4 && (
            <pre className="text-slate-300">if not missing(aval) and not missing(base) then do;\n  chg = aval - base;\n  pchg = (chg / base) * 100;\nend;</pre>
          )}
        </div>
      </div>

      {/* ADaM Datasets Catalogue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADAM_DATASETS.map((ds) => (
          <div
            key={ds.code}
            onClick={() => setSelectedDataset(ds)}
            className={`p-6 rounded-2xl border cursor-pointer transition-all space-y-4 ${
              selectedDataset.code === ds.code
                ? "bg-slate-900 border-cyan-500 shadow-xl"
                : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-base font-mono font-extrabold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
                {ds.code}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                {ds.type}
              </span>
            </div>

            <h3 className="font-bold text-slate-100 text-sm">{ds.name}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{ds.purpose}</p>

            <div className="space-y-2 pt-2 border-t border-slate-800/80">
              <div className="text-[11px] font-bold text-slate-300">Derivation Rules:</div>
              <ul className="space-y-1 text-[11px] text-slate-400">
                {ds.derivationSteps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <FaCheckCircle className="text-cyan-400 text-[10px] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AdamAcademyPage;
