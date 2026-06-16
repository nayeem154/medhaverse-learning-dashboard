import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Flame,
  Clock,
  Play,
  Calendar,
  Video,
  Award,
  BookOpen,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Users,
  Compass,
  Trophy,
  X,
  Volume2,
  Maximize,
  Check,
  ChevronRight,
  UserCheck
} from "lucide-react";
import { StudentProfile, OverviewMetrics, LiveClass, VideoItem, LeaderboardUser } from "../types";

interface DashboardViewProps {
  profile: StudentProfile;
  metrics: OverviewMetrics;
  upcomingClasses: LiveClass[];
  continueWatching: VideoItem[];
  leaderboard: LeaderboardUser[];
  onOpenAiAssistant: () => void;
  setActiveTab: (tab: string) => void;
}

export default function DashboardView({
  profile,
  metrics,
  upcomingClasses,
  continueWatching,
  leaderboard,
  onOpenAiAssistant,
  setActiveTab
}: DashboardViewProps) {
  // Live Class Registration States
  const [registeredIds, setRegisteredIds] = useState<string[]>(
    upcomingClasses.filter((c) => c.isRegistered).map((c) => c.id)
  );

  // Video Player Modal States
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);

  // Tips Rotation
  const [tipIndex, setTipIndex] = useState(0);
  const topperTips = [
    {
      subject: "Higher Math",
      tip: "Integration processes need substitution tricks. BUET admissions ask at least 2 substitution equations every year!",
      author: "Tahmid Ahmed (BUET Rank #1)"
    },
    {
      subject: "Chemistry",
      tip: "Classify electrophiles vs nucleophiles first. Aldol and Cannizzaro mechanisms are Dhaka Board staples.",
      author: "Nusrat Jahan (DMC Rank #2)"
    },
    {
      subject: "Physics",
      tip: "For rotational torque calculations, construct clear free-body diagrams for pulley tension before substituting inertia values.",
      author: "Naim Bhuiyan (Dhaka College)"
    }
  ];

  // Rotate tips automatically every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % topperTips.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // Video progress tick simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying && activeVideo) {
      interval = setInterval(() => {
        setPlaybackProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            alert(`🎉 Congratulations! You have finished watching: ${activeVideo.title}`);
            return 100;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeVideo]);

  const handleRegisterToggle = (classId: string) => {
    if (registeredIds.includes(classId)) {
      setRegisteredIds((prev) => prev.filter((id) => id !== classId));
      alert("⚠️ Class registration cancelled.");
    } else {
      setRegisteredIds((prev) => [...prev, classId]);
      alert("✅ Registered successfully! We will text you a reminder 15 minutes before the class starts.");
    }
  };

  const handlePlayVideoClick = (video: VideoItem) => {
    setActiveVideo(video);
    setPlaybackProgress(video.progress);
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setActiveVideo(null);
    setIsPlaying(false);
  };

  // Level XP Progress calculations
  const xpInCurrentLevel = profile.xp % 1000;
  const xpNeededForNextLevel = 1000 - xpInCurrentLevel;
  const progressPercent = (xpInCurrentLevel / 1000) * 100;

  return (
    <div className="space-y-6">
      {/* 1. Welcome Glassmorphism Hero Section */}
      <div className="bg-gradient-to-tr from-[#0F172A] to-[#1E1B4B] text-white p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-xl border border-gray-800">
        {/* Decorative background glow circles */}
        <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-[#8855FD]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[20%] w-60 h-60 bg-[#3B82F6]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#8855FD]/20 border border-[#8855FD]/40 text-[#A78BFA] px-2.5 py-0.5 rounded-lg text-[10px] font-mono uppercase tracking-widest font-black">
                {profile.batch}
              </span>
              <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-0.5 rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold">
                🎯 BUET & Medical Focus
              </span>
            </div>
            <h1 className="text-xl md:text-3xl font-black tracking-tight leading-tight">
              Assalamu Alaikum, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#3B82F6]">{profile.name}</span>!
            </h1>
            <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
              Your preparation pacing is ahead of <span className="text-white font-bold">92%</span> of students. Continue focusing on <span className="text-[#A78BFA] font-bold">Organic Reactions</span> and <span className="text-[#A78BFA] font-bold">Newtonian Mechanics</span> today to boost your standing.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onOpenAiAssistant}
                className="px-4.5 py-2 bg-[#8855FD] hover:bg-[#7645ED] text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-[#8855FD]/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles size={14} className="animate-pulse" />
                <span>Consult MedhaBuddy AI</span>
              </button>
              <button
                onClick={() => setActiveTab("report")}
                className="px-4.5 py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-xl transition-all border border-white/10 flex items-center gap-1 cursor-pointer"
              >
                <span>View Analytics Report</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Quick Streak Widget */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2.5xl p-5 flex items-center gap-4 max-w-xs self-start md:self-auto shadow-inner">
            <div className="h-12 w-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 flex-shrink-0 animate-pulse border border-orange-500/20">
              <Flame size={26} className="fill-orange-500/10" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-mono font-bold">Daily Streak</p>
              <p className="text-lg font-black text-orange-500 leading-none mt-1 font-mono">
                {profile.streak} Days
              </p>
              <p className="text-[10px] text-emerald-400 mt-1 font-medium flex items-center gap-1">
                <Check size={10} />
                <span>Daily capsule solved!</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Premium Grid Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Card 1: Level Progress */}
        <div className="bg-white border border-[#EEF2FF] p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
          <div className="flex justify-between items-start text-gray-400">
            <span className="text-[10px] uppercase font-mono font-black tracking-wider text-gray-400">Student Standing</span>
            <Award className="text-[#8855FD]" size={18} />
          </div>
          <div className="my-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-mono text-gray-900">Level 14</span>
              <span className="text-xs text-gray-400">({profile.xp} XP)</span>
            </div>
            {/* ProgressBar */}
            <div className="mt-2.5 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#8855FD] to-[#3B82F6]" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-mono">
            {xpNeededForNextLevel} XP needed for Level 15
          </p>
        </div>

        {/* Card 2: Standing Rank */}
        <div className="bg-white border border-[#EEF2FF] p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
          <div className="flex justify-between items-start text-gray-400">
            <span className="text-[10px] uppercase font-mono font-black tracking-wider text-gray-400">Platform Rank</span>
            <Trophy className="text-yellow-500" size={18} />
          </div>
          <div className="my-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-mono text-gray-900">#{profile.rank}</span>
              <span className="text-xs text-emerald-500 font-bold font-mono">Top 2%</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-mono">
            Standings across {profile.district}
          </p>
        </div>

        {/* Card 3: Avg Score Accuracy */}
        <div className="bg-white border border-[#EEF2FF] p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
          <div className="flex justify-between items-start text-gray-400">
            <span className="text-[10px] uppercase font-mono font-black tracking-wider text-gray-400">Average Score</span>
            <TrendingUp className="text-emerald-500" size={18} />
          </div>
          <div className="my-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-mono text-emerald-600">{metrics.averageScore.value}%</span>
              <span className="text-[10px] text-emerald-500 font-bold font-mono">{metrics.averageScore.trendValue}</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-mono">
            Mock tests index average
          </p>
        </div>

        {/* Card 4: MCQ Accuracies */}
        <div className="bg-white border border-[#EEF2FF] p-5 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-all">
          <div className="flex justify-between items-start text-gray-400">
            <span className="text-[10px] uppercase font-mono font-black tracking-wider text-gray-400">MCQ Practice</span>
            <BookOpen className="text-blue-500" size={18} />
          </div>
          <div className="my-3">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-mono text-gray-900">{metrics.mcqsSolved.value}</span>
              <span className="text-[10px] text-blue-500 font-bold font-mono">{metrics.mcqsSolved.accuracy}% accuracy</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 font-mono">
            Solve velocity: 22 sec/ques
          </p>
        </div>
      </div>

      {/* 3. Main Dashboard Double Column Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Double-Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section A: Live Class Masterclass Schedule */}
          <div className="bg-white border border-[#EEF2FF] rounded-2.5xl p-5 shadow-sm">
            <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-4">
              <div>
                <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <Video className="text-[#8855FD]" size={16} />
                  <span>Upcoming Live Masterclasses</span>
                </h3>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Attend interactive board classes to secure syllabus milestones.
                </p>
              </div>
              <span className="text-[9px] font-bold font-mono bg-[#8855FD]/10 text-[#8855FD] px-2 py-0.5 rounded uppercase">
                HSC Admission
              </span>
            </div>

            <div className="space-y-3">
              {upcomingClasses.map((liveClass) => {
                const isRegistered = registeredIds.includes(liveClass.id);
                const isToday = liveClass.scheduledTime.toLowerCase().includes("today");

                return (
                  <div
                    key={liveClass.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isRegistered
                        ? "bg-[#8855FD]/3 border-[#8855FD]/20 shadow-xs"
                        : "bg-[#F8F9FC]/60 hover:bg-[#F8F9FC] border-gray-100"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="text-[9px] uppercase font-mono font-black px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: `${
                                liveClass.subject === "Physics"
                                  ? "#8855FD1a"
                                  : liveClass.subject === "Chemistry"
                                  ? "#3B82F61a"
                                  : "#10B9811a"
                              }`,
                              color: `${
                                liveClass.subject === "Physics"
                                  ? "#8855FD"
                                  : liveClass.subject === "Chemistry"
                                  ? "#3B82F6"
                                  : "#10B981"
                              }`
                            }}
                          >
                            {liveClass.subject}
                          </span>
                          {isToday && (
                            <span className="text-[9px] uppercase font-black text-rose-500 bg-rose-50 border border-rose-100 px-1.5 py-0.5 rounded flex items-center gap-1 animate-pulse">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                              <span>Today</span>
                            </span>
                          )}
                          <span className="text-[10px] text-gray-400 font-mono">🕒 {liveClass.scheduledTime} ({liveClass.duration})</span>
                        </div>
                        <h4 className="text-xs font-bold text-gray-800">{liveClass.title}</h4>
                        <p className="text-[10px] text-gray-500 font-medium">Instructor: {liveClass.teacher}</p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <button
                          onClick={() => handleRegisterToggle(liveClass.id)}
                          className={`px-3 py-1.5 text-[11px] font-bold rounded-lg cursor-pointer transition-all ${
                            isRegistered
                              ? "bg-white border border-[#8855FD] text-[#8855FD] hover:bg-[#8855FD]/5"
                              : "bg-[#8855FD] text-white hover:bg-[#7645ED]"
                          }`}
                        >
                          {isRegistered ? (
                            <span className="flex items-center gap-1">
                              <Check size={11} /> Registered
                            </span>
                          ) : (
                            "Register"
                          )}
                        </button>
                        {isRegistered && liveClass.meetingLink && (
                          <a
                            href={liveClass.meetingLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold rounded-lg cursor-pointer shadow-sm transition-all flex items-center gap-1"
                          >
                            <Video size={11} />
                            <span>Join Meet</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section B: Resume Learning (Continue Watching Pathway) */}
          <div className="bg-white border border-[#EEF2FF] rounded-2.5xl p-5 shadow-sm">
            <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-4">
              <div>
                <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                  <Play className="text-[#8855FD]" size={16} />
                  <span>Resume Learning Pathway</span>
                </h3>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  Jump right back into your active lectures. Consistent practice builds retention.
                </p>
              </div>
              <span className="text-[10px] text-gray-400 font-mono font-medium">
                {continueWatching.length} In-Progress Lectures
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {continueWatching.map((video) => (
                <div
                  key={video.id}
                  onClick={() => handlePlayVideoClick(video)}
                  className="bg-[#F8F9FC]/60 border border-gray-100 hover:border-[#8855FD]/30 rounded-2xl p-2 cursor-pointer group hover:bg-[#EEF2FF]/10 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  {/* Thumbnail Cover */}
                  <div className="w-full aspect-video rounded-xl bg-gray-200 overflow-hidden relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="h-10 w-10 bg-white/95 text-[#8855FD] rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <Play size={16} className="fill-[#8855FD]" />
                      </div>
                    </div>
                    {/* Level bar at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-300">
                      <div className="h-full bg-[#8855FD]" style={{ width: `${video.progress}%` }} />
                    </div>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/70 text-white text-[8px] font-mono rounded">
                      {video.progress}% watched
                    </span>
                  </div>

                  <div className="mt-2.5 p-1 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[9px] uppercase font-mono font-bold text-[#8855FD]">{video.subject}</p>
                      <h4 className="text-[11px] font-bold text-gray-800 leading-snug line-clamp-2 mt-0.5">
                        {video.title}
                      </h4>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-100/50 flex items-center justify-between text-[9px] text-gray-400 font-mono">
                      <span>👤 {video.teacher}</span>
                      <span className="text-[#8855FD] font-semibold">{video.estimatedRemaining} left</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Single-Column Sidebar widgets */}
        <div className="space-y-6">
          {/* Widget 1: Academic Topper's Insights (Interactive Quotes) */}
          <div className="bg-[#0B0F19] text-white rounded-2.5xl p-5 border border-gray-800 relative overflow-hidden flex flex-col justify-between min-h-[190px]">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#8855FD]/10 rounded-full blur-xl pointer-events-none" />

            <div className="space-y-1.5 relative z-10">
              <div className="flex items-center gap-1.5">
                <Sparkles size={13} className="text-[#8855FD]" />
                <h4 className="text-[10px] uppercase tracking-wider font-mono font-black text-[#A78BFA]">
                  Academic Topper Insights
                </h4>
              </div>
              <p className="text-xs font-semibold text-gray-100 italic leading-relaxed pt-1.5">
                "{topperTips[tipIndex].tip}"
              </p>
            </div>

            <div className="pt-4 border-t border-gray-850 flex items-center justify-between relative z-10">
              <div>
                <p className="text-[10px] font-bold text-white">{topperTips[tipIndex].author}</p>
                <p className="text-[9px] text-gray-400 font-mono">Target Subject: {topperTips[tipIndex].subject}</p>
              </div>
              {/* Pagination indicators */}
              <div className="flex gap-1.5">
                {topperTips.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTipIndex(idx)}
                    className={`h-1.5 w-1.5 rounded-full transition-all cursor-pointer ${
                      tipIndex === idx ? "bg-[#8855FD] w-3" : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Widget 2: Compact Dhaka College Batch Standings */}
          <div className="bg-white border border-[#EEF2FF] rounded-2.5xl p-5 shadow-sm">
            <div className="flex justify-between items-center border-b border-gray-50 pb-3 mb-3">
              <h3 className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                <Users size={14} className="text-blue-500" />
                <span>Dhaka Division Leaders</span>
              </h3>
              <button
                onClick={() => alert("Leaderboard view is located on the Report tab.")}
                className="text-[9px] text-[#8855FD] font-bold hover:underline"
              >
                View full
              </button>
            </div>

            <div className="space-y-2">
              {leaderboard.slice(0, 4).map((user) => (
                <div
                  key={user.rank}
                  className={`p-2 rounded-xl flex items-center justify-between border transition-all ${
                    user.isCurrentUser
                      ? "bg-[#8855FD]/10 border-[#8855FD]/15 shadow-sm"
                      : "bg-[#F8F9FC] border-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-4 text-center text-[10px] font-mono font-black ${
                        user.rank === 1
                          ? "text-yellow-500"
                          : user.rank === 2
                          ? "text-slate-400"
                          : "text-gray-400"
                      }`}
                    >
                      #{user.rank}
                    </span>
                    <img src={user.avatarUrl} alt={user.name} className="w-6 h-6 rounded-full object-cover" />
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-800 truncate max-w-[85px]">
                        {user.name}
                      </h4>
                      <p className="text-[8px] text-gray-400 font-mono">{user.district}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-gray-800 font-mono">{user.xp} XP</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Widget 3: Quick AI Buddy Assistant Prompt shortcuts */}
          <div className="bg-gradient-to-tr from-[#8855FD] to-[#3B82F6] rounded-2.5xl p-5 text-white shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[170px]">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />

            <div className="space-y-1.5 relative z-10">
              <h4 className="text-xs font-black">Need homework help?</h4>
              <p className="text-[10px] text-white/80 leading-relaxed">
                Send a quick question about redox reactions or pulley tension equations directly to MedhaBuddy!
              </p>
            </div>

            <div className="relative z-10 pt-4">
              <button
                onClick={onOpenAiAssistant}
                className="w-full py-2 bg-white text-[#8855FD] hover:bg-[#EEF2FF] text-xs font-black rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={13} className="fill-[#8855FD]/10" />
                <span>Text MedhaBuddy AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Interactive Video Player Modal Simulation (Wow Factor!) */}
      {activeVideo && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div
            className="bg-[#0B0F19] text-white rounded-3xl w-full max-w-2xl overflow-hidden border border-gray-800 shadow-2xl relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Player Header */}
            <div className="p-4 bg-gray-950/60 border-b border-gray-950 flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase font-mono font-black text-[#8855FD] bg-[#8855FD]/10 px-2 py-0.5 rounded">
                  {activeVideo.subject} • Lecture Lesson
                </span>
                <h3 className="text-xs font-bold text-gray-100 truncate max-w-md mt-1">{activeVideo.title}</h3>
              </div>
              <button
                onClick={handleClosePlayer}
                className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Video Simulated Sandbox Canvas */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center relative select-none">
              {/* Spinning/Animating Mock Visualisation */}
              <div className="space-y-4 text-center">
                <div className="relative inline-flex items-center justify-center">
                  <div className={`h-16 w-16 rounded-full border-2 border-[#8855FD] flex items-center justify-center animate-pulse ${isPlaying ? "scale-110" : ""}`}>
                    <Play size={24} className={`text-white transition-transform ${isPlaying ? "fill-white" : ""}`} />
                  </div>
                  {isPlaying && (
                    <div className="absolute inset-0 h-16 w-16 rounded-full border border-dashed border-[#3B82F6] animate-spin-slow"></div>
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-400">
                    {isPlaying ? "Streaming MedhaVerse Video Hub (HSC Pro CDN)..." : "Streaming Paused"}
                  </p>
                  <p className="text-[10px] text-gray-500 font-mono">Simulated resolution: 1080p 60fps • 1.25x speed</p>
                </div>
              </div>

              {/* Watermark overlay */}
              <div className="absolute top-4 left-4 bg-black/40 px-2 py-0.5 rounded text-[8px] font-mono text-gray-400 border border-white/5">
                SECURE STREAM • NAIM BHUIYAN ({profile.rank})
              </div>
            </div>

            {/* Simulated Player Controls */}
            <div className="p-4 bg-gray-950/80 border-t border-gray-950 space-y-4">
              {/* Progress Slider */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-gray-400">
                  <span>Simulated Time: {Math.floor((playbackProgress / 100) * 45)} mins</span>
                  <span>Total Duration: 45 mins</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden relative cursor-pointer group">
                  <div className="h-full bg-gradient-to-r from-[#8855FD] to-[#3B82F6]" style={{ width: `${playbackProgress}%` }} />
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="h-9 w-9 bg-white text-[#0B0F19] rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer font-bold text-xs"
                  >
                    {isPlaying ? "⏸" : "▶"}
                  </button>
                  <div className="text-[10px] text-gray-300">
                    <p className="font-bold">Instructor: {activeVideo.teacher}</p>
                    <p className="text-gray-500 font-mono text-[9px]">Syllabus status: {activeVideo.progress}% complete</p>
                  </div>
                </div>

                {/* Volume slider */}
                <div className="flex items-center gap-2 text-gray-400">
                  <Volume2 size={14} />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-16 h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#8855FD]"
                  />
                  <span className="text-[9px] font-mono">{volume}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
