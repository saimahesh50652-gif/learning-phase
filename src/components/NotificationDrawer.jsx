import React from "react";
import { FaTimes, FaBell, FaCheckCircle, FaBookOpen, FaCrown, FaLightbulb } from "react-icons/fa";

function NotificationDrawer({ isOpen, onClose, onSelectView }) {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: "New SDTM v3.4 Module Available",
      desc: "Deep dive into SDTM v3.4 updates, trial design domains, and Controlled Terminology additions.",
      time: "10 mins ago",
      type: "course",
      icon: FaBookOpen,
      view: "sdtm-master"
    },
    {
      id: 2,
      title: "Daily Code Challenge Ready",
      desc: "Test your SAS PROC SQL join logic and derivation rules in today's micro quiz.",
      time: "2 hours ago",
      type: "quiz",
      icon: FaLightbulb,
      view: "courses"
    },
    {
      id: 3,
      title: "Clinical Code Hub Pro Feature",
      desc: "Unlock all 10 real-world clinical projects and AI mock interview simulations.",
      time: "1 day ago",
      type: "pro",
      icon: FaCrown,
      view: "premium"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-sm bg-slate-900 h-full border-l border-slate-800 p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <FaBell className="text-cyan-400" />
              <span className="font-bold text-slate-100 text-sm">Notifications &amp; Updates</span>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          <div className="space-y-3">
            {notifications.map((n) => {
              const Icon = n.icon;
              return (
                <div 
                  key={n.id}
                  onClick={() => {
                    onSelectView(n.view);
                    onClose();
                  }}
                  className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 cursor-pointer transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center text-cyan-400 shrink-0">
                      <Icon className="text-sm" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300">
                        {n.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        {n.desc}
                      </p>
                      <span className="text-[10px] text-slate-500 font-mono mt-2 block">
                        {n.time}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <button 
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-2"
          >
            <FaCheckCircle className="text-emerald-400" /> Mark All as Read
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationDrawer;
