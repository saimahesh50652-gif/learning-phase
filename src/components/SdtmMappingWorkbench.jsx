import React, { useState } from "react";
import { FaLaptopCode, FaCheckCircle, FaExclamationTriangle, FaArrowRight, FaCode } from "react-icons/fa";

function SdtmMappingWorkbench() {
  const [rawVar, setRawVar] = useState("raw_gender");
  const [targetDomain, setTargetDomain] = useState("DM");
  const [targetVar, setTargetVar] = useState("SEX");
  const [transFunc, setTransFunc] = useState("IF-THEN-ELSE Map ('Male'->'M')");
  const [nciCt, setNciCt] = useState("C66731 (Sex Controlled Terminology)");
  const [mappedList, setMappedList] = useState([
    { raw: "subjid", domain: "DM", target: "SUBJID", trans: "Direct Copy", ct: "N/A" },
    { raw: "first_dose_dt", domain: "DM", target: "RFSTDTC", trans: "ISO 8601 put(dt, is8601da.)", ct: "ISO 8601" }
  ]);

  const handleAddMapping = () => {
    setMappedList([...mappedList, { raw: rawVar, domain: targetDomain, target: targetVar, trans: transFunc, ct: nciCt }]);
  };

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
              SDTM Mapping Workbench
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              RAW VARIABLE &rarr; TARGET VARIABLE &rarr; DOMAIN &rarr; TRANSFORMATION &rarr; CONTROLLED TERMINOLOGY
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Mapping Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h3 className="font-bold text-slate-100 text-sm">
          Define Variable Transformation &amp; NCI Terminology Linkage
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          <div>
            <label className="block text-slate-400 font-bold mb-1">Raw Variable</label>
            <input
              type="text"
              value={rawVar}
              onChange={(e) => setRawVar(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Target Domain</label>
            <select
              value={targetDomain}
              onChange={(e) => setTargetDomain(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            >
              <option value="DM">DM (Demographics)</option>
              <option value="AE">AE (Adverse Events)</option>
              <option value="LB">LB (Lab Results)</option>
              <option value="VS">VS (Vital Signs)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Target Variable</label>
            <input
              type="text"
              value={targetVar}
              onChange={(e) => setTargetVar(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Transformation</label>
            <input
              type="text"
              value={transFunc}
              onChange={(e) => setTransFunc(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-400 font-bold mb-1">Controlled Terminology</label>
            <input
              type="text"
              value={nciCt}
              onChange={(e) => setNciCt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>
        </div>

        <button
          onClick={handleAddMapping}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2"
        >
          Add Mapping Rule to Specification Table
        </button>
      </div>

      {/* Specification Table Output */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-slate-100 text-sm">
          Active Specification Table ({mappedList.length} Rules Mapped)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Raw Variable</th>
                <th className="p-3">Target Domain</th>
                <th className="p-3">Target Variable</th>
                <th className="p-3">Transformation Rule</th>
                <th className="p-3">Controlled Terminology</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {mappedList.map((m, idx) => (
                <tr key={idx} className="hover:bg-slate-950/50">
                  <td className="p-3 text-cyan-300">{m.raw}</td>
                  <td className="p-3">{m.domain}</td>
                  <td className="p-3 font-bold text-emerald-400">{m.target}</td>
                  <td className="p-3">{m.trans}</td>
                  <td className="p-3 text-slate-400">{m.ct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default SdtmMappingWorkbench;
