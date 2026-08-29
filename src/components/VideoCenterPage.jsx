import React, { useState } from "react";
import { VIDEOS } from "../data/videosData";
import { FaVideo, FaPlay, FaClock, FaEye, FaBookOpen } from "react-icons/fa";

function VideoCenterPage() {
  const [selectedVideo, setSelectedVideo] = useState(VIDEOS[0]);
  const [activeTab, setActiveTab] = useState("chapters"); // chapters | transcript

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-2xl">
            <FaVideo />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-100">
              Video Learning Platform
            </h1>
            <p className="text-xs text-slate-400 font-sans mt-1">
              High-definition clinical programming lectures, chapter timelines &amp; live transcripts.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Video Player & Details */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Player Container */}
          <div className="relative aspect-video bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-8 group">
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-500/50 flex items-center justify-center text-cyan-400 text-2xl group-hover:scale-110 transition-transform">
              <FaPlay className="ml-1" />
            </div>
            <div className="mt-4 font-bold text-slate-200 text-sm">
              Playing: {selectedVideo.title}
            </div>
            <span className="text-xs text-slate-500 font-mono mt-1">
              HD Video Stream &bull; Instructor: {selectedVideo.instructor}
            </span>
          </div>

          {/* Video Metadata */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="text-cyan-400 font-bold bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/30">
                {selectedVideo.category} &bull; {selectedVideo.level}
              </span>
              <span className="flex items-center gap-4">
                <span className="flex items-center gap-1"><FaClock /> {selectedVideo.duration}</span>
                <span className="flex items-center gap-1"><FaEye /> {selectedVideo.views} Views</span>
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-100">{selectedVideo.title}</h2>
            <p className="text-xs text-slate-400 leading-relaxed">{selectedVideo.description}</p>

            {/* Chapters / Transcript Tabs */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex border-b border-slate-800 space-x-6 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("chapters")}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === "chapters" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400"
                  }`}
                >
                  Video Chapters
                </button>
                <button
                  onClick={() => setActiveTab("transcript")}
                  className={`pb-2 border-b-2 transition-colors ${
                    activeTab === "transcript" ? "border-cyan-400 text-cyan-400" : "border-transparent text-slate-400"
                  }`}
                >
                  Full Transcript
                </button>
              </div>

              {activeTab === "chapters" && (
                <div className="space-y-2">
                  {selectedVideo.chapters.map((ch, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="font-semibold text-slate-200">{ch.title}</span>
                      <span className="font-mono text-cyan-400 text-[11px]">{ch.time}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "transcript" && (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-sans leading-relaxed">
                  {selectedVideo.transcript}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Video Playlist Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
            Featured Video Lectures
          </h3>

          <div className="space-y-3">
            {VIDEOS.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setSelectedVideo(vid)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  selectedVideo.id === vid.id
                    ? "bg-slate-900 border-cyan-500 shadow-lg"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  {vid.category}
                </span>
                <h4 className="font-bold text-slate-100 text-xs">{vid.title}</h4>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>{vid.duration}</span>
                  <span>{vid.instructor}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default VideoCenterPage;
