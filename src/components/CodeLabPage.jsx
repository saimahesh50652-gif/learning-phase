import React, { useState } from "react";
import { FaTerminal, FaPlay, FaCopy, FaCheck, FaExchangeAlt, FaBrain, FaBookOpen, FaShieldAlt, FaDatabase } from "react-icons/fa";
import { SiR, SiPython } from "react-icons/si";

function CodeLabPage() {
  const [labMode, setLabMode] = useState("editor"); // editor | compare | translator | vault
  const [selectedLang, setSelectedLang] = useState("SAS");
  const [codeContent, setCodeContent] = useState(`/* SAS PROC MEANS for ADSL Treatment Arm Age Summary */
proc means data=adam.adsl nway noprint;
    class trt01a;
    var age;
    output out=work.age_summary
        n=n_subjects
        mean=mean_age
        std=sd_age;
run;

proc print data=work.age_summary;
run;`);
  
  const [outputLog, setOutputLog] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [aiExplanation, setAiExplanation] = useState(null);

  // Translator state
  const [fromLang, setFromLang] = useState("SAS");
  const [toLang, setToLang] = useState("R");
  const [translateInput, setTranslateInput] = useState(`data work.demog;\n  set sdtm.dm;\n  if age >= 65;\nrun;`);
  const [translateOutput, setTranslateOutput] = useState(`library(dplyr)\ndemog <- dm %>% filter(AGE >= 65)`);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutputLog("Submitting code to sandboxed execution environment...\nChecking syntax...");

    setTimeout(() => {
      if (selectedLang === "SAS") {
        setOutputLog(`NOTE: PROCEDURE MEANS used (Total process time):
      real time           0.04 seconds
      cpu time            0.03 seconds

NOTE: The data set WORK.AGE_SUMMARY has 3 observations and 5 variables.
NOTE: PROCEDURE PRINT used (Total process time):
      real time           0.02 seconds

--- OUTPUT DATASET: WORK.AGE_SUMMARY ---
TRT01A            n_subjects    mean_age    sd_age
Placebo               50          54.2       10.4
Drug X 100mg          50          52.8        9.8
Drug X 200mg          50          56.1       11.2`);
      } else if (selectedLang === "SQL") {
        setOutputLog(`Query Executed Successfully in 12ms.

TRT01A           n_subjects   mean_age
Placebo              50         54.2
Drug X 100mg         50         52.8
Drug X 200mg         50         56.1`);
      } else if (selectedLang === "R") {
        setOutputLog(`[1] "Execution Finished in 0.05s"

# A tibble: 3 x 3
  TRT01A       n_subjects mean_age
  <chr>             <int>    <dbl>
1 Placebo              50     54.2
2 Drug X 100mg         50     52.8
3 Drug X 200mg         50     56.1`);
      } else {
        setOutputLog(`Process finished with exit code 0
         TRT01A  n_subjects  mean_age
0       Placebo          50      54.2
1  Drug X 100mg          50      52.8
2  Drug X 200mg          50      56.1`);
      }
      setIsRunning(false);
    }, 600);
  };

  const handleExplainCode = () => {
    setAiExplanation(`Line 1-3: Defines PROC MEANS targeting 'adam.adsl' classing by 'trt01a'.
Line 4: Specifies continuous variable 'age'.
Line 5-8: Generates output dataset 'work.age_summary' with n, mean, and standard deviation.
Clinical Application: Standard demographic baseline summary table input.`);
  };

  const handleTranslate = () => {
    setTranslateOutput(`// Educational Conversion Result (${fromLang} -> ${toLang}):
library(dplyr)
demog <- dm %>% filter(AGE >= 65)`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-2xl">
            <FaTerminal />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Interactive Code Lab &amp; Translator
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Sandboxed code execution, language comparison &amp; educational cross-conversions.
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          {[
            { id: "editor", label: "Code Editor" },
            { id: "compare", label: "Compare Languages" },
            { id: "translator", label: "Code Translator" }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setLabMode(m.id)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                labMode === m.id ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mode 1: Interactive Code Editor */}
      {labMode === "editor" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Editor Input Panel */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {["SAS", "SQL", "R", "Python"].map((l) => (
                  <button
                    key={l}
                    onClick={() => setSelectedLang(l)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                      selectedLang === l ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-slate-200 bg-slate-900"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExplainCode}
                  className="px-3 py-1.5 rounded-lg bg-violet-600/20 text-violet-300 border border-violet-500/40 text-xs font-bold hover:bg-violet-600/30 flex items-center gap-1.5"
                >
                  <FaBrain /> AI Explain
                </button>
                <button
                  onClick={handleRunCode}
                  className="px-4 py-1.5 rounded-lg bg-cyan-600 text-slate-950 text-xs font-extrabold hover:bg-cyan-500 flex items-center gap-1.5 shadow-md"
                >
                  <FaPlay className="text-[10px]" /> Run Code
                </button>
              </div>
            </div>

            <div className="p-4 bg-slate-950 flex-1 font-mono text-xs text-cyan-300">
              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                className="w-full h-80 bg-transparent text-cyan-300 focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Log Output & AI Explanation Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-4 space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                Log &amp; Output Console
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 min-h-[220px] overflow-y-auto">
                {isRunning ? (
                  <span className="text-cyan-400 animate-pulse">Processing code in sandbox...</span>
                ) : (
                  outputLog || "Click 'Run Code' to execute snippet in sandboxed simulation."
                )}
              </div>
            </div>

            {aiExplanation && (
              <div className="bg-violet-950/30 border border-violet-500/40 rounded-2xl p-4 space-y-2 text-xs font-sans text-slate-200">
                <div className="font-bold text-violet-300 flex items-center gap-1.5">
                  <FaBrain /> AI Code Breakdown
                </div>
                <p className="text-slate-300 leading-relaxed font-mono text-[11px] whitespace-pre-line">{aiExplanation}</p>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Mode 2: Language Comparison */}
      {labMode === "compare" && (
        <div className="space-y-6">
          <div className="text-xs text-slate-400">
            Comparing code syntax across languages for task: <strong>"Calculate treatment-group mean age"</strong>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-xs text-cyan-400 font-mono">SAS Code</div>
              <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300">
                <pre>{`proc means data=adsl;\n  class trt01a;\n  var age;\nrun;`}</pre>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-xs text-cyan-400 font-mono">SQL Code</div>
              <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300">
                <pre>{`SELECT TRT01A, AVG(AGE)\nFROM ADSL\nGROUP BY TRT01A;`}</pre>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-xs text-cyan-400 font-mono">R Code (dplyr)</div>
              <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300">
                <pre>{`df %>% group_by(TRT01A) %>%\n  summarise(mean_age = mean(AGE, na.rm = TRUE))`}</pre>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <div className="font-bold text-xs text-cyan-400 font-mono">Python Code (Pandas)</div>
              <div className="p-3 bg-slate-950 rounded-xl font-mono text-xs text-slate-300">
                <pre>{`df.groupby("TRT01A")["AGE"].mean()`}</pre>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Mode 3: Educational Code Translator */}
      {labMode === "translator" && (
        <div className="space-y-6">
          
          <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
            <FaShieldAlt className="text-sm shrink-0" />
            <span>
              <strong>Disclaimer:</strong> Educational code conversions are AI-assisted guidelines. All translated programs require formal validation before production regulatory submission.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>Source Code ({fromLang})</span>
                <select
                  value={fromLang}
                  onChange={(e) => setFromLang(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded p-1 text-xs text-cyan-400 font-mono"
                >
                  <option value="SAS">SAS</option>
                  <option value="R">R</option>
                  <option value="Python">Python</option>
                  <option value="SQL">SQL</option>
                </select>
              </div>

              <textarea
                value={translateInput}
                onChange={(e) => setTranslateInput(e.target.value)}
                className="w-full h-60 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-cyan-300 focus:outline-none"
              />

              <button
                onClick={handleTranslate}
                className="w-full py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-bold text-xs hover:bg-cyan-500 flex items-center justify-center gap-2"
              >
                <FaExchangeAlt /> Translate Code
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>Target Code ({toLang})</span>
                <select
                  value={toLang}
                  onChange={(e) => setToLang(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded p-1 text-xs text-cyan-400 font-mono"
                >
                  <option value="R">R</option>
                  <option value="Python">Python</option>
                  <option value="SQL">SQL</option>
                  <option value="SAS">SAS</option>
                </select>
              </div>

              <div className="h-60 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-emerald-300 overflow-y-auto">
                <pre>{translateOutput}</pre>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default CodeLabPage;
