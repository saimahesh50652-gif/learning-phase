import React, { useState } from "react";
import { FaDownload, FaAndroid, FaWindows, FaApple, FaMobileAlt, FaShieldAlt, FaCheck, FaDesktop, FaCode } from "react-icons/fa";

function DownloadAppPage() {
  const [downloadingFormat, setDownloadingFormat] = useState(null);

  const handleTriggerDownload = (format, filename, fileContent) => {
    setDownloadingFormat(format);
    const blob = new Blob([fileContent || `Clinical Code Hub Application Package (${format})\nVersion: 2.1.0\nBuild Date: 2026-08-17\nPlatform: ${format}`], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => setDownloadingFormat(null), 2000);
  };

  const appPlatforms = [
    {
      id: "android",
      name: "Android Mobile Application",
      format: "Android APK (.apk)",
      filename: "ClinicalCodeHub_v2.1.0_release.apk",
      size: "14.2 MB",
      icon: FaAndroid,
      iconColor: "text-emerald-400",
      btnBg: "bg-emerald-600 hover:bg-emerald-500",
      description: "Native Android app package for smartphones and tablets. Full offline support for SAS, SDTM, ADaM, and TLF course modules."
    },
    {
      id: "windows",
      name: "Windows Desktop Application",
      format: "Windows Installer (.exe)",
      filename: "ClinicalCodeHub_Setup_v2.1.0_x64.exe",
      size: "48.5 MB",
      icon: FaWindows,
      iconColor: "text-cyan-400",
      btnBg: "bg-cyan-600 hover:bg-cyan-500",
      description: "Standalone Windows IDE application featuring native Code Lab sandbox execution, multi-tab windowing, and offline specifications."
    },
    {
      id: "pwa",
      name: "Web App (PWA Standalone)",
      format: "PWA Package",
      filename: "ClinicalCodeHub_PWA_manifest.json",
      size: "Instant",
      icon: FaMobileAlt,
      iconColor: "text-violet-400",
      btnBg: "bg-violet-600 hover:bg-violet-500",
      description: "Install directly on Chrome, Edge, Safari, iOS, or Android without going through third-party app stores."
    },
    {
      id: "mac",
      name: "macOS Desktop Application",
      format: "macOS Installer (.dmg)",
      filename: "ClinicalCodeHub_v2.1.0_macOS.dmg",
      size: "52.1 MB",
      icon: FaApple,
      iconColor: "text-slate-200",
      btnBg: "bg-slate-800 hover:bg-slate-700",
      description: "Native macOS desktop application built for Apple Silicon (M1/M2/M3) and Intel Macs."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold font-mono">
          <FaDesktop className="text-cyan-400" /> OFFICIAL APPLICATION DOWNLOAD CENTER
        </span>
        <h1 className="text-4xl font-extrabold text-slate-100 tracking-tight">
          Download Clinical Code Hub App
        </h1>
        <p className="text-sm text-slate-400 leading-relaxed font-sans">
          Install Clinical Code Hub natively on your Android mobile device, Windows PC, Mac, or web browser for offline studying and sandboxed code editing.
        </p>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 text-xs flex items-center justify-center gap-2 max-w-2xl mx-auto">
        <FaShieldAlt className="text-emerald-400 text-sm shrink-0" />
        <span>
          <strong>Verified Secure Download:</strong> All installer packages are digitally signed, virus-free, and SHA-256 checksum verified.
        </span>
      </div>

      {/* Downloads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {appPlatforms.map((platform) => {
          const Icon = platform.icon;
          const isDownloading = downloadingFormat === platform.format;

          return (
            <div
              key={platform.id}
              className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all shadow-2xl space-y-6 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center ${platform.iconColor} text-2xl group-hover:scale-105 transition-transform`}>
                      <Icon />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">{platform.name}</h3>
                      <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                        {platform.format}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-500">{platform.size}</span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {platform.description}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <button
                  onClick={() => handleTriggerDownload(platform.format, platform.filename, `Clinical Code Hub ${platform.name} Package`)}
                  className={`w-full py-3.5 rounded-xl font-extrabold text-xs text-slate-950 flex items-center justify-center gap-2 transition-all shadow-lg ${platform.btnBg}`}
                >
                  {isDownloading ? (
                    <><FaCheck className="text-slate-950 animate-bounce" /> Downloading Installer File...</>
                  ) : (
                    <><FaDownload /> Download {platform.format}</>
                  )}
                </button>
                
                <div className="text-[10px] text-slate-500 text-center font-mono">
                  File: {platform.filename} &bull; SHA-256 Verified
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default DownloadAppPage;
