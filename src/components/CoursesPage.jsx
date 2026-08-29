import React, { useState } from "react";
import { COURSES } from "../data/coursesData";
import { 
  FaBook, FaCheckCircle, FaBookmark, FaRegBookmark, FaStickyNote, 
  FaClock, FaUser, FaStar, FaChevronRight, FaChevronLeft, FaExpand,
  FaCompress, FaQuestionCircle, FaPlay, FaCode
} from "react-icons/fa";

function CoursesPage({ bookmarks = [], onToggleBookmark, notes = [], onAddNote }) {
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
  const [activeLesson, setActiveLesson] = useState(COURSES[0].modules[0].lessons[0]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");
  const [studyMode, setStudyMode] = useState(false);
  const [lessonTab, setLessonTab] = useState("content"); // content | exercise | quiz
  const [selectedQuizOption, setSelectedQuizOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");

  const filteredCourses = activeCategoryFilter === "All"
    ? COURSES
    : COURSES.filter(c => c.category === activeCategoryFilter);

  const isBookmarked = bookmarks.some(b => b.id === activeLesson.id);
  const isCompleted = completedLessons.includes(activeLesson.id);

  const handleMarkComplete = () => {
    if (!isCompleted) {
      setCompletedLessons([...completedLessons, activeLesson.id]);
    }
  };

  const handleSaveNote = () => {
    if (!newNoteText.trim()) return;
    onAddNote({
      lessonId: activeLesson.id,
      lessonTitle: activeLesson.title,
      text: newNoteText.trim()
    });
    setNewNoteText("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Header */}
      {!studyMode && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100 flex items-center gap-3">
              <FaBook className="text-cyan-400 text-2xl" /> Course Academy
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Structured clinical SAS, SQL, R, Python, SDTM, ADaM, and TLF courses with practical code and quizzes.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800 text-xs font-mono">
            {["All", "SAS", "SDTM", "ADaM", "R", "Python"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  activeCategoryFilter === cat
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Course Player Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Outline Sidebar (Hidden in Study Mode) */}
        {!studyMode && (
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-6 max-h-[800px] overflow-y-auto">
            
            {/* Course Selector Dropdown */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Select Course
              </label>
              <select
                value={selectedCourse.id}
                onChange={(e) => {
                  const found = COURSES.find(c => c.id === e.target.value);
                  if (found) {
                    setSelectedCourse(found);
                    setActiveLesson(found.modules[0].lessons[0]);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-sans font-semibold"
              >
                {filteredCourses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.level})
                  </option>
                ))}
              </select>
            </div>

            {/* Course Information Header */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                {selectedCourse.category} &bull; {selectedCourse.level}
              </span>
              <h3 className="font-bold text-sm text-slate-100">{selectedCourse.title}</h3>
              <p className="text-xs text-slate-400">{selectedCourse.description}</p>
              <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-2 font-mono">
                <span className="flex items-center gap-1"><FaClock /> {selectedCourse.duration}</span>
                <span className="flex items-center gap-1"><FaStar className="text-amber-400" /> {selectedCourse.rating}</span>
              </div>
            </div>

            {/* Modules & Lessons Accordion */}
            <div className="space-y-4">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Course Syllabus
              </div>

              {selectedCourse.modules.map((mod) => (
                <div key={mod.id} className="space-y-2">
                  <div className="text-xs font-bold text-cyan-400 bg-slate-950 px-3 py-2 rounded-lg border border-slate-800">
                    {mod.title}
                  </div>

                  <div className="space-y-1 pl-2">
                    {mod.lessons.map((les) => {
                      const isActive = activeLesson.id === les.id;
                      const isDone = completedLessons.includes(les.id);
                      return (
                        <button
                          key={les.id}
                          onClick={() => {
                            setActiveLesson(les);
                            setLessonTab("content");
                            setQuizSubmitted(false);
                            setSelectedQuizOption(null);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs text-left transition-all ${
                            isActive
                              ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/40 font-semibold"
                              : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            {isDone ? (
                              <FaCheckCircle className="text-emerald-400 text-xs shrink-0" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-slate-700 shrink-0"></div>
                            )}
                            <span className="truncate max-w-[200px]">{les.title}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono">{les.duration}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* Right Lesson Viewer Panel */}
        <div className={studyMode ? "lg:col-span-12" : "lg:col-span-8"}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl space-y-6 p-6 sm:p-8">
            
            {/* Player Control Bar */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                  Lesson View
                </span>
                <h2 className="font-bold text-slate-100 text-sm sm:text-base">
                  {activeLesson.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {/* Bookmark Toggle */}
                <button
                  onClick={() => onToggleBookmark(activeLesson)}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-cyan-400 text-xs"
                  title="Bookmark Lesson"
                >
                  {isBookmarked ? <FaBookmark className="text-cyan-400" /> : <FaRegBookmark />}
                </button>

                {/* Study Mode Toggle */}
                <button
                  onClick={() => setStudyMode(!studyMode)}
                  className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-colors ${
                    studyMode
                      ? "bg-cyan-500 text-slate-950 font-bold border-cyan-400"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"
                  }`}
                  title="Toggle Focus Study Mode"
                >
                  {studyMode ? <FaCompress /> : <FaExpand />}
                  <span className="hidden sm:inline">{studyMode ? "Exit Focus" : "Focus Mode"}</span>
                </button>
              </div>
            </div>

            {/* Lesson Tabs Header */}
            <div className="flex border-b border-slate-800 space-x-6 text-xs font-semibold">
              <button
                onClick={() => setLessonTab("content")}
                className={`pb-3 border-b-2 transition-colors ${
                  lessonTab === "content" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                Lesson Explanation
              </button>
              <button
                onClick={() => setLessonTab("exercise")}
                className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                  lessonTab === "exercise" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <FaCode className="text-xs" /> Practical Code
              </button>
              {activeLesson.quiz && (
                <button
                  onClick={() => setLessonTab("quiz")}
                  className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
                    lessonTab === "quiz" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <FaQuestionCircle className="text-xs" /> Knowledge Quiz
                </button>
              )}
            </div>

            {/* Tab 1: Lesson Content */}
            {lessonTab === "content" && (
              <div className="space-y-6">
                
                {/* Main Content Markdown Render */}
                <div className="prose prose-invert prose-xs sm:prose-sm max-w-none text-slate-300 leading-relaxed font-sans space-y-4">
                  {activeLesson.content.split('\n\n').map((paragraph, i) => {
                    if (paragraph.startsWith('```')) {
                      const codeLines = paragraph.replace(/```[a-z]*/g, '').trim();
                      return (
                        <div key={i} className="my-4 p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
                          <pre>{codeLines}</pre>
                        </div>
                      );
                    }
                    if (paragraph.startsWith('###')) {
                      return <h3 key={i} className="text-base font-bold text-slate-100 mt-6 mb-2">{paragraph.replace('###', '').trim()}</h3>;
                    }
                    return <p key={i}>{paragraph}</p>;
                  })}
                </div>

                {/* Key Points Card */}
                {activeLesson.keyPoints && (
                  <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
                    <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                      Key Takeaways
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300 font-sans">
                      {activeLesson.keyPoints.map((kp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <FaCheckCircle className="text-cyan-400 text-xs shrink-0 mt-0.5" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            )}

            {/* Tab 2: Practical Code */}
            {lessonTab === "exercise" && (
              <div className="space-y-4">
                <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Sample Production Program
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
                  <pre>{activeLesson.codeExample}</pre>
                </div>
                <p className="text-xs text-slate-400">
                  Tip: Copy this snippet into the <strong>Code Lab</strong> to simulate execution and view log output.
                </p>
              </div>
            )}

            {/* Tab 3: Knowledge Quiz */}
            {lessonTab === "quiz" && activeLesson.quiz && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                  <h3 className="font-bold text-sm text-slate-100">
                    {activeLesson.quiz.question}
                  </h3>

                  <div className="space-y-2">
                    {activeLesson.quiz.options.map((opt, optIdx) => (
                      <button
                        key={optIdx}
                        disabled={quizSubmitted}
                        onClick={() => setSelectedQuizOption(optIdx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all ${
                          selectedQuizOption === optIdx
                            ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 font-bold"
                            : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>

                  {!quizSubmitted ? (
                    <button
                      disabled={selectedQuizOption === null}
                      onClick={() => setQuizSubmitted(true)}
                      className="px-5 py-2 rounded-xl bg-cyan-600 text-slate-950 font-bold text-xs hover:bg-cyan-500 disabled:opacity-50 transition-colors"
                    >
                      Submit Quiz Answer
                    </button>
                  ) : (
                    <div className={`p-4 rounded-xl text-xs space-y-2 ${
                      selectedQuizOption === activeLesson.quiz.correctIndex
                        ? "bg-emerald-950/40 border border-emerald-500/40 text-emerald-300"
                        : "bg-rose-950/40 border border-rose-500/40 text-rose-300"
                    }`}>
                      <div className="font-bold">
                        {selectedQuizOption === activeLesson.quiz.correctIndex ? "Correct Answer!" : "Incorrect Answer"}
                      </div>
                      <p>{activeLesson.quiz.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Personal Notes Drawer */}
            <div className="pt-6 border-t border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <FaStickyNote className="text-cyan-400" /> Personal Notes
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type personal study notes for this lesson..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleSaveNote}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs hover:bg-slate-700"
                >
                  Save Note
                </button>
              </div>
            </div>

            {/* Footer Lesson Complete & Navigation */}
            <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={handleMarkComplete}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  isCompleted
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                    : "bg-cyan-600 text-slate-950 hover:bg-cyan-500 shadow-md"
                }`}
              >
                <FaCheckCircle />
                {isCompleted ? "Completed" : "Mark as Complete"}
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold">
                <button className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white flex items-center gap-1">
                  <FaChevronLeft className="text-[10px]" /> Prev Lesson
                </button>
                <button className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1">
                  Next Lesson <FaChevronRight className="text-[10px]" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default CoursesPage;
