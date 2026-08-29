import React, { useState } from "react";
import { GLOSSARY_TERMS, ACRONYMS } from "../data/glossaryData";
import { FaBook, FaSearch, FaList } from "react-icons/fa";

function GlossaryPage() {
  const [activeTab, setActiveTab] = useState("terms"); // terms | acronyms
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTerms = GLOSSARY_TERMS.filter(t => 
    t.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.definition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAcronyms = ACRONYMS.filter(a => 
    a.acronym.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.term.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl">
            <FaBook />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Clinical Programming Glossary &amp; Acronyms
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Searchable clinical data dictionary, CDISC terms, NCI concepts &amp; abbreviations.
            </p>
          </div>
        </div>

        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("terms")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "terms" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Glossary Terms ({GLOSSARY_TERMS.length})
          </button>
          <button
            onClick={() => setActiveTab("acronyms")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "acronyms" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Acronym Dictionary ({ACRONYMS.length})
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <FaSearch className="absolute left-7 top-7 text-slate-500 text-xs" />
        <input
          type="text"
          placeholder="Search glossary terms or acronyms (e.g. 'CDISC', 'SDTM', 'ADaM', 'Pinnacle 21')..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
        />
      </div>

      {/* Tab 1: Terms */}
      {activeTab === "terms" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-base font-mono font-extrabold text-cyan-400">
                  {item.term}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                  {item.category}
                </span>
              </div>
              <h4 className="font-bold text-xs text-slate-200">{item.fullname}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.definition}</p>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300">
                <strong>Example:</strong> {item.example}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Acronyms */}
      {activeTab === "acronyms" && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-cyan-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Acronym</th>
                <th className="p-3">Full Term Definition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredAcronyms.map((ac, idx) => (
                <tr key={idx} className="hover:bg-slate-950/60">
                  <td className="p-3 font-bold text-cyan-300">{ac.acronym}</td>
                  <td className="p-3 text-slate-300">{ac.term}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default GlossaryPage;
