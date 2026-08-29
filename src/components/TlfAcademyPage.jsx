import React, { useState } from "react";
import { TLF_ITEMS } from "../data/tlfData";
import { FaBookOpen, FaCogs, FaCode, FaCheckCircle } from "react-icons/fa";

function TlfAcademyPage() {
  const [selectedTlf, setSelectedTlf] = useState(TLF_ITEMS[0]);
  
  // Builder state
  const [trtArmCount, setTrtArmCount] = useState("2");
  const [population, setPopulation] = useState("Safety Population (SAFFL = 'Y')");
  const [param, setParam] = useState("Demographic Summary");
  const [outputFormat, setOutputFormat] = useState("RTF");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-400 text-2xl">
            <FaBookOpen />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              TLF Center &amp; Specification Builder
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Tables, Listings, Figures specifications, PROC REPORT templates &amp; shell generators.
            </p>
          </div>
        </div>
      </div>

      {/* Guided TLF Spec Builder */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
          <FaCogs className="text-cyan-400" /> Guided TLF Specification Generator
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Treatment Arms</label>
            <select 
              value={trtArmCount} 
              onChange={(e) => setTrtArmCount(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="2">2 Arms (Drug X vs Placebo)</option>
              <option value="3">3 Arms (Low, High, Placebo)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Population</label>
            <select 
              value={population} 
              onChange={(e) => setPopulation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="Safety Population (SAFFL = 'Y')">Safety Population (SAFFL)</option>
              <option value="Intent-to-Treat (ITTFL = 'Y')">Intent-to-Treat (ITTFL)</option>
              <option value="Per-Protocol (PPROTFL = 'Y')">Per-Protocol (PPROTFL)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Summary Category</label>
            <select 
              value={param} 
              onChange={(e) => setParam(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="Demographic Summary">Demographics &amp; Baseline</option>
              <option value="Adverse Events Summary">Treatment-Emergent Adverse Events</option>
              <option value="Laboratory Shift">Lab Toxicity Shift Table</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Output Destination</label>
            <select 
              value={outputFormat} 
              onChange={(e) => setOutputFormat(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="RTF">ODS RTF Document</option>
              <option value="PDF">ODS PDF Document</option>
            </select>
          </div>
        </div>

        {/* Generated Specification Code Box */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 space-y-2">
          <div className="text-slate-500">// Generated Spec Shell: {param} ({trtArmCount} Arms) -&gt; ODS {outputFormat}</div>
          <pre>{`ods ${outputFormat.toLowerCase()} file="TLF_${param.replace(/\s/g, '_')}.${outputFormat.toLowerCase()}";
proc report data=adam.adsl nowd headskip split='|';
  column var_order label ("Treatment Group" trt_1 trt_2);
  define var_order / order noprint;
  define label / display "Characteristic" style=[cellwidth=3.5in];
run;
ods ${outputFormat.toLowerCase()} close;`}</pre>
        </div>
      </div>

      {/* TLF Items Catalogue */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TLF_ITEMS.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedTlf(item)}
            className={`p-6 rounded-2xl border cursor-pointer transition-all space-y-4 ${
              selectedTlf.id === item.id
                ? "bg-slate-900 border-cyan-500 shadow-xl"
                : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono font-extrabold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
                {item.code}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                {item.type}
              </span>
            </div>

            <h3 className="font-bold text-slate-100 text-sm">{item.title}</h3>
            <p className="text-xs text-slate-400">Population: {item.population}</p>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>{item.sasSnippet}</pre>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default TlfAcademyPage;
