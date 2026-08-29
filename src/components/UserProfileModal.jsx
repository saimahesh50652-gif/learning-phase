import React, { useState } from "react";
import { FaTimes, FaUser, FaBookmark, FaStickyNote, FaMedal, FaCrown, FaCheck, FaBriefcase } from "react-icons/fa";

function UserProfileModal({ 
  isOpen, 
  onClose, 
  userProfile, 
  onSaveProfile, 
  bookmarks = [], 
  notes = [], 
  isPremium,
  onOpenPremium 
}) {
  const [activeTab, setActiveTab] = useState("preferences");
  const [experience, setExperience] = useState(userProfile.experience || "Intermediate");
  const [interests, setInterests] = useState(userProfile.interests || ["SAS", "SDTM", "ADaM"]);
  const [goal, setGoal] = useState(userProfile.goal || "Become Clinical SAS Programmer");

  if (!isOpen) return null;

  const toggleInterest = (val) => {
    if (interests.includes(val)) {
      setInterests(interests.filter(i => i !== val));
    } else {
      setInterests([...interests, val]);
    }
  };

  const handleSave = () => {
    onSaveProfile({ experience, interests, goal });
    onClose();
  };

  const badges = [
    { title: "SAS Beginner", code: "SAS-1", earned: true },
    { title: "SDTM Explorer", code: "SDTM-1", earned: true },
    { title: "ADaM Analyst", code: "ADAM-1", earned: true },
    { title: "TLF Programmer", code: "TLF-1", earned: false },
    { title: "Clinical Programmer Pro", code: "PRO-1", earned: isPremium }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-xl font-bold">
              <FaUser />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                User Learning Profile
                {isPremium && (
                  <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                    <FaCrown className="text-[9px]" /> PRO MEMBER
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400 font-mono">Personalized Learning &amp; Badges</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
            <FaTimes />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 pt-3 space-x-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("preferences")}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === "preferences" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            Learning Preferences
          </button>
          <button
            onClick={() => setActiveTab("bookmarks")}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "bookmarks" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <FaBookmark className="text-[10px]" /> Bookmarks ({bookmarks.length})
          </button>
          <button
            onClick={() => setActiveTab("notes")}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "notes" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <FaStickyNote className="text-[10px]" /> My Notes ({notes.length})
          </button>
          <button
            onClick={() => setActiveTab("badges")}
            className={`pb-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === "badges" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <FaMedal className="text-[10px]" /> Badges
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {activeTab === "preferences" && (
            <div className="space-y-6">
              
              {/* Experience Level */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Experience Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Beginner", "Intermediate", "Advanced", "Professional"].map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setExperience(lvl)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        experience === lvl
                          ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-sm"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Interests */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Subject Interests (Select All That Apply)
                </label>
                <div className="flex flex-wrap gap-2">
                  {["SAS", "SQL", "R", "Python", "SDTM", "ADaM", "TLF", "CDISC"].map((sub) => {
                    const isSel = interests.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleInterest(sub)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                          isSel
                            ? "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        {isSel && <FaCheck className="text-[10px]" />}
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Career Goal */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Primary Career Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-sans"
                >
                  <option value="Learn programming">Learn programming fundamentals</option>
                  <option value="Become Clinical SAS Programmer">Become Clinical SAS Programmer</option>
                  <option value="Become Statistical Programmer">Become Statistical Programmer</option>
                  <option value="Improve interview skills">Improve clinical interview skills</option>
                  <option value="Learn CDISC">Master CDISC standards (SDTM/ADaM)</option>
                </select>
              </div>

            </div>
          )}

          {activeTab === "bookmarks" && (
            <div className="space-y-3">
              {bookmarks.length > 0 ? (
                bookmarks.map((bm, i) => (
                  <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs flex justify-between items-center">
                    <span className="font-semibold text-slate-200">{bm.title || bm}</span>
                    <span className="text-[10px] text-cyan-400 font-mono">Saved</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs font-mono">
                  No bookmarks saved yet. Click bookmark buttons across course lessons to save items here!
                </div>
              )}
            </div>
          )}

          {activeTab === "notes" && (
            <div className="space-y-3">
              {notes.length > 0 ? (
                notes.map((n, i) => (
                  <div key={i} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs space-y-1">
                    <div className="font-semibold text-cyan-400">{n.lessonTitle || "Lesson Note"}</div>
                    <p className="text-slate-300 font-mono text-[11px]">{n.text}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-500 text-xs font-mono">
                  No personal notes added yet. Take notes while studying lessons!
                </div>
              )}
            </div>
          )}

          {activeTab === "badges" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {badges.map((b, idx) => (
                <div 
                  key={idx}
                  className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all ${
                    b.earned 
                      ? "bg-slate-950 border-cyan-500/40 text-slate-100" 
                      : "bg-slate-950/40 border-slate-800/80 text-slate-600 opacity-60"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    b.earned ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-800 text-slate-600"
                  }`}>
                    <FaMedal className="text-lg" />
                  </div>
                  <span className="text-xs font-bold">{b.title}</span>
                  <span className="text-[10px] font-mono text-slate-500 mt-1">{b.code}</span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full mt-2 ${
                    b.earned ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-800 text-slate-500"
                  }`}>
                    {b.earned ? "Unlocked" : "Locked"}
                  </span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex items-center justify-between">
          {!isPremium ? (
            <button
              onClick={() => { onClose(); onOpenPremium(); }}
              className="text-xs font-bold text-amber-400 hover:underline flex items-center gap-1"
            >
              <FaCrown /> Upgrade to Pro
            </button>
          ) : (
            <span className="text-xs font-semibold text-emerald-400">Pro Subscription Active</span>
          )}

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-cyan-600 text-slate-950 font-bold text-xs hover:bg-cyan-500 transition-colors"
          >
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  );
}

export default UserProfileModal;
