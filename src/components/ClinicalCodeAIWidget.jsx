import React, { useState } from "react";
import { FaBrain, FaTimes, FaPaperPlane, FaRobot, FaUser, FaCode, FaLightbulb, FaExpand } from "react-icons/fa";

function ClinicalCodeAIWidget({ isOpen, onClose, onExpandFull }) {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am Clinical Code AI. Ask me anything about SAS, SQL, R, Python, CDISC, SDTM, ADaM, TLFs, or clinical programming interview questions!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    const newMessages = [...messages, { sender: "user", text: userMsg }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();

      // Off-topic refusal check
      const validKeywords = ["sas", "sql", "r", "python", "cdisc", "cdash", "sdtm", "adam", "tlf", "clinical", "demographics", "adsl", "adae", "adlb", "interview", "recist", "pharma", "protocol"];
      const isValid = validKeywords.some(k => lower.includes(k));

      if (!isValid && !lower.includes("hello") && !lower.includes("hi")) {
        reply = "I am Clinical Code AI. I can only help with SAS, SQL, R, Python, CDISC, CDASH, SDTM, ADaM, TLFs, clinical programming and related Clinical Code Hub content.";
      } else if (lower.includes("sdtm") || lower.includes("dm")) {
        reply = `### SDTM DM Domain Explanation:
- **STUDYID**: Protocol identifier.
- **USUBJID**: Concatenation of \`STUDYID-SITEID-SUBJID\`.
- **RFSTDTC**: First dose reference start date (ISO 8601 YYYY-MM-DD format).
- **AGE / AGEU**: Subject age and units ('YEARS').

\`\`\`sas
/* Sample SDTM DM derivation */
data sdtm.dm;
  set raw.demog;
  usubjid = catx('-', studyid, siteid, subjid);
  domain = 'DM';
run;
\`\`\``;
      } else if (lower.includes("adam") || lower.includes("adsl")) {
        reply = `### ADaM ADSL Standard Overview:
ADSL (Subject-Level Analysis Dataset) is the mandatory baseline dataset containing:
1. **TRT01P** (Planned Treatment 01)
2. **TRT01A** (Actual Treatment 01)
3. **SAFFL** ('Y' if dosed at least once)
4. **ITTFL** ('Y' if randomized)

\`\`\`sas
data adam.adsl;
  set sdtm.dm;
  saffl = ifc(not missing(rfstdtc), 'Y', 'N');
run;
\`\`\``;
      } else if (lower.includes("sas")) {
        reply = `In SAS clinical programming, the DATA Step operates via compilation (allocating the Program Data Vector) and execution (looping row by row). Always use PROC CONTENTS to verify variable lengths before merging!`;
      } else if (lower.includes("sql")) {
        reply = `In PROC SQL or database queries for clinical trials, use \`HAVING COUNT(*)\` for subject adverse event frequency filtering and explicit \`LEFT JOIN\`s when linking DM to AE.`;
      } else {
        reply = `Clinical Code AI response: Excellent clinical programming query! In production clinical workflows, ensure all derivations are backed by detailed specification documents and validated via 100% independent double programming QC.`;
      }

      setMessages(prev => [...prev, { sender: "ai", text: reply }]);
      setIsTyping(false);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] h-[520px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
      
      {/* Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400">
            <FaBrain className="text-base" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 text-xs flex items-center gap-1.5">
              Clinical Code AI <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">Grounded Clinical Tutor</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={onExpandFull}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs"
            title="Expand Full AI Page"
          >
            <FaExpand />
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs"
          >
            <FaTimes />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/50">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-2.5 ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
            {m.sender === "ai" && (
              <div className="w-7 h-7 rounded-lg bg-violet-950 border border-violet-800 flex items-center justify-center text-violet-400 shrink-0 text-xs mt-1">
                <FaRobot />
              </div>
            )}

            <div className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed ${
              m.sender === "user"
                ? "bg-cyan-600 text-white rounded-tr-none font-medium"
                : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none font-sans"
            }`}>
              {m.text}
            </div>

            {m.sender === "user" && (
              <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 text-xs mt-1">
                <FaUser />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
            <FaRobot className="animate-spin text-violet-400" />
            <span>Clinical Code AI is thinking...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask SAS, SQL, R, SDTM, ADaM, or TLF questions..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
        />
        <button
          onClick={handleSend}
          className="p-2 rounded-xl bg-cyan-600 text-slate-950 hover:bg-cyan-500 font-bold transition-colors"
        >
          <FaPaperPlane className="text-xs" />
        </button>
      </div>

    </div>
  );
}

export default ClinicalCodeAIWidget;
