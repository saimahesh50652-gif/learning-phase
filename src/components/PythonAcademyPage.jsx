import React from "react";
import { SiPython } from "react-icons/si";
import { FaCode, FaTerminal } from "react-icons/fa";

function PythonAcademyPage({ onOpenCodeLab }) {
  const pythonSnippets = [
    {
      title: "Pandas Clinical SDTM DM Pipeline",
      code: `import pandas as pd
import numpy as np

# Load raw EDC extract
raw_dm = pd.read_csv("raw_demog.csv")

# Build SDTM DM DataFrame
dm = pd.DataFrame()
dm["STUDYID"] = "CLIN-2026-01"
dm["DOMAIN"]  = "DM"
dm["USUBJID"] = dm["STUDYID"] + "-" + raw_dm["site_id"].astype(str) + "-" + raw_dm["subject_id"].astype(str)
dm["AGE"]     = raw_dm["age"]
dm["AGEU"]    = "YEARS"
dm["SEX"]     = raw_dm["sex"].map({"Male": "M", "Female": "F"})

# Add Safety Population Flag
dm["SAFFL"]   = np.where(dm["AGE"] >= 18, "Y", "N")

print(dm.head())`
    },
    {
      title: "ADAE Treatment-Emergent Adverse Event (TRTEMFL) Flag Derivation",
      code: `import pandas as pd
import numpy as np

ae = pd.read_csv("sdtm_ae.csv")
adsl = pd.read_csv("adam_adsl.csv")

# Merge AE with ADSL treatment start date
adae = pd.merge(ae, adsl[["USUBJID", "TRTSDT", "TRTEDT", "TRT01A"]], on="USUBJID", how="left")

adae["ASTDT"]  = pd.to_datetime(adae["AESTDTC"])
adae["TRTSDT"] = pd.to_datetime(adae["TRTSDT"])
adae["TRTEDT"] = pd.to_datetime(adae["TRTEDT"])

# Derive TEAE Flag
adae["TRTEMFL"] = np.where(
    (adae["ASTDT"] >= adae["TRTSDT"]) & (adae["ASTDT"] <= adae["TRTEDT"] + pd.Timedelta(days=30)),
    "Y",
    "N"
)

print(adae[["USUBJID", "AEDECOD", "TRTEMFL"]].head())`
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-2xl">
            <SiPython />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">Python Clinical Data Science</h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Pandas data wrangling, NumPy vectorization, SDTM/ADaM in Python.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenCodeLab}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2"
        >
          <FaTerminal /> Open Python Code Lab
        </button>
      </div>

      <div className="space-y-6">
        {pythonSnippets.map((s, idx) => (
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

export default PythonAcademyPage;
