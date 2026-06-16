import React from "react";
import {
  LayoutDashboard,
  BarChart3,
  BookOpen,
  Award,
  Video,
  BookMarked,
  Trophy,
  Flame,
  Settings,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import { StudentProfile } from "../types";

interface SidebarProps {
  profile: StudentProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({
  profile,
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen
}: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "report", label: "Learning Report", icon: BarChart3, badge: "Active" },
    { id: "courses", label: "My Courses", icon: BookOpen },
    { id: "exams", label: "My Exams", icon: Trophy },
    { id: "live", label: "Live Classes", icon: Video, pulse: true },
    { id: "ebooks", label: "E-Books", icon: BookMarked },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false); // Close mobile drawer
  };

  // XP Progress calculation (let's say level 14, needing 15000 XP)
  const currentLevelXp = profile.xp % 1000; // e.g. 250 XP into the level
  const percentXp = Math.min(100, (currentLevelXp / 1000) * 100);

  return (
    <>
      {/* Mobile Sidebar Hamburger Trigger */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-[#111827]/90 text-white rounded-lg border border-gray-800 shadow-lg cursor-pointer"
          id="sidebar-toggle-btn"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0B0F19] text-gray-400 border-r border-[#1F2937]/50 flex flex-col justify-between transition-transform duration-300 transform md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        id="medhaverse-sidebar"
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-[#1F2937]/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#8855FD] to-[#A070FF] flex items-center justify-center shadow-lg shadow-[#8855FD]/20">
              <Sparkles className="text-white font-bold" size={20} />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg tracking-tight flex items-center">
                Medha<span className="text-[#8855FD]">Verse</span>
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                AI platform • BD
              </p>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all group relative cursor-pointer ${
                  isActive
                    ? "bg-[#8855FD]/10 text-[#8855FD] border-l-4 border-[#8855FD] pl-3 font-semibold"
                    : "text-gray-400 hover:bg-[#111827] hover:text-white"
                }`}
                id={`sidebar-nav-${item.id}`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent
                    size={18}
                    className={`transition-colors ${
                      isActive ? "text-[#8855FD]" : "text-gray-500 group-hover:text-white"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded px-1.5 bg-[#8855FD]/20 text-[#8855FD] font-mono leading-none">
                    {item.badge}
                  </span>
                )}

                {item.pulse && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Student Card Info */}
        <div className="p-4 border-t border-[#1F2937]/50 bg-[#0F1424] m-3 rounded-xl shadow-inner relative overflow-hidden">
          {/* Subtle background flare */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#8855FD]/10 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-center gap-3">
            {/* Circular XP Progress ring surrounding general avatar */}
            <div className="relative flex-shrink-0">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="stroke-gray-800"
                  strokeWidth="2.5"
                  fill="transparent"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  className="stroke-[#8855FD]"
                  strokeWidth="2.5"
                  strokeDasharray={125.6}
                  strokeDashoffset={125.6 - (125.6 * percentXp) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="absolute top-1 left-1 w-10 h-10 rounded-full object-cover border border-[#111827]"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-white text-xs font-semibold truncate leading-snug">
                {profile.name}
              </h4>
              <p className="text-[10px] text-gray-400 font-mono truncate">
                Rank: <span className="text-[#8855FD] font-bold">#{profile.rank}</span>
              </p>
              <p className="text-[10px] text-[#10B981] font-medium flex items-center gap-1 mt-0.5">
                <Flame size={10} className="fill-[#10B981]/20" />
                <span>{profile.streak} Days streak!</span>
              </p>
            </div>
          </div>

          <div className="mt-3 bg-[#111827]/80 rounded-lg p-2 flex items-center justify-between border border-gray-800 text-[10px] font-mono font-medium">
            <span className="text-gray-400">XP: {profile.xp}</span>
            <span className="text-gray-500">Lvl 14</span>
          </div>
        </div>
      </aside>
    </>
  );
}
