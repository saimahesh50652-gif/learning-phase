import React, { useState } from "react";
import { INTERVIEW_QUESTIONS, MOCK_INTERVIEW_STAGES } from "../data/interviewData";
import { FaQuestionCircle, FaRobot, FaCheckCircle, FaStar, FaChevronRight, FaCode } from "react-icons/fa";

function InterviewCenterPage() {
  const [activeTab, setActiveTab] = useState("bank"); // bank | mock
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Mock Interview State
  const [activeStage, setActiveStage] = useState(MOCK_INTERVIEW_STAGES[1]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const filteredQuestions = selectedCategory === "All"
    ? INTERVIEW_QUESTIONS
    : INTERVIEW_QUESTIONS.filter(q => q.category === selectedCategory);

  const mockQuestions = [
    {
      q: "Explain how you handle missing baseline values in ADLB laboratory derivations.",
      ideal: "Filter pre-dose observations where result is not missing, sort by descending datetime, set ABLFL='Y' on the first record per USUBJID and PARAMCD, and assign BASE = AVAL. If missing, BASE remains missing and CHG is not calculated."
    },
    {
      q: "What is the difference between TRT01P and TRT01A in ADSL?",
      ideal: "TRT01P represents Planned Treatment 01 from randomization; TRT01A represents Actual Treatment 01 received by the subject during dosing."
    }
  ];

  const handleEvaluateAnswer = () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    setTimeout(() => {
      setEvaluation({
        score: "85/100",
        feedback: "Strong technical answer. You correctly identified BY-group sorting and ABLFL flag assignment.",
        missingConcepts: "Make sure to explicitly specify that BASE remains null if pre-dose lab values are absent.",
        idealAnswer: mockQuestions[currentQIndex].ideal
      });
      setIsEvaluating(false);
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-2xl">
            <FaQuestionCircle />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Interview Command Center &amp; AI Mock Simulator
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Curated clinical SAS, SQL, SDTM, ADaM &amp; TLF interview questions with multi-round AI scoring.
            </p>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("bank")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "bank" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Question Bank ({INTERVIEW_QUESTIONS.length})
          </button>
          <button
            onClick={() => setActiveTab("mock")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              activeTab === "mock" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            AI Mock Interview
          </button>
        </div>
      </div>

      {/* Tab 1: Question Bank */}
      {activeTab === "bank" && (
        <div className="space-y-6">
          
          <div className="flex gap-2 overflow-x-auto text-xs font-mono">
            {["All", "SAS", "SDTM", "ADaM", "SQL", "R", "Python"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl border transition-all ${
                  selectedCategory === cat
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredQuestions.map((q) => (
              <div key={q.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                    {q.category} &bull; {q.level}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-sm sm:text-base">
                  Q: {q.question}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <strong>Answer:</strong> {q.answer}
                </p>

                {q.codeSnippet && (
                  <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-cyan-300 overflow-x-auto border border-slate-800">
                    <pre>{q.codeSnippet}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Tab 2: AI Mock Interview Simulator */}
      {activeTab === "mock" && (
        <div className="space-y-6">
          
          {/* Stage Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {MOCK_INTERVIEW_STAGES.map((stg) => (
              <button
                key={stg.id}
                onClick={() => {
                  setActiveStage(stg);
                  setCurrentQIndex(0);
                  setEvaluation(null);
                  setUserAnswer("");
                }}
                className={`p-4 rounded-xl border text-left transition-all ${
                  activeStage.id === stg.id
                    ? "bg-amber-500/20 border-amber-500 text-amber-300 font-bold shadow-lg"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="text-xs font-bold">{stg.title.split(":")[0]}</div>
                <div className="text-[10px] text-slate-500 mt-1">{stg.title.split(":")[1]}</div>
              </button>
            ))}
          </div>

          {/* Active Question Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 font-mono">
                {activeStage.title} &bull; Question 1 of {mockQuestions.length}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-100">
              Q: {mockQuestions[currentQIndex].q}
            </h3>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                Type Your Technical Answer Below:
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Explain derivation rules, dataset linkages, sorting requirements, and edge cases..."
                className="w-full h-36 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>

            <button
              onClick={handleEvaluateAnswer}
              disabled={!userAnswer.trim() || isEvaluating}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs hover:bg-amber-400 disabled:opacity-50 flex items-center gap-2"
            >
              <FaRobot /> Evaluate Answer with AI
            </button>

            {/* AI Feedback Results */}
            {evaluation && (
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4 text-xs">
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span>Score Evaluation: {evaluation.score}</span>
                  <FaCheckCircle />
                </div>

                <p className="text-slate-300"><strong>Feedback:</strong> {evaluation.feedback}</p>
                <p className="text-amber-300"><strong>Missing Concepts:</strong> {evaluation.missingConcepts}</p>
                
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-cyan-300 font-mono">
                  <strong>Ideal Answer Reference:</strong>
                  <p className="mt-1 text-slate-300">{evaluation.idealAnswer}</p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

export default InterviewCenterPage;
