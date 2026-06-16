import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart
} from "recharts";
import { TrendingUp, Clock, Flame, AlertCircle, Sparkles, BookOpen } from "lucide-react";
import { SubjectAnalytics, MCQAnalytics, VideoAnalytics } from "../types";

interface AnalyticsChartsProps {
  subjects: SubjectAnalytics[];
  mcqStats: MCQAnalytics;
  videoStats: VideoAnalytics;
}

export function AnalyticsCharts({ subjects, mcqStats, videoStats }: AnalyticsChartsProps) {
  const [lineRange, setLineRange] = useState<"7D" | "30D" | "90D">("7D");

  // Study hours progression mock based on selection
  const studyHoursProgression = useMemo(() => {
    if (lineRange === "7D") {
      return [
        { name: "Mon", hours: 4.5, mcqs: 120 },
        { name: "Tue", hours: 6.2, mcqs: 210 },
        { name: "Wed", hours: 3.8, mcqs: 80 },
        { name: "Thu", hours: 5.5, mcqs: 160 },
        { name: "Fri", hours: 7.0, mcqs: 240 },
        { name: "Sat", hours: 8.2, mcqs: 310 },
        { name: "Sun", hours: 5.1, mcqs: 140 }
      ];
    } else if (lineRange === "30D") {
      return Array.from({ length: 30 }, (_, i) => ({
        name: `Day ${i + 1}`,
        hours: Math.round((Math.sin(i / 2) * 2 + 5 + Math.random() * 2) * 10) / 10,
        mcqs: Math.round((Math.sin(i / 2) * 50 + 150 + Math.random() * 50))
      }));
    } else {
      return Array.from({ length: 12 }, (_, i) => ({
        name: `Wk ${i + 1}`,
        hours: Math.round((35 + Math.sin(i) * 8 + Math.random() * 10) * 10) / 10,
        mcqs: Math.round(700 + Math.sin(i) * 200 + Math.random() * 100)
      }));
    }
  }, [lineRange]);

  // Pie Chart Colors
  const COLORS = ["#10B981", "#3B82F6", "#F59E0B"];

  // Custom Pie Chart tooltip
  const renderCustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#111827] text-white p-2.5 rounded-xl text-[10px] font-mono border border-gray-800 shadow-xl">
          <p className="font-bold">{payload[0].name} Difficulty</p>
          <p className="text-gray-300">Count: {payload[0].value}</p>
          <p className="text-[#8855FD] font-bold">
            Ratio: {Math.round((payload[0].value / mcqStats.solvedCount) * 100)}%
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom Line/Area Tooltip
  const renderCustomAreaTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#111827] text-white p-3 rounded-xl text-xs border border-gray-800 shadow-xl">
          <p className="font-bold border-b border-gray-800 pb-1 mb-1">{label} Summary</p>
          <p className="text-[#8855FD] flex items-center gap-1.5 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8855FD]" />
            Study: {payload[0].value} Hours
          </p>
          {payload[1] && (
            <p className="text-[#3B82F6] flex items-center gap-1.5 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
              MCQs: {payload[1].value} Solved
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  // Radar/Habits Analytics data
  const habitData = [
    { subject: "Morning Study", A: 85, B: 70, fullMark: 100 },
    { subject: "Evening Study", A: 96, B: 85, fullMark: 100 },
    { subject: "Weekend consistency", A: 90, B: 65, fullMark: 100 },
    { subject: "Focus efficiency", A: 91, B: 80, fullMark: 100 },
    { subject: "Accuracy Keep", A: 88, B: 75, fullMark: 100 },
    { subject: "Concept grasping", A: 94, B: 90, fullMark: 100 }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      {/* 1. Large Performance Line Chart */}
      <div className="lg:col-span-2 bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between min-h-[380px]">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#8855FD]/3 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-4">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#8855FD] animate-pulse"></span>
              <h3 className="text-sm font-bold text-gray-800">Study Hours & MCQ Expansion</h3>
            </div>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Tracks your consistent study efforts paired with MCQ question practices.
            </p>
          </div>

          <div className="flex bg-[#F8F9FC] p-0.5 rounded-xl border border-gray-100 text-[10px] font-bold text-gray-500">
            {(["7D", "30D", "90D"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setLineRange(r)}
                className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${lineRange === r
                  ? "bg-white text-[#8855FD] shadow-xs font-bold"
                  : "hover:text-gray-950"
                  }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Chart Engine */}
        <div className="flex-1 min-h-[220px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={studyHoursProgression} margin={{ top: 10, right: 10, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8855FD" stopOpacity={0.24} />
                  <stop offset="95%" stopColor="#8855FD" stopOpacity={0.01} />
                </linearGradient>
                <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6B7280", fontSize: 9, fontFamily: "monospace" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6B7280", fontSize: 9, fontFamily: "monospace" }}
              />
              <Tooltip content={renderCustomAreaTooltip} />
              <Area
                type="monotone"
                dataKey="hours"
                stroke="#8855FD"
                strokeWidth={2.4}
                fillOpacity={1}
                fill="url(#purpleGradient)"
                name="Hours"
              />
              <Area
                type="monotone"
                dataKey="mcqs"
                stroke="#3B82F6"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={0.5}
                fill="url(#blueGradient)"
                name="MCQs"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2.5 pt-3 border-t border-gray-50 flex items-center justify-between text-[11px] font-mono text-gray-500">
          <div className="flex items-center gap-1">
            <TrendingUp size={12} className="text-[#10B981]" />
            <span>Avg Effort: <span className="text-gray-800 font-bold">5.8 hrs/day</span></span>
          </div>
          <div>
            <span>Syllabus Target: <span className="text-[#8855FD] font-semibold">HSC 2026 Batch</span></span>
          </div>
        </div>
      </div>

      {/* 2. MCQ Difficulty Pie & Legend */}
      <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between min-h-[380px]">
        <div className="border-b border-gray-50 pb-3 mb-3">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
            <span>🎯 Practice Difficulty Ratio</span>
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Tracks distribution accuracy based on question severity levels.
          </p>
        </div>


        {/* Pie Chart display */}
        <div className="flex-1 flex items-center justify-center relative min-h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={renderCustomPieTooltip} />
              <Pie
                data={mcqStats.difficultyDistribution}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="count"
                nameKey="level"
              >
                {mcqStats.difficultyDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Central absolute value counter */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-black text-gray-800 font-mono tracking-tight">88%</span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase font-mono">Accuracy</span>
          </div>
        </div>

        {/* Pie Legend detailing accuracy levels */}
        <div className="mt-4 space-y-2 border-t border-gray-50 pt-4">
          <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
            <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-100">
              <p className="font-bold text-emerald-700">Easy (85%)</p>
              <p className="text-gray-500 mt-0.5">2,420 solved</p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg border border-blue-100">
              <p className="font-bold text-blue-700">Medium (73%)</p>
              <p className="text-gray-500 mt-0.5">2,100 solved</p>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg border border-amber-100">
              <p className="font-bold text-amber-700">Hard (61%)</p>
              <p className="text-gray-500 mt-0.5">900 solved</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Subject-specific Radical cards row (renders directly underneath or as separate panel block) */}
      <div className="lg:col-span-3">
        <h3 className="text-xs font-bold text-[#8855FD] uppercase tracking-wider font-mono mb-4">
          Subject Performance Overview & Radial Progress
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {subjects.map((sub) => {
            // Circular progress calculations
            const radius = 28;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (circumference * sub.score) / 100;

            return (
              <div
                key={sub.id}
                className="bg-white border border-[#EEF2FF] rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all group relative overflow-hidden"
              >
                {/* Glowing subtle borders on hover */}
                <div
                  className="absolute inset-x-0 bottom-0 h-1 transition-all group-hover:h-1.5"
                  style={{ backgroundColor: sub.progressColor }}
                />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">{sub.name}</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1.5">
                      <Clock size={11} />
                      <span>{sub.studyHours}h study time</span>
                    </p>
                  </div>

                  {/* SVG Circle progress */}
                  <div className="relative h-14 w-14 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        className="stroke-gray-100"
                        strokeWidth="3.5"
                        fill="transparent"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        stroke={sub.progressColor}
                        strokeWidth="3.5"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[11px] font-black text-gray-700 font-mono">{sub.score}%</span>
                    </div>
                  </div>
                </div>

                {/* Chapters and weakness logs */}
                <div className="mt-3.5 pt-3.5 border-t border-gray-50 flex items-center justify-between text-[11px]">
                  <span className="text-gray-400 font-medium">Chapters reviewed: {sub.chapters.length}</span>
                  {sub.weakChaptersCount > 0 ? (
                    <span className="text-rose-500 bg-rose-50 px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1">
                      <AlertCircle size={10} />
                      <span>{sub.weakChaptersCount} weak</span>
                    </span>
                  ) : (
                    <span className="text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded font-mono font-bold">Flawless</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Daily Habits radar representation */}
      <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Habit Card */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm md:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span>📊 Learning Habits Analysis</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-1">
              Visualizes psychological efficiency milestones versus benchmark students.
            </p>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-[200px]">
            <ResponsiveContainer width="100%" height={210}>
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={habitData}>
                <PolarGrid stroke="#EEF2FF" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#6B7280", fontSize: 9 }} />
                <Radar name="My stats" dataKey="A" stroke="#8855FD" fill="#8855FD" fillOpacity={0.16} />
                <Radar name="Toppers average" dataKey="B" stroke="#94A3B8" fill="#94A3B8" fillOpacity={0.06} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] font-mono text-gray-500 bg-[#F8F9FC] p-2 rounded-xl text-center border border-gray-100 font-semibold">
            ✨ Focus pattern: <span className="text-[#8855FD]">High productive Evening Study</span>
          </div>
        </div>

        {/* Video watching analytic chart & activity heatmap */}
        <div className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm md:col-span-2 flex flex-col justify-between min-h-[300px]">
          <div>
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
              <span>📺 Video Intake Timeline & Active Heatmap</span>
            </h3>
            <p className="text-[11px] text-gray-500 mt-1">
              Reflects watch times in minutes and completion streaks across board preparation phases.
            </p>
          </div>

          <div className="flex-1 min-h-[180px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={videoStats.recentActivity} margin={{ left: -22, right: 10, top: 10, bottom: 0 }}>
                <XAxis dataKey="date" tickLine={false} tick={{ fill: "#6B7280", fontSize: 10, fontFamily: "monospace" }} />
                <YAxis label={{ value: "Mins watched", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 10, fill: "#9CA3AF" } }} tickLine={false} tick={{ fill: "#6B7280", fontSize: 10, fontFamily: "monospace" }} />
                <Tooltip cursor={{ fill: "#F3F4F6", radius: 8 }} />
                <Bar dataKey="minutes" fill="#8855FD" radius={[8, 8, 0, 0]}>
                  {videoStats.recentActivity.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.minutes > 90 ? "#8855FD" : "#C4B5FD"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-3 border-t border-gray-50 text-center text-[11px]">
            <div className="p-2 bg-indigo-50/40 rounded-xl">
              <p className="text-gray-400 font-mono text-[9px] uppercase">Avg Watch Time</p>
              <p className="font-bold text-gray-800 font-mono mt-0.5">{videoStats.averageWatchDuration}</p>
            </div>
            <div className="p-2 bg-emerald-50/40 rounded-xl">
              <p className="text-gray-400 font-mono text-[9px] uppercase">Completion Rate</p>
              <p className="font-bold text-emerald-600 font-mono mt-0.5">{videoStats.completionRate}%</p>
            </div>
            <div className="p-2 bg-orange-50/40 rounded-xl">
              <p className="text-gray-400 font-mono text-[9px] uppercase">Playback Speed</p>
              <p className="font-bold text-gray-800 font-mono mt-0.5">{videoStats.averagePlaybackSpeed}</p>
            </div>
            <div className="p-2 bg-purple-50/40 rounded-xl">
              <p className="text-gray-400 font-mono text-[9px] uppercase">Skipped Time</p>
              <p className="font-bold text-gray-800 font-mono mt-0.5">{videoStats.skippedDuration}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
