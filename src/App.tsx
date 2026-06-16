import React, { useState, useMemo } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import FilterBar from "./components/FilterBar";
import { AnalyticsCharts } from "./components/AnalyticsCharts";
import { AIRecommendations } from "./components/AIRecommendations";
import { ReportSections } from "./components/ReportSections";
import DashboardView from "./components/DashboardView";
import {
  mockProfile,
  defaultFilter,
  mockOverviewMetrics,
  mockSubjectAnalytics,
  mockVideoAnalytics,
  mockLiveClassAnalytics,
  mockMCQAnalytics,
  mockExamAnalytics,
  mockTimelineDays,
  mockWeakTopics,
  mockStrongTopics,
  mockLeaderboard,
  mockAchievements
} from "./mockData";
import {
  ArrowUpRight,
  TrendingUp,
  Share2,
  Calendar,
  Layers,
  Sparkles,
  BookOpen,
  Award,
  BookMarked,
  Hourglass,
  Clock,
  Video,
  ExternalLink,
  Flame
} from "lucide-react";
import { DashboardFilter } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  // Filter conditions
  const [filter, setFilter] = useState<DashboardFilter>(defaultFilter);

  // Toggle chatbot drawer helper
  const handleOpenAiAssistant = () => {
    // Search the DOM for our floating toggle and activate chat
    const chatBubble = document.getElementById("chat-bubble-toggle-open");
    if (chatBubble) {
      chatBubble.click();
    }
  };

  const handleSearchChange = (query: string) => {
    setFilter((prev) => ({ ...prev, searchQuery: query }));
  };

  const handleResetFilters = () => {
    setFilter(defaultFilter);
  };

  // Dynamically filtered mock stats based on active user filter selections
  const filteredMetrics = useMemo(() => {
    // Adjust study statistics slightly depending on selected course or level to show premium reactivity
    let multiplier = 1.0;
    if (filter.courseId === "HSC Physics") multiplier = 0.85;
    if (filter.courseId === "HSC Chemistry") multiplier = 0.75;
    if (filter.courseId === "HSC Biology") multiplier = 0.65;
    if (filter.performanceLevel === "High") multiplier = 1.15;
    if (filter.performanceLevel === "Low") multiplier = 0.55;

    return {
      studyHours: {
        ...mockOverviewMetrics.studyHours,
        value: Math.round(mockOverviewMetrics.studyHours.value * multiplier)
      },
      videosWatched: {
        ...mockOverviewMetrics.videosWatched,
        value: Math.round(mockOverviewMetrics.videosWatched.value * multiplier)
      },
      mcqsSolved: {
        ...mockOverviewMetrics.mcqsSolved,
        value: Math.round(mockOverviewMetrics.mcqsSolved.value * multiplier)
      },
      examsCompleted: {
        ...mockOverviewMetrics.examsCompleted,
        value: Math.round(mockOverviewMetrics.examsCompleted.value * (multiplier > 1 ? 1 : multiplier))
      },
      averageScore: {
        ...mockOverviewMetrics.averageScore,
        value: Math.min(100, Math.round(mockOverviewMetrics.averageScore.value * (multiplier > 1.1 ? 1.05 : 1)))
      },
      studyStreak: mockOverviewMetrics.studyStreak
    };
  }, [filter]);

  // Handle Share Report CTA
  const handleShareReport = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("🔗 Dashboard link copied to clipboard! Share it with guardians or academic advisers.");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#111827] font-sans antialiased flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <Sidebar
        profile={mockProfile}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        {/* Sticky Top Navbar */}
        <Navbar
          profile={mockProfile}
          onOpenAiAssistant={handleOpenAiAssistant}
          onSearchChange={handleSearchChange}
        />

        {/* Content View Router */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === "dashboard" ? (
            <DashboardView
              profile={mockProfile}
              metrics={filteredMetrics}
              upcomingClasses={mockLiveClassAnalytics.upcomingClasses}
              continueWatching={mockVideoAnalytics.continueWatching}
              leaderboard={mockLeaderboard}
              onOpenAiAssistant={handleOpenAiAssistant}
              setActiveTab={setActiveTab}
            />
          ) : activeTab === "report" ? (
            <>
              {/* Page header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EEF2FF] pb-5">
                <div>
                  <h1 className="text-2xl font-black text-gray-950 tracking-tight flex items-center gap-2">
                    Learning Report Analytics <span className="text-xs bg-[#8855FD]/10 text-[#8855FD] font-mono font-black uppercase px-2 py-0.5 rounded-md">PRO SECURE</span>
                  </h1>
                  <p className="text-xs text-gray-500 mt-1">
                    Track your board performance, MCQ drill consistency ratios, and AI academic coaching insights. Last sync: <span className="font-mono text-gray-700 font-bold">12 seconds ago</span>.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert("💾 Report snapshot successfully cached. Use Export below to get a hardcopy.")}
                    className="px-3 py-1.5 bg-white border border-gray-250 text-gray-600 hover:text-[#8855FD] transition-all rounded-xl text-xs font-semibold cursor-pointer shadow-xs"
                  >
                    Download JSON Report
                  </button>
                  <button
                    onClick={handleShareReport}
                    className="px-3.5 py-1.5 bg-white border border-gray-250 text-gray-600 hover:text-[#8855FD] transition-all rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Share2 size={13} />
                    <span>Share Report</span>
                  </button>
                </div>
              </div>

              {/* Advanced Filter Sections */}
              <FilterBar
                currentFilter={filter}
                onFilterChange={setFilter}
                onReset={handleResetFilters}
              />

              {/* 1. Overview Metrics Cards Benchmarks */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                {/* 1. Study Hours */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">Study Hours</span>
                    <Clock size={16} className="text-[#8855FD]" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-gray-900">
                      {filteredMetrics.studyHours.value} hrs
                    </span>
                    <span className="text-[10px] text-emerald-500 font-bold font-mono">
                      {filteredMetrics.studyHours.trendValue}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">vs 102 hrs last month</p>
                </div>

                {/* 2. Videos Watched */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">Videos Watched</span>
                    <Video size={16} className="text-blue-500" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-gray-900">
                      {filteredMetrics.videosWatched.value}
                    </span>
                    <span className="text-[10px] text-indigo-500 font-bold font-mono">
                      {filteredMetrics.videosWatched.percentage}% rate
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">Syllabus pacing is ahead</p>
                </div>

                {/* 3. MCQ Solved */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">MCQ Solved</span>
                    <Layers size={16} className="text-orange-500" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-gray-900">
                      {filteredMetrics.mcqsSolved.value}
                    </span>
                    <span className="text-[10px] text-emerald-500 font-bold font-mono font-mono">
                      {filteredMetrics.mcqsSolved.accuracy}% acc
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">Solving speed: 22s/q</p>
                </div>

                {/* 4. Exams Completed */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">Exams Solved</span>
                    <Award size={16} className="text-emerald-500" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-gray-900">
                      {filteredMetrics.examsCompleted.value} Completed
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">Standing Rank: #{filteredMetrics.examsCompleted.overallRank}</p>
                </div>

                {/* 5. Average Score */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">Average Points</span>
                    <TrendingUp size={16} className="text-rose-500" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-gray-900">
                      {filteredMetrics.averageScore.value}%
                    </span>
                    <span className="text-[10px] text-emerald-500 font-bold font-mono">
                      {mockOverviewMetrics.averageScore.trendValue}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">Excellent performance Tier</p>
                </div>

                {/* 6. Study Streak */}
                <div className="p-4 bg-white border border-[#EEF2FF] rounded-2xl shadow-sm hover:shadow-md transition-all ease-out relative group">
                  <div className="flex justify-between items-start text-gray-400">
                    <span className="text-[10px] uppercase font-mono font-black tracking-wider">Daily Streak</span>
                    <Flame size={16} className="text-orange-500 fill-orange-500/10" />
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold font-mono text-orange-600">
                      {filteredMetrics.studyStreak.value} Days
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1">{filteredMetrics.studyStreak.trendValue}</p>
                </div>
              </div>

              {/* 2. Interactive Performance Charts Core Section */}
              <AnalyticsCharts
                subjects={mockSubjectAnalytics}
                mcqStats={mockMCQAnalytics}
                videoStats={mockVideoAnalytics}
              />

              {/* 3. Real AI Recommendations & Assistant Module */}
              <AIRecommendations
                weakTopics={mockWeakTopics}
                studentProfile={mockProfile}
              />

              {/* 4. Exam logs & Study timelines */}
              <ReportSections
                exams={mockExamAnalytics.history}
                timeline={mockTimelineDays}
                strongTopics={mockStrongTopics}
                leaderboard={mockLeaderboard}
                achievements={mockAchievements}
                continueList={mockVideoAnalytics.continueWatching}
                studentProfile={mockProfile}
              />
            </>
          ) : (
            <div className="bg-white border border-[#EEF2FF] rounded-2.5xl p-10 shadow-sm text-center space-y-6 max-w-2xl mx-auto my-12">
              <div className="h-16 w-16 bg-[#8855FD]/10 text-[#8855FD] rounded-full flex items-center justify-center mx-auto text-2xl">
                🚀
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-black text-gray-900 uppercase font-mono tracking-tight">Active Route: {activeTab}</h2>
                <p className="text-xs text-gray-500 leading-relaxed">
                  You requested to open the **{activeTab}** section. In this learning dashboard prompt, the active analytics review and AI report are located on the main **Learning Report** tab.
                </p>
              </div>
              <button
                onClick={() => setActiveTab("report")}
                className="px-5 py-2.5 bg-[#8855FD] hover:bg-[#7645ED] text-white text-xs font-black rounded-xl shadow-lg shadow-[#8855FD]/20 cursor-pointer"
              >
                Return to active Learning Report tab
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
