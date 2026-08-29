import React, { useState } from "react";
import { SYNTHETIC_DATASETS } from "../data/datasetsData";
import { FaFolderOpen, FaDownload, FaSearch, FaTable, FaShieldAlt } from "react-icons/fa";

function DataLabPage() {
  const [activeDatasetKey, setActiveDatasetKey] = useState("DM");
  const [searchQuery, setSearchQuery] = useState("");

  const activeDataset = SYNTHETIC_DATASETS[activeDatasetKey];

  const filteredRows = activeDataset.rows.filter(r => 
    Object.values(r).some(val => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const handleDownloadCSV = () => {
    const headers = activeDataset.columns.join(",");
    const rowStrings = activeDataset.rows.map(r => 
      activeDataset.columns.map(c => `"${r[c] || ""}"`).join(",")
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rowStrings].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${activeDatasetKey.toLowerCase()}_synthetic.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400 text-2xl">
            <FaFolderOpen />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Data Lab (Synthetic Datasets)
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Explore synthetic clinical trial datasets (DM, AE, ADSL) for hands-on programming &amp; CSV export.
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadCSV}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2 transition-all"
        >
          <FaDownload /> Download {activeDatasetKey} CSV
        </button>
      </div>

      {/* Security Disclaimer Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
        <FaShieldAlt className="text-emerald-400 text-sm shrink-0" />
        <span>
          <strong>Data Privacy Notice:</strong> All dataset records are 100% synthetic generated educational samples. No confidential patient health information (PHI) or proprietary trial data is present.
        </span>
      </div>

      {/* Dataset Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="flex gap-2 text-xs font-mono font-bold">
          {Object.keys(SYNTHETIC_DATASETS).map((key) => (
            <button
              key={key}
              onClick={() => setActiveDatasetKey(key)}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeDatasetKey === key
                  ? "bg-cyan-500 text-slate-950 shadow-md"
                  : "bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              {key} Dataset
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <FaSearch className="absolute left-3.5 top-3 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search records in dataset..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>
      </div>

      {/* Tabular Dataset Viewer */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
            <FaTable className="text-cyan-400" /> {activeDataset.name}
          </h3>
          <span className="text-xs font-mono text-slate-500">
            Showing {filteredRows.length} of {activeDataset.rows.length} rows &bull; {activeDataset.columns.length} columns
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-cyan-400 border-b border-slate-800">
              <tr>
                {activeDataset.columns.map((col) => (
                  <th key={col} className="p-3 font-bold whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filteredRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-950/60">
                  {activeDataset.columns.map((col) => (
                    <td key={col} className="p-3 whitespace-nowrap">{row[col] ?? "-"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default DataLabPage;
