import React, { useState } from "react";
import { DOCUMENTS } from "../data/documentsData";
import { FaFolderOpen, FaDownload, FaSearch, FaCrown, FaShieldAlt, FaFilePdf, FaFileCode } from "react-icons/fa";

function DocumentVaultPage({ onOpenPremium }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredDocs = DOCUMENTS.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCat === "All" || d.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  const handleDownloadDoc = (doc) => {
    if (doc.isPremium) {
      onOpenPremium();
    } else {
      alert(`Downloading clinical specification file: ${doc.title}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-2xl">
            <FaFolderOpen />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Document &amp; Specification Vault
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Download CDISC implementation guides, SAS macro libraries, NCI cheat sheets &amp; RECIST specs.
            </p>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
        <FaShieldAlt className="text-emerald-400 text-sm shrink-0" />
        <span>
          <strong>Copyright Notice:</strong> Document Vault permits downloading legally compliant public domain standards specifications, educational templates, and open-source SAS macros only.
        </span>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative flex-1 w-full">
          <FaSearch className="absolute left-3.5 top-3.5 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search document vault..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none font-mono"
          />
        </div>

        <div className="flex gap-1.5 text-xs font-mono">
          {["All", "CDISC", "SDTM", "ADaM", "SAS", "Clinical Trials"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg border transition-all ${
                selectedCat === cat
                  ? "bg-cyan-500 text-slate-950 font-bold"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                  {doc.category} &bull; {doc.type}
                </span>
                {doc.isPremium && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                    <FaCrown /> PRO
                  </span>
                )}
              </div>

              <h3 className="font-bold text-slate-100 text-sm">{doc.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{doc.description}</p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-500">{doc.size} &bull; {doc.downloadCount} DLs</span>
              <button
                onClick={() => handleDownloadDoc(doc)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  doc.isPremium
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                    : "bg-cyan-600 text-slate-950 hover:bg-cyan-500"
                }`}
              >
                <FaDownload /> {doc.isPremium ? "Unlock Pro" : "Download"}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default DocumentVaultPage;
