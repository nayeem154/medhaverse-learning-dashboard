import React, { useState } from "react";
import {
  Search,
  Bell,
  Calendar,
  Sparkles,
  Command,
  Moon,
  ChevronDown,
  UserCheck,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { StudentProfile } from "../types";

interface NavbarProps {
  profile: StudentProfile;
  onOpenAiAssistant: () => void;
  onSearchChange: (val: string) => void;
}

export default function Navbar({ profile, onOpenAiAssistant, onSearchChange }: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const notifications = [
    {
      id: "n1",
      title: "🔥 Streak Restored!",
      desc: "Awesome! You logged in for 67 days in a row.",
      time: "2h ago",
      read: false
    },
    {
      id: "n2",
      title: "📚 Live Class starts soon",
      desc: "Apar Sen's Circular Momentum masterclass begins at 7:30 PM.",
      time: "4h ago",
      read: false
    },
    {
      id: "n3",
      title: "🏆 Achievement Unlocked",
      desc: "Unlocked 'Practice Titan' badge for solving 5,000+ MCQs.",
      time: "Yesterday",
      read: true
    }
  ];

  const handleSearchChangeLocal = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    onSearchChange(val);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#EEF2FF] shadow-sm px-6 py-4 flex items-center justify-between transition-all">
      {/* Search Input Area */}
      <div className="flex-1 max-w-lg hidden md:block">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-[#8855FD]" size={16} />
          <input
            type="text"
            placeholder="Search chapters, MCQ rules, or teachers (e.g. Grignard reaction, Apar Sen...)"
            value={searchVal}
            onChange={handleSearchChangeLocal}
            className="w-full bg-[#F8F9FC] text-[#111827] pl-10 pr-12 py-2 rounded-xl text-xs border border-gray-100 focus:outline-none focus:border-[#8855FD]/40 focus:ring-2 focus:ring-[#8855FD]/5 transition-all shadow-inner"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-[10px] font-mono text-gray-400 bg-white px-1.5 py-0.5 rounded border border-gray-100">
            <span className="text-[9px]">⌘</span>K
          </div>
        </div>
      </div>

      <div className="md:hidden flex-1 sm:max-w-[150px] font-bold text-[#111827] text-sm pl-12">
        Medha<span className="text-[#8855FD]">Verse</span>
      </div>

      {/* Navigation Tools & Actions */}
      <div className="flex items-center gap-4">
        {/* Quick calendar stats */}
        <div className="relative">
          <button
            onClick={() => {
              setShowCalendar(!showCalendar);
              setShowNotifications(false);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#EEF2FF]/60 hover:bg-[#EEF2FF] hover:text-[#8855FD] text-[#223366] text-xs font-semibold rounded-xl border border-[#EEF2FF] shadow-sm relative cursor-pointer"
          >
            <Calendar size={14} className="text-[#8855FD]" />
            <span>June 13</span>
            <ChevronDown size={10} className="opacity-60" />
          </button>

          {showCalendar && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl p-4 z-50 text-xs">
              <h4 className="font-bold text-gray-800 border-b border-gray-100 pb-2 mb-3 flex items-center justify-between">
                <span>🗓 Bangladesh Academics Cycle</span>
                <span className="text-[10px] px-2 py-0.5 bg-[#8855FD]/15 text-[#8855FD] rounded font-mono">HSC 2026</span>
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Board Mock Phase:</span>
                  <span className="font-bold text-gray-800">Ongoing (Physics focus)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Admission Core:</span>
                  <span className="font-bold text-[#8855FD]">Registering</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Next Grand Mock:</span>
                  <span className="text-[#10B981] font-bold">16th June (Conics Special)</span>
                </div>
              </div>
              <div className="mt-4 p-2.5 bg-[#F8F9FC] rounded-lg border border-gray-100 flex items-center justify-between text-[11px] font-mono font-semibold">
                <span>Target: BUET / Dhaka Medical</span>
                <span className="text-gray-500">Tier: 1</span>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowCalendar(false);
            }}
            className="p-2 bg-[#F8F9FC] hover:bg-[#EEF2FF] text-gray-600 hover:text-[#8855FD] rounded-xl border border-gray-100 relative transition-all cursor-pointer"
            id="nav-bell-notification"
          >
            <Bell size={16} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl p-3 z-50">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-2 px-1">
                <span className="text-xs font-bold text-gray-800">Student Notification Deck</span>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[10px] text-[#8855FD] font-semibold hover:underline"
                >
                  Mark all as read
                </button>
              </div>
              <div className="space-y-1">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`p-2.5 rounded-xl text-[11px] flex items-start gap-2 transition-all hover:bg-[#F8F9FC] ${
                      !item.read ? "bg-[#8855FD]/5" : ""
                    }`}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#8855FD] mt-1.5 flex-shrink-0" />
                    <div>
                      <h5 className="font-semibold text-gray-800">{item.title}</h5>
                      <p className="text-gray-500 mt-0.5">{item.desc}</p>
                      <span className="text-[9px] text-gray-400 font-mono mt-1 block">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Assistant shortcut */}
        <button
          onClick={onOpenAiAssistant}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#8855FD] to-[#3B82F6] hover:from-[#7645ED] hover:to-[#2563EB] text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer transition-all hover:scale-105"
          id="navbar-ai-shortcut-btn"
        >
          <Sparkles size={13} className="animate-spin-slow" />
          <span>Ask MedhaBuddy</span>
        </button>

        {/* Accent Static Theme indicator */}
        <div className="p-2 bg-[#F8F9FC] border border-gray-100 text-gray-400 rounded-xl hover:text-gray-600 cursor-help" title="Eye-safe Study Light Activated (HSC Pro)">
          <Moon size={15} className="text-[#8855FD] animate-pulse" />
        </div>

        {/* User Card */}
        <div className="hidden sm:flex items-center gap-2 border-l border-gray-100 pl-4 py-1.5">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-8 h-8 rounded-full border border-gray-200 object-cover"
          />
          <div className="text-left">
            <h5 className="text-xs font-bold text-gray-800 truncate max-w-[100px]">
              {profile.name}
            </h5>
            <p className="text-[9px] text-gray-400 font-semibold">{profile.tier}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
