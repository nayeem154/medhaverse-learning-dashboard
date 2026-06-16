import React, { useState } from "react";
import {
  Award,
  Clock,
  ExternalLink,
  Flame,
  Download,
  Share2,
  Play,
  CheckCircle,
  TrendingUp,
  AlertCircle,
  HelpCircle,
  Check,
  MapPin,
  Trophy,
  ArrowUpRight
} from "lucide-react";
import {
  ExamRecord,
  TimelineDay,
  StrongTopic,
  LeaderboardUser,
  AchievementBadge,
  VideoItem,
  StudentProfile
} from "../types";

interface ReportSectionsProps {
  exams: ExamRecord[];
  timeline: TimelineDay[];
  strongTopics: StrongTopic[];
  leaderboard: LeaderboardUser[];
  achievements: AchievementBadge[];
  continueList: VideoItem[];
  studentProfile: StudentProfile;
}

export function ReportSections({
  exams,
  timeline,
  strongTopics,
  leaderboard,
  achievements,
  continueList,
  studentProfile
}: ReportSectionsProps) {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [activeTimelineDay, setActiveTimelineDay] = useState<string>("Mon");

  const handleShareTopic = (topicId: string) => {
    setCopiedIndex(topicId);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleDownloadReport = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert("📥 MedhaVerse AI Learning Report PDF successfully generated! Check your downloads tab.");
    }, 2500);
  };

  // GitHub Heatmap helper grid representation (6 rows, 18 columns represent weeks)
  const heatmapIntensity = [
    [2, 0, 1, 3, 4, 1, 0, 2, 3, 1, 2, 4, 0, 3, 2, 1, 4, 3],
    [3, 1, 0, 2, 1, 3, 4, 0, 1, 2, 4, 1, 2, 0, 1, 3, 2, 2],
    [1, 2, 4, 0, 3, 1, 2, 3, 0, 1, 3, 2, 4, 1, 0, 2, 1, 4],
    [2, 3, 1, 4, 2, 0, 1, 2, 4, 3, 1, 0, 3, 2, 1, 4, 3, 2],
    [0, 1, 2, 3, 1, 4, 2, 1, 3, 0, 4, 2, 1, 3, 2, 0, 1, 3],
    [4, 2, 3, 1, 0, 2, 1, 4, 2, 3, 1, 4, 0, 1, 3, 2, 4, 2]
  ];

  const getHeatmapColor = (intensity: number) => {
    switch (intensity) {
      case 0: return "bg-gray-100 hover:bg-gray-200";
      case 1: return "bg-[#C4B5FD] hover:bg-[#8855FD]/40";
      case 2: return "bg-[#A78BFA] hover:bg-[#8855FD]/60";
      case 3: return "bg-[#8855FD] hover:bg-[#8855FD]/80";
      case 4: return "bg-[#6D28D9] hover:bg-[#6D28D9]/95";
      default: return "bg-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Horizontal Study Timeline & Weekly Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Horizontal Timeline */}
        <div className="lg:col-span-2 bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-gray-800 flex items-center justify-between">
              <span>📅 Weekly Study Timeline</span>
              <span className="text-[10px] font-mono font-medium text-gray-400">Hover for detailed chapter lists</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Reflects scheduled pacing versus factual study logs completed day-by-day.
            </p>
          </div>

          <div className="flex justify-between items-end gap-2 mt-4 flex-1">
            {timeline.map((day) => {
              const isActive = activeTimelineDay === day.dayName;
              return (
                <div
                  key={day.dayName}
                  onMouseEnter={() => setActiveTimelineDay(day.dayName)}
                  className="flex-1 flex flex-col items-center gap-2 group cursor-pointer"
                >
                  {/* Visual hours pillar */}
                  <div className="w-full relative flex items-end justify-center min-h-[90px]">
                    <div
                      className={`w-4/5 rounded-t-lg transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-t from-[#8855FD] to-[#A070FF] h-[100%] shadow-lg shadow-[#8855FD]/25"
                          : "bg-[#EEF2FF] group-hover:bg-[#C4B5FD]/70"
                      }`}
                      style={{ height: `${(day.hours / 9.0) * 100}%` }}
                    />
                    {/* Tooltip on active */}
                    {isActive && (
                      <div className="absolute bottom-full mb-1 bg-[#111827] text-white rounded px-2 py-1 text-[9px] font-mono z-10 text-center shadow-lg whitespace-nowrap min-w-[70px]">
                        {day.hours} hours
                      </div>
                    )}
                  </div>

                  {/* Day label */}
                  <span
                    className={`text-xs font-mono font-black ${
                      isActive ? "text-[#8855FD]" : "text-gray-400 group-hover:text-gray-900"
                    }`}
                  >
                    {day.dayName}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Expanded timeline list depending on focused day */}
          <div className="mt-4 p-3 bg-[#F8F9FC] border border-gray-100 rounded-xl">
            {timeline
              .filter((day) => day.dayName === activeTimelineDay)
              .map((day) => (
                <div key={day.dayName} className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-xs">
                  <div className="space-y-1">
                    <p className="font-bold text-gray-800">
                      ⚡ Focus Chapters on {day.dayName === "Thu" ? "Thursday" : day.dayName}:
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {day.topics.map((t, i) => (
                        <span key={i} className="bg-white/80 border border-gray-100 text-gray-600 px-2 py-0.5 rounded text-[11px] font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {day.type.map((type, i) => (
                      <span key={i} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#8855FD]/15 text-[#8855FD] font-semibold">
                        ✓ {type}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* GitHub style heatmap */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse"></span>
              <span>Study Consistency Heatmap</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Visualizes daily effort intensity over past months. Keep the streak active!
            </p>
          </div>

          {/* Grid maps */}
          <div className="flex-1 flex flex-col justify-center my-4">
            <div className="grid grid-rows-6 gap-1.5" id="github-heatmap-grid">
              {heatmapIntensity.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5 justify-between">
                  {row.map((intensity, cIdx) => (
                    <div
                      key={cIdx}
                      className={`flex-1 aspect-square rounded-[3px] transition-colors duration-150 cursor-pointer ${getHeatmapColor(
                        intensity
                      )}`}
                      title={`${intensity * 2} hours studied this day`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span>Less Contribution</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-gray-100" />
              <span className="w-2.5 h-2.5 rounded bg-[#C4B5FD]" />
              <span className="w-2.5 h-2.5 rounded bg-[#A78BFA]" />
              <span className="w-2.5 h-2.5 rounded bg-[#8855FD]" />
              <span className="w-2.5 h-2.5 rounded bg-[#6D28D9]" />
            </div>
            <span>High Contribution</span>
          </div>
        </div>
      </div>

      {/* 2. Premium Exam Analytics History Table */}
      <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all overflow-hidden" id="exam-history-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-50 pb-4 mb-4">
          <div>
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <span>🏆 Rehearsal Exam logs & Admission Rankings</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-1">
              Historic scores, boards mock evaluation accuracy percentages, and peer metrics comparisons.
            </p>
          </div>

          {/* Comparison summary */}
          <div className="text-right text-[11px] font-mono text-gray-500 flex items-center gap-3">
            <div className="p-2 bg-indigo-50/40 rounded-xl border border-indigo-100/40">
              <span className="text-gray-400">Avg Percentile:</span> <span className="font-bold text-[#8855FD]">98.5%</span>
            </div>
            <div className="p-2 bg-[#E1F7EC]/60 rounded-xl border border-green-100/40">
              <span className="text-gray-400">Max Score:</span> <span className="font-bold text-green-600">98% / 100</span>
            </div>
          </div>
        </div>

        {/* Scrollable container for Exam Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#EEF2FF] text-gray-500 font-semibold bg-[#F8F9FC]/50">
                <th className="py-3 px-4 rounded-l-xl">Exam Details & Title</th>
                <th className="py-3 px-3">Category</th>
                <th className="py-3 px-3">Subject</th>
                <th className="py-3 px-3 text-center">Marks Score</th>
                <th className="py-3 px-3 text-center">Accuracy %</th>
                <th className="py-3 px-3 text-center">Percentile Rank</th>
                <th className="py-3 px-4 rounded-r-xl text-center">Review Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2FF]/60 font-medium text-gray-700">
              {exams.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-gray-900">
                    <div>
                      <span>{record.name}</span>
                      <span className="text-[10px] text-gray-400 block font-normal font-mono mt-0.5">
                        Date: {record.date} • Duration: {record.duration}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-semibold">
                      {record.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-gray-600 font-semibold">{record.subject}</td>
                  <td className="py-3.5 px-3 text-center font-bold">
                    <span className={`${record.score >= 90 ? "text-emerald-600" : "text-[#8855FD]"}`}>
                      {record.score}
                    </span>
                    <span className="text-gray-400 text-[11px] font-normal"> / {record.totalMarks}</span>
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <span className="font-mono text-gray-800 font-bold">{record.accuracy}%</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-[#8855FD]">
                        {record.percentile}% <span className="text-[10px] text-gray-400">tile</span>
                      </span>
                      <span className="text-[10px] text-gray-400 font-semibold font-normal leading-none mt-0.5">
                        Rank #{record.rank} of {record.totalParticipants}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <button className="px-3 py-1.5 bg-[#EEF2FF] hover:bg-[#8855FD]/15 hover:text-[#8855FD] text-gray-700 font-bold max-w-[100px] text-[11px] rounded-lg cursor-pointer transition-colors">
                      Replay doubts
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Strong Topic Cards & Weak Topic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strong Topic Cards (Top Performers) */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-gray-50 pb-3 mb-3">
            <h3 className="text-sm font-bold text-[#10B981] flex items-center gap-1.5">
              <span>🌟 Strong Fields & Academic Masteries</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Chapters where your analytical test standings exceed 90%+ accuracy benchmarks.
            </p>
          </div>

          <div className="space-y-3 flex-1">
            {strongTopics.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-emerald-50/40 border border-emerald-100 rounded-xl relative overflow-hidden group hover:shadow-sm transition-all"
              >
                {/* Visual side indicator */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#10B981]" />

                <div className="flex items-start justify-between gap-2 pl-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-mono font-black text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                        {item.subject}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-medium font-mono">{item.badgeDesc}</span>
                    </div>
                    <h4 className="text-xs font-bold text-gray-800 mt-1.5">{item.topicName}</h4>
                    <p className="text-[10px] text-gray-400 font-semibold font-mono mt-0.5">{item.improvementTrend}</p>
                  </div>

                  {/* Share Mastery button */}
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="font-mono font-black text-emerald-700 text-xs">{item.masteryScore}% score</span>
                    <button
                      onClick={() => handleShareTopic(item.id)}
                      className="p-1 text-gray-400 hover:text-[#8855FD] hover:bg-white border border-transparent hover:border-gray-100 rounded-lg transition-all cursor-pointer"
                      title="Share Achievements"
                    >
                      {copiedIndex === item.id ? (
                        <span className="text-[9px] text-amber-500 font-bold">Copied URL!</span>
                      ) : (
                        <Share2 size={12} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continue watching/Learning horizontal card list */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-gray-50 pb-3 mb-3">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span>📚 Continue your Study Pathway</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Pick up where you left off. Rehearsing helps double recall accuracy.
            </p>
          </div>

          <div className="space-y-2.5 flex-1 select-none">
            {continueList.map((item) => (
              <div
                key={item.id}
                className="p-2 bg-[#F8F9FC] hover:bg-[#EEF2FF]/30 border border-gray-100/60 rounded-xl flex items-center gap-3 transition-colors"
              >
                {/* Thumbnail placeholder */}
                <div className="w-16 h-12 bg-gray-200 rounded-lg flex-shrink-0 relative overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <Play size={14} className="text-white fill-white" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[9px] uppercase font-mono font-semibold text-indigo-500">
                    {item.subject} • {item.teacher}
                  </span>
                  <h4 className="text-xs font-bold text-gray-800 truncate leading-snug">
                    {item.title}
                  </h4>

                  {/* Progress lines */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#8855FD]" style={{ width: `${item.progress}%` }} />
                    </div>
                    <span className="text-[9px] font-mono font-bold text-gray-500">
                      {item.progress}% • {item.estimatedRemaining} left
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Leaderboard Bracket & Achievements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements Badge Grid */}
        <div className="lg:col-span-2 bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div className="border-b border-gray-50 pb-3 mb-3">
            <h3 className="text-sm font-bold text-gray-800">🎖️ Student Achievement Badges</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Milestones corresponding to syllabus deadlines, streaks, and correct answer ratios.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-2" id="achievements-gallery-grid">
            {achievements.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl border flex flex-col justify-between transition-all ${
                  item.unlocked
                    ? "bg-[#8855FD]/5 border-[#8855FD]/10 text-[#8855FD]/90"
                    : "bg-gray-50/50 border-gray-100 text-gray-400"
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <div
                    className={`p-1.5 rounded-lg flex items-center justify-center ${
                      item.unlocked ? "bg-[#8855FD]/10 text-[#8855FD]" : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    <Award size={16} />
                  </div>
                  {item.unlocked ? (
                    <span className="text-[8px] bg-emerald-100 text-emerald-800 font-black px-1 py-0.5 rounded font-mono uppercase">
                      Unlocked
                    </span>
                  ) : (
                    <span className="text-[8px] bg-gray-100 text-gray-500 px-1 py-0.5 rounded font-mono uppercase">
                      Locked
                    </span>
                  )}
                </div>

                <div className="mt-3.5">
                  <h4 className="text-xs font-bold text-gray-800 truncate">{item.title}</h4>
                  <p className="text-[9px] text-gray-500 truncate leading-snug mt-0.5">
                    {item.requirement}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="mt-2.5">
                  <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.unlocked ? "bg-[#8855FD]" : "bg-gray-300"}`}
                      style={{ width: `${Math.min(100, (item.progressValue / item.maxProgressValue) * 100)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[8px] font-mono text-gray-400">
                    <span>
                      {item.progressValue}/{item.maxProgressValue}
                    </span>
                    {item.unlockedAt && <span>{item.unlockedAt}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Friends & Batch Leaderboard Widget */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-gray-50 pb-3 mb-3">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span>🏆 Batch Division Standings</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              XP standing relative to competitors in Dhaka & Chittagong district batches.
            </p>
          </div>

          <div className="space-y-2.5 flex-1 py-2">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`p-2.5 rounded-xl flex items-center justify-between border transition-all ${
                  user.isCurrentUser
                    ? "bg-[#8855FD]/10 border-[#8855FD]/15 shadow-sm"
                    : "bg-[#F8F9FC] border-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 text-center text-xs font-mono font-black ${
                      user.rank === 1
                        ? "text-yellow-500"
                        : user.rank === 2
                        ? "text-slate-400"
                        : "text-gray-400"
                    }`}
                  >
                    #{user.rank}
                  </span>
                  <img src={user.avatarUrl} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-800 flex items-center gap-1">
                      <span>{user.name}</span>
                      {user.isCurrentUser && (
                        <span className="text-[8px] px-1 bg-[#8855FD] text-white rounded font-mono leading-none">
                          YOU
                        </span>
                      )}
                    </h4>
                    <p className="text-[9px] text-gray-400 font-mono">
                      {user.district} • District Batch
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-gray-800 font-mono">{user.xp} XP</span>
                  <p className="text-[9px] text-[#10B981] font-mono leading-none mt-0.5">
                    {user.streak}d streak
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Download Report card large CTA banner */}
      <div className="bg-gradient-to-r from-[#8855FD] to-[#3B82F6] rounded-2.5xl p-6 shadow-xl text-white relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6" id="cta-download-box">
        {/* Background flares */}
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#A070FF]/25 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-1.5 relative z-10">
          <h3 className="text-lg font-black tracking-tight">Need a hardcopy for parents or admissions file?</h3>
          <p className="text-xs text-white/80 max-w-xl leading-relaxed">
            Generate and export the complete **MedhaVerse Academic Learning Evaluation Portfolio**.
            Contains deep-drill metrics on MCQ accuracies, trial mock percentiles, and weekly consistency reports.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button
            onClick={handleDownloadReport}
            disabled={downloading}
            className="px-5 py-2.5 bg-white text-[#8855FD] font-black text-xs rounded-xl shadow-lg flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
          >
            <Download size={14} className={downloading ? "animate-bounce" : ""} />
            <span>{downloading ? "Exporting Portfolio..." : "Download Complete Report PDF"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
