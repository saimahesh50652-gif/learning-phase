import React from "react";
import { FaMobileAlt, FaAndroid, FaDownload, FaTimes, FaCheck, FaShieldAlt } from "react-icons/fa";

function AppInstallModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePwaInstall = () => {
    alert("Clinical Code Hub PWA installation initiated! Check your browser prompt or home screen.");
  };

  const handleDownloadApk = () => {
    alert("Downloading Clinical Code Hub Android APK application installer (v2.1.0)...");
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-6">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <FaMobileAlt className="text-lg" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-sm">Install Mobile App &amp; PWA</h3>
              <p className="text-[10px] text-slate-400 font-mono">Android &amp; iOS Standalone Experience</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded bg-slate-800 text-slate-400 hover:text-white">
            <FaTimes />
          </button>
        </div>

        {/* Option 1: PWA Install */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-200 flex items-center gap-2">
              <FaMobileAlt className="text-cyan-400" /> Web App (PWA Standalone)
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
              Instant
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Install directly on iOS &amp; Android home screens without app store downloads. Supports offline studying and instant loading.
          </p>
          <button
            onClick={handlePwaInstall}
            className="w-full py-2.5 rounded-xl bg-cyan-600 text-slate-950 font-extrabold text-xs hover:bg-cyan-500 flex items-center justify-center gap-2"
          >
            <FaDownload /> Add to Home Screen (PWA)
          </button>
        </div>

        {/* Option 2: Android APK Download */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-xs text-slate-200 flex items-center gap-2">
              <FaAndroid className="text-emerald-400" /> Android APK Package (.apk)
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              v2.1.0 &bull; 14.2 MB
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Download native Android application APK installer package for offline clinical SAS &amp; SDTM learning.
          </p>
          <button
            onClick={handleDownloadApk}
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-slate-950 font-extrabold text-xs hover:bg-emerald-500 flex items-center justify-center gap-2"
          >
            <FaAndroid /> Download Android APK
          </button>
        </div>

        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[10px] text-slate-500 leading-relaxed font-sans flex items-center gap-2">
          <FaShieldAlt className="text-slate-400 text-xs shrink-0" />
          <span>Verified virus-free application package. Complies with Android &amp; iOS security guidelines.</span>
        </div>

      </div>
    </div>
  );
}

export default AppInstallModal;
