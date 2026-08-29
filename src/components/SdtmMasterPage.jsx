import React, { useState } from "react";
import { SDTM_DOMAINS, DM_VARIABLE_EXPLORER } from "../data/sdtmData";
import { FaLayerGroup, FaSearch, FaInfoCircle, FaCode, FaQuestionCircle, FaChevronRight, FaTimes } from "react-icons/fa";

function SdtmMasterPage() {
  const [activeTab, setActiveTab] = useState("domains"); // domains | dm-explorer
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVar, setSelectedVar] = useState(null);
  const [roleFilter, setRoleFilter] = useState("All");

  const filteredDomains = SDTM_DOMAINS.filter(d => 
    d.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.class.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVariables = DM_VARIABLE_EXPLORER.filter(v => {
    const matchesSearch = v.variable.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.purpose.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "All" || v.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl">
            <FaLayerGroup />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              SDTM Master Center &amp; DM Variable Explorer
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              SDTMIG v3.3/3.4 domain standards, NCI Controlled Terminology &amp; 25+ DM variable specifications.
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("domains")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "domains" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            SDTM Domains ({SDTM_DOMAINS.length})
          </button>
          <button
            onClick={() => setActiveTab("dm-explorer")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "dm-explorer" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            DM Variable Explorer ({DM_VARIABLE_EXPLORER.length})
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-1 w-full">
          <FaSearch className="absolute left-3.5 top-3.5 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder={activeTab === "domains" ? "Search SDTM domains (e.g. 'DM', 'AE', 'LB', 'Findings')..." : "Search DM variables (e.g. 'USUBJID', 'RFSTDTC', 'AGE', 'RACE')..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>

        {activeTab === "dm-explorer" && (
          <div className="flex gap-1.5 overflow-x-auto text-xs font-mono">
            {["All", "Identifier", "Timing", "Record Qualifier"].map((rf) => (
              <button
                key={rf}
                onClick={() => setRoleFilter(rf)}
                className={`px-3 py-1.5 rounded-lg border transition-all ${
                  roleFilter === rf
                    ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {rf}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* View 1: SDTM Domains Grid */}
      {activeTab === "domains" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDomains.map((dom) => (
            <div
              key={dom.code}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-mono font-extrabold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-xl border border-cyan-500/30">
                    {dom.code}
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                    {dom.class}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-base group-hover:text-cyan-300">
                  {dom.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {dom.purpose}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Structure: {dom.structure.split(' ')[0]} ...</span>
                <span className="text-cyan-400 font-bold">{dom.variablesCount} Vars</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View 2: DM Variable Explorer Grid */}
      {activeTab === "dm-explorer" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVariables.map((v) => (
            <div
              key={v.variable}
              onClick={() => setSelectedVar(v)}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all hover:-translate-y-1 space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono font-extrabold text-cyan-300 group-hover:text-cyan-400">
                  {v.variable}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                  v.role === "Identifier" ? "bg-purple-500/20 text-purple-300 border-purple-500/40" :
                  v.role === "Timing" ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                  "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                }`}>
                  {v.role}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-slate-200 text-xs">{v.label}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{v.purpose}</p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 font-mono border-t border-slate-800">
                <span>Type: {v.type}</span>
                <span className="text-cyan-400 group-hover:underline flex items-center gap-1">
                  View Specs &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Variable Details Modal */}
      {selectedVar && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  {selectedVar.variable}
                </span>
                <h2 className="text-base font-bold text-slate-100 mt-1">{selectedVar.label}</h2>
              </div>
              <button onClick={() => setSelectedVar(null)} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
                <FaTimes />
              </button>
            </div>

            <div className="space-y-4 text-xs font-sans text-slate-300">
              <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[11px]">
                <div><span className="text-slate-500">Variable Type:</span> {selectedVar.type}</div>
                <div><span className="text-slate-500">CDISC Role:</span> {selectedVar.role}</div>
                <div><span className="text-slate-500">Origin:</span> {selectedVar.origin}</div>
                <div><span className="text-slate-500">Example:</span> {selectedVar.example}</div>
              </div>

              <div>
                <strong className="text-slate-200 block mb-1">Purpose &amp; Description:</strong>
                <p className="text-slate-400 leading-relaxed">{selectedVar.purpose}</p>
              </div>

              <div>
                <strong className="text-slate-200 block mb-1">Controlled Terminology:</strong>
                <p className="text-slate-400 font-mono text-[11px] bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  {selectedVar.terminology}
                </p>
              </div>

              <div>
                <strong className="text-slate-200 block mb-1">Programming Notes:</strong>
                <p className="text-slate-400">{selectedVar.programmingNotes}</p>
              </div>

              <div className="p-4 rounded-xl bg-violet-950/30 border border-violet-500/30 space-y-2">
                <div className="font-bold text-violet-300 flex items-center gap-1.5">
                  <FaQuestionCircle /> Interview Question &amp; Answer
                </div>
                <div className="font-semibold text-slate-200">Q: {selectedVar.interviewQ}</div>
                <div className="text-slate-400">A: {selectedVar.interviewA}</div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedVar(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
              >
                Close Specification
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default SdtmMasterPage;
