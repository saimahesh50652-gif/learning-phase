import React, { useState } from "react";
import { FaCode, FaBook, FaCheckCircle, FaTerminal, FaCopy, FaCheck, FaDatabase } from "react-icons/fa";

function SasAcademyPage({ onOpenCodeLab }) {
  const [activeTab, setActiveTab] = useState("data-step");
  const [copiedCode, setCopiedCode] = useState(null);

  const sasTopics = {
    "data-step": {
      title: "SAS DATA Step Mechanics",
      desc: "Master row-by-row iteration, Program Data Vector (PDV), BY-group processing, arrays, and retain logic.",
      snippets: [
        {
          name: "BY-Group Processing with FIRST. and LAST.",
          code: `proc sort data=sdtm.ae out=ae_sorted;
    by usubjid aestdtc;
run;

data work.first_ae;
    set ae_sorted;
    by usubjid;
    retain ae_count 0;
    
    if first.usubjid then ae_count = 0;
    ae_count + 1;
    
    /* Keep only the earliest adverse event per subject */
    if first.usubjid;
run;`
        },
        {
          name: "SAS Arrays and DO Loops",
          code: `data work.lb_converted;
    set sdtm.lb;
    array val[3] lborres1 lborres2 lborres3;
    array num[3] lbstresn1 lbstresn2 lbstresn3;
    
    do i = 1 to 3;
        num[i] = input(val[i], best12.);
    end;
    drop i;
run;`
        }
      ]
    },
    "procedures": {
      title: "Essential SAS Procedures",
      desc: "PROC SORT, MEANS, FREQ, SQL, TRANSPOSE, REPORT, COMPARE, and CONTENTS for clinical analysis.",
      snippets: [
        {
          name: "PROC MEANS Summary Statistics",
          code: `proc means data=adam.adsl nway noprint;
    class trt01a;
    var age;
    output out=work.age_stats
        n=n_subj
        mean=mean_age
        std=sd_age
        median=median_age
        min=min_age
        max=max_age;
run;`
        },
        {
          name: "PROC REPORT Demographics Table Shell",
          code: `proc report data=work.age_stats nowd headskip split='|';
    column trt01a n_subj mean_age sd_age median_age;
    define trt01a / display "Treatment Arm" style=[cellwidth=2.5in];
    define n_subj / display "N";
    define mean_age / display "Mean" format=6.1;
    define sd_age / display "SD" format=6.2;
run;`
        }
      ]
    },
    "macros": {
      title: "SAS Macro Language",
      desc: "Macro variables, CALL SYMPUTX, macro loops (%DO), macro parameters, and automated clinical utilities.",
      snippets: [
        {
          name: "Macro Utility for SDTM Domain Summaries",
          code: `%macro summarize_domain(domain=, var=);
    title "Summary of &domain domain variable: &var";
    proc freq data=sdtm.&domain;
        tables &var / missing;
    run;
%mend summarize_domain;

%summarize_domain(domain=ae, var=aesev);
%summarize_domain(domain=dm, var=sex);`
        },
        {
          name: "CALL SYMPUTX & INTO Clause",
          code: `proc sql noprint;
    select count(distinct usubjid)
    into :total_subjects trimmed
    from adam.adsl
    where saffl = 'Y';
quit;

%put Total Safety Subjects = &total_subjects;`
        }
      ]
    },
    "ods": {
      title: "Output Delivery System (ODS)",
      desc: "Format production-ready RTF, PDF, and HTML clinical tables matching regulatory layout requirements.",
      snippets: [
        {
          name: "ODS RTF Report Output Generation",
          code: `ods rtf file="/clinical/output/Table_14.1.1.rtf" style=journal;

proc report data=adam.adsl nowd;
    column trt01a age sex race;
run;

ods rtf close;`
        }
      ]
    }
  };

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(idx);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-cyan-400 text-2xl">
              <FaDatabase />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              SAS Clinical Academy
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              DATA Step processing, PROC statistics, Macro engineering, ODS reporting &amp; double programming QC.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenCodeLab}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center gap-2 transition-all shadow-md"
        >
          <FaTerminal /> Open SAS Code Lab
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
        {[
          { id: "data-step", label: "DATA Step & PDV" },
          { id: "procedures", label: "SAS Procedures" },
          { id: "macros", label: "SAS Macro System" },
          { id: "ods", label: "ODS Reporting" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-cyan-500 text-slate-950 font-bold shadow-md"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Section Content */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100">{sasTopics[activeTab].title}</h2>
          <p className="text-xs text-slate-400 mt-1">{sasTopics[activeTab].desc}</p>
        </div>

        <div className="space-y-6">
          {sasTopics[activeTab].snippets.map((snip, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
              <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <FaCode /> {snip.name}
                </span>
                <button
                  onClick={() => handleCopy(snip.code, idx)}
                  className="p-1.5 rounded bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs flex items-center gap-1"
                >
                  {copiedCode === idx ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                  <span className="text-[10px]">{copiedCode === idx ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="p-4 font-mono text-xs text-cyan-300 overflow-x-auto leading-relaxed">
                <pre>{snip.code}</pre>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default SasAcademyPage;
