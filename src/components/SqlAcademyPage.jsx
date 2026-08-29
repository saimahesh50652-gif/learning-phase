import React, { useState } from "react";
import { FaTerminal, FaCode, FaCopy, FaCheck } from "react-icons/fa";

function SqlAcademyPage({ onOpenCodeLab }) {
  const [copied, setCopied] = useState(false);

  const sqlSnippets = [
    {
      title: "Clinical Trial Adverse Event Aggregation (GROUP BY & HAVING)",
      code: `SELECT 
    a.TRT01A,
    e.AEDECOD,
    COUNT(DISTINCT a.USUBJID) AS n_subjects,
    COUNT(e.AESEQ) AS total_events
FROM adam.adsl a
INNER JOIN adam.adae e ON a.USUBJID = e.USUBJID
WHERE e.TRTEMFL = 'Y' AND a.SAFFL = 'Y'
GROUP BY a.TRT01A, e.AEDECOD
HAVING COUNT(DISTINCT a.USUBJID) >= 2
ORDER BY a.TRT01A, n_subjects DESC;`
    },
    {
      title: "Window Functions for Baseline Reference Identification",
      code: `WITH RankedLabs AS (
    SELECT 
        USUBJID,
        PARAMCD,
        AVAL,
        LBDTC,
        ROW_NUMBER() OVER (
            PARTITION BY USUBJID, PARAMCD 
            ORDER BY LBDTC DESC
        ) AS rn
    FROM sdtm.lb
    WHERE LBDTC <= '2026-03-15' AND LBSTRESN IS NOT NULL
)
SELECT USUBJID, PARAMCD, AVAL AS BASE_VALUE
FROM RankedLabs
WHERE rn = 1;`
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl">
            <FaTerminal />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">SQL Academy</h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              CTEs, Window Functions, Subqueries, Joins &amp; PROC SQL in SAS.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenCodeLab}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2"
        >
          <FaTerminal /> Open SQL Code Lab
        </button>
      </div>

      <div className="space-y-6">
        {sqlSnippets.map((s, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
              <FaCode className="text-cyan-400" /> {s.title}
            </h3>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
              <pre>{s.code}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SqlAcademyPage;
