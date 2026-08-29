import React, { useState } from "react";
import { FaBrain, FaPaperPlane, FaRobot, FaUser, FaLightbulb, FaShieldAlt } from "react-icons/fa";

function AiTutorPage() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Welcome to Clinical Code AI! I am grounded in Clinical Code Hub's knowledge base. Ask me any technical question on SAS, SQL, R, Python, CDISC standards (SDTM, ADaM), TLFs, or clinical interview preparation."
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    "Explain SDTM DM USUBJID derivation logic",
    "How is ADaM Baseline (ABLFL) derived in ADLB?",
    "Difference between PROC MEANS and PROC FREQ?",
    "How to handle partial ISO 8601 dates in SDTM?"
  ];

  const handleSendPrompt = (textToUse) => {
    const text = textToUse || input;
    if (!text.trim()) return;

    const newMessages = [...messages, { sender: "user", text }];
    setMessages(newMessages);
    if (!textToUse) setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "";
      const lower = text.toLowerCase();

      const validKeywords = ["sas", "sql", "r", "python", "cdisc", "cdash", "sdtm", "adam", "tlf", "clinical", "demographics", "adsl", "adae", "adlb", "interview", "recist", "iso"];
      const isValid = validKeywords.some(k => lower.includes(k));

      if (!isValid && !lower.includes("hello") && !lower.includes("hi")) {
        reply = "I am Clinical Code AI. I can only help with SAS, SQL, R, Python, CDISC, CDASH, SDTM, ADaM, TLFs, clinical programming and related Clinical Code Hub content.";
      } else if (lower.includes("ablfl") || lower.includes("baseline")) {
        reply = `### ADaM Baseline (ABLFL) Derivation:
1. Merge SDTM.LB/VS with ADAM.ADSL to inherit Treatment Start Date (\`TRTSDT\`).
2. Filter for non-missing measurements taken on or prior to \`TRTSDT\` (\`LBDTC <= TRTSDT\`).
3. Sort by \`USUBJID\`, \`PARAMCD\`, and descending date/time.
4. Set \`ABLFL = 'Y'\` for the first record per BY-group.
5. Set \`BASE = AVAL\` where \`ABLFL = 'Y'\`.`;
      } else if (lower.includes("usubjid")) {
        reply = `### SDTM USUBJID Standard Construction:
USUBJID uniquely identifies a subject across an entire FDA/EMA submission:
\`\`\`sas
usubjid = catx('-', studyid, siteid, subjid);
\`\`\`
Length must be consistent across all SDTM and ADaM datasets.`;
      } else {
        reply = `Clinical Code AI response: Excellent clinical programming query! Ensure all variable derivations align with CDISC SDTMIG v3.3 / ADaMIG v1.3 guidelines and are validated via 100% independent double programming QC.`;
      }

      setMessages(prev => [...prev, { sender: "ai", text: reply }]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/20 border border-violet-500/40 flex items-center justify-center text-violet-400 text-2xl">
            <FaBrain />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Clinical Code AI Assistant
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Grounded AI tutor for clinical SAS, SQL, R, Python, CDISC standards &amp; interview coaching.
            </p>
          </div>
        </div>
      </div>

      {/* Scope Safeguard Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
        <FaShieldAlt className="text-violet-400 text-sm shrink-0" />
        <span>
          <strong>Grounded Assistant Notice:</strong> Clinical Code AI answers exclusively about SAS, SQL, R, Python, CDISC, SDTM, ADaM, TLFs, and clinical trial programming.
        </span>
      </div>

      {/* Main Chat Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-[550px] flex flex-col">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950/60">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
              {m.sender === "ai" && (
                <div className="w-8 h-8 rounded-xl bg-violet-950 border border-violet-800 flex items-center justify-center text-violet-400 shrink-0 text-sm mt-1">
                  <FaRobot />
                </div>
              )}

              <div className={`max-w-[75%] p-4 rounded-2xl text-xs leading-relaxed ${
                m.sender === "user"
                  ? "bg-cyan-600 text-white font-semibold rounded-tr-none"
                  : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none font-sans"
              }`}>
                {m.text}
              </div>

              {m.sender === "user" && (
                <div className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 shrink-0 text-sm mt-1">
                  <FaUser />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
              <FaRobot className="animate-spin text-violet-400" />
              <span>Clinical Code AI is drafting grounded answer...</span>
            </div>
          )}
        </div>

        {/* Suggested Prompts Pills */}
        <div className="px-6 py-2 bg-slate-950 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto text-[11px] font-mono text-slate-400">
          <FaLightbulb className="text-amber-400 shrink-0" />
          <span className="shrink-0 font-bold">Suggested:</span>
          {samplePrompts.map((sp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendPrompt(sp)}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 shrink-0 transition-colors"
            >
              {sp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3">
          <input
            type="text"
            placeholder="Ask any technical clinical programming question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendPrompt()}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
          />
          <button
            onClick={() => handleSendPrompt()}
            className="px-6 py-3 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 transition-colors flex items-center gap-2"
          >
            <span>Send</span> <FaPaperPlane className="text-[10px]" />
          </button>
        </div>

      </div>

    </div>
  );
}

export default AiTutorPage;
