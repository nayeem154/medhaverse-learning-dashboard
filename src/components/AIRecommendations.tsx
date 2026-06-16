import React, { useState } from "react";
import {
  Sparkles,
  AlertOctagon,
  Flame,
  User,
  Compass,
  ArrowRight,
  Send,
  Loader2,
  Minimize2,
  Maximize2,
  CheckCircle2,
  MessageSquare,
  Check
} from "lucide-react";
import { WeakTopic, StudentProfile } from "../types";

interface AIRecommendationsProps {
  weakTopics: WeakTopic[];
  studentProfile: StudentProfile;
}

export function AIRecommendations({ weakTopics, studentProfile }: AIRecommendationsProps) {
  // AI Study Plan Generator States
  const [loadingPlan, setLoadingPlan] = useState(false);
  const [aiPlan, setAiPlan] = useState<string | null>(null);
  const [activeWeakSubject, setActiveWeakSubject] = useState("Chemistry");

  // Floating Chatbot States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    {
      sender: "bot",
      text: `Shobaike Shagoto! I am MedhaBuddy, your personal AI academic tutor. I've analyzed your watch consistency, Heatmaps, and your recent 82% score on the Chemistry grand mock test. Ask me anything, or let's work on Organic Compounds and Newtonian mechanics!`
    }
  ]);
  const [sendingMessage, setSendingMessage] = useState(false);

  // Dynamic HSC checklists
  const staticSuggestions = [
    { text: "Revise Chapter 4: Torque & Friction coefficients", done: false },
    { text: "Solve 25 organic aldehyde synthesis MCQs", done: false },
    { text: "Re-watch Apar Sen's Circular Mechanics Class L-05", done: true },
    { text: "Complete Physics Weekly grand makeup test", done: false },
    { text: "Review Biology cell mitosis definitions", done: true }
  ];
  const [checklist, setChecklist] = useState(staticSuggestions);

  const toggleChecklistItem = (idx: number) => {
    const list = [...checklist];
    list[idx].done = !list[idx].done;
    setChecklist(list);
  };

  // Generate dynamic AI study plan using server endpoint
  const handleGenerateStudyPlan = async () => {
    setLoadingPlan(true);
    setAiPlan(null);

    try {
      const response = await fetch("/api/gemini/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: studentProfile.name,
          subjectName: activeWeakSubject,
          currentXp: studentProfile.xp,
          weakTopics: weakTopics.map((t) => `${t.topicName} (${t.weaknessPercentage}% weak)`),
          streak: studentProfile.streak
        })
      });

      const data = await response.json();
      if (data.plan) {
        setAiPlan(data.plan);
      } else {
        setAiPlan("Sorry, unable to contact MedhaVerse AI Core. Try again in a minute.");
      }
    } catch (e) {
      console.error(e);
      setAiPlan("Something went wrong on the network. Running with board-advice fallback instead.");
    } finally {
      setLoadingPlan(false);
    }
  };

  // Chat message endpoint communication
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setChatInput("");
    setSendingMessage(true);

    try {
      const updatedMessages = [...chatMessages.map(m => ({ role: m.sender === "user" ? "user" : "model", content: m.text })), { role: "user", content: userText }];

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          studentInfo: {
            name: studentProfile.name,
            streak: studentProfile.streak,
            rank: studentProfile.rank
          }
        })
      });

      const data = await response.json();
      if (data.reply) {
        setChatMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
      } else {
        setChatMessages((prev) => [...prev, { sender: "bot", text: "I encountered a processing error. Could you ask again?" }]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [...prev, { sender: "bot", text: "Connection was lost. Please ensure developer environment is running." }]);
    } finally {
      setSendingMessage(false);
    }
  };

  // Simple formatter helper to avoid heavy react-markdown dependencies
  const renderFormattedText = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-2" />;
      
      // Formatting headers
      if (trimmed.startsWith("###")) {
        return <h4 key={idx} className="text-[#8855FD] font-black text-[13px] uppercase mt-3 mb-1.5 font-mono">{trimmed.replace("###", "")}</h4>;
      }
      if (trimmed.startsWith("##") || trimmed.startsWith("#")) {
        return <h3 key={idx} className="text-gray-900 font-bold text-sm mt-4 mb-2 border-b border-gray-100 pb-1">{trimmed.replace(/#/g, "")}</h3>;
      }

      // Formatting bold markers e.g. **text**
      let parts = line.split("**");
      if (parts.length > 1) {
        return (
          <p key={idx} className="text-xs leading-relaxed text-gray-700 mt-1">
            {parts.map((p, pIdx) => {
              if (pIdx % 2 === 1) {
                return <strong key={pIdx} className="text-gray-900 font-black">{p}</strong>;
              }
              return p;
            })}
          </p>
        );
      }

      // Formatting lists
      if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
        return (
          <li key={idx} className="text-xs text-gray-600 list-disc ml-4 leading-relaxed mt-0.5">
            {trimmed.substring(1).trim()}
          </li>
        );
      }

      return <p key={idx} className="text-xs leading-relaxed text-gray-700 mt-1">{line}</p>;
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Weak Topic Detection Grid */}
      <div id="weak-topic-section">
        <h3 className="text-xs font-bold text-[#8855FD] uppercase tracking-wider font-mono mb-4">
          AI generated Weak Topic Detection
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weakTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white border border-[#EEF2FF] rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Alert icon background */}
              <div className="absolute top-2 right-2 p-1.5 bg-rose-50 rounded-lg text-rose-500 opacity-80 group-hover:opacity-100">
                <AlertOctagon size={14} />
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-600 font-semibold border border-rose-100">
                  {topic.subject} • Urgent
                </span>

                <h4 className="text-xs font-bold text-gray-800 tracking-tight mt-3">
                  {topic.topicName}
                </h4>

                <p className="text-[11px] text-gray-500 leading-relaxed mt-2">
                  <span className="font-semibold text-gray-700">Diagnosis:</span> {topic.recommendedAction}
                </p>
              </div>

              {/* Progress & Sliders */}
              <div className="mt-4 pt-4 border-t border-gray-50 space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono leading-none">
                    <span className="text-gray-400">Current Confidence: {topic.confidence}%</span>
                    <span className="text-rose-500 font-bold">Weakness: {topic.weaknessPercentage}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500"
                      style={{ width: `${topic.weaknessPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="p-2 bg-[#F8F9FC] rounded-lg text-[10px] space-y-1 border border-gray-100">
                  <p className="font-bold text-gray-700">Prescribed Lesson:</p>
                  <p className="text-[#8855FD] truncate">🎥 {topic.recommendedVideo}</p>
                  <p className="text-emerald-600 font-bold">📝 Practice {topic.recommendedMCQsCount} Recommended MCQs</p>
                </div>

                <button
                  onClick={() => alert(`🚀 Attempting targeted quick mock for topic: ${topic.topicName}. Prepare your formulas!`)}
                  className="w-full py-1.5 bg-white border border-gray-200 hover:border-[#8855FD] hover:text-[#8855FD] text-gray-600 text-xs font-bold rounded-xl transition-all cursor-pointer hover:bg-[#8855FD]/3"
                >
                  Quick Practice & Improve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Real Gemini AI Dynamic Recommendation Plan Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="ai-recommender-panel">
        <div className="lg:col-span-2 bg-gradient-to-tr from-[#1E1B4B] to-[#0F172A] border border-gray-800 rounded-3xl p-6 text-white flex flex-col justify-between min-h-[400px] relative overflow-hidden shadow-2xl">
          {/* Neon background circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#8855FD]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-start justify-between border-b border-gray-800 pb-4 relative z-10">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-lg bg-[#8855FD]/20 border border-[#8855FD]/40 flex items-center justify-center text-[#8855FD]">
                  <Sparkles size={12} />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  MedhaVerse AI Advisory Core
                </h3>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                Generates a live, fully-personalized HSC Study Milestone plan based on your current weakness vectors.
              </p>
            </div>

            {/* Selector for Subject Selection */}
            <div className="flex gap-1.5 bg-white/5 p-1 rounded-xl border border-gray-800 text-[10px] font-mono">
              {["Chemistry", "Physics", "Higher Math"].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setActiveWeakSubject(sub)}
                  className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    activeWeakSubject === sub ? "bg-[#8855FD] text-white font-bold" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Plan Text Body Area */}
          <div className="flex-1 my-5 overflow-y-auto max-h-[290px] relative z-10 font-sans pr-2">
            {!aiPlan && !loadingPlan ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-6 text-gray-400 space-y-4">
                <Compass size={40} className="text-[#8855FD]/50 animate-pulse" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-white">Milestone plan template ready</p>
                  <p className="text-[11px]">Click the button to request real AI review for {activeWeakSubject} syllabus.</p>
                </div>
              </div>
            ) : loadingPlan ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 text-gray-400 space-y-3">
                <Loader2 size={32} className="text-[#8855FD] animate-spin" />
                <p className="text-xs">Consulting MedhaVerse Board Syllabus and student metrics...</p>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5 font-medium leading-relaxed max-w-none text-left">
                {aiPlan && renderFormattedText(aiPlan)}
              </div>
            )}
          </div>

          {/* Trigger button */}
          <div className="border-t border-gray-850 pt-4 flex items-center justify-between relative z-10">
            <span className="text-[10px] text-gray-400 font-mono">
              Powered by <span className="text-[#8855FD]">gemini-3.5-flash</span>
            </span>
            <button
              onClick={handleGenerateStudyPlan}
              disabled={loadingPlan}
              className="px-5 py-2.5 bg-gradient-to-r from-[#8855FD] to-[#3B82F6] hover:from-[#7645ED] hover:to-[#2563EB] text-white font-bold text-xs rounded-xl shadow-lg shadow-[#8855FD]/25 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>Generate AI {activeWeakSubject} Study Plan</span>
            </button>
          </div>
        </div>

        {/* Dynamic Checklist Card */}
        <div className="bg-white border border-[#EEF2FF] rounded-3xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-800">📋 Actionable Study Chapters checklist</h3>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Interactive review checklist. Complete these to lock in weekly XP awards.
            </p>
          </div>

          <div className="space-y-2.5 my-4 flex-1">
            {checklist.map((item, idx) => (
              <button
                key={idx}
                onClick={() => toggleChecklistItem(idx)}
                className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 ${
                  item.done
                    ? "bg-[#E1F7EC]/40 border-emerald-100 text-gray-400 line-through"
                    : "bg-[#F8F9FC] hover:bg-[#EEF2FF]/20 border-[#EEF2FF] text-gray-700 font-medium"
                }`}
              >
                <div
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center flex-shrink-0 border transition-colors ${
                    item.done ? "bg-[#10B981] border-[#10B981] text-white" : "border-gray-300 bg-white"
                  }`}
                >
                  {item.done && <Check size={10} />}
                </div>
                <span>{item.text}</span>
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-50 flex items-center justify-between text-[11px] font-mono text-gray-400">
            <span>Progress: {checklist.filter(c => c.done).length}/{checklist.length}</span>
            <span className="text-[#10B981] font-bold">
              +{checklist.filter(c => c.done).length * 250} XP earned
            </span>
          </div>
        </div>
      </div>

      {/* 3. Floating MedhaBuddy AI Assistant Bubble Drawer */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen ? (
          <button
            onClick={() => setIsChatOpen(true)}
            className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#8855FD] to-[#3B82F6] text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer group"
            id="chat-bubble-toggle-open"
          >
            <MessageSquare size={24} className="group-hover:rotate-6 transition-transform" />
            {/* Pulsing indicator */}
            <span className="absolute top-0 right-0 flex h-3.5 w-3.5 transform translate-x-1 -translate-y-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-white"></span>
            </span>
          </button>
        ) : (
          <div className="w-[360px] h-[480px] bg-white border border-[#EEF2FF] rounded-2.5xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
            {/* Header */}
            <div className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-[#8855FD]/20 border border-[#8855FD]/40 flex items-center justify-center text-[#8855FD]">
                  <Sparkles size={14} className="animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-xs font-bold">MedhaBuddy AI Coach</h4>
                  <p className="text-[10px] text-gray-400 font-mono">Always active • HSC 2026 Tutor</p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Minimize2 size={14} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#F8F9FC]/60">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#8855FD] text-white rounded-tr-none shadow-md font-medium"
                        : "bg-white text-gray-800 rounded-tl-none border border-gray-100 shadow-xs"
                    }`}
                  >
                    {/* Render helper */}
                    {msg.sender === "bot" ? renderFormattedText(msg.text) : <p>{msg.text}</p>}
                  </div>
                </div>
              ))}
              {sendingMessage && (
                <div className="flex justify-start">
                  <div className="bg-white border border-[#EEF2FF] text-gray-500 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-2">
                    <Loader2 size={12} className="animate-spin text-[#8855FD]" />
                    <span>MedhaBuddy is typing...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick action helper prompt tags */}
            <div className="px-3 py-1.5 bg-gray-55/45 border-t border-gray-100 overflow-x-auto whitespace-nowrap flex gap-1.5 text-[10px] text-gray-500">
              <button
                onClick={() => setChatInput("Explain Sn1 vs Sn2 Organic reaction mechanisms")}
                className="px-2 py-1 bg-white hover:border-[#8855FD] hover:text-[#8855FD] border border-gray-150 rounded-lg transition-colors cursor-pointer"
              >
                🧪 SN1 vs SN2 basics
              </button>
              <button
                onClick={() => setChatInput("Apar Sen's Circular Mechanics formula cheatsheet")}
                className="px-2 py-1 bg-white hover:border-[#8855FD] hover:text-[#8855FD] border border-gray-150 rounded-lg transition-colors cursor-pointer"
              >
                🚀 Rotational torque
              </button>
              <button
                onClick={() => setChatInput("Dhaka college class grand test schedule")}
                className="px-2 py-1 bg-white hover:border-[#8855FD] hover:text-[#8855FD] border border-gray-150 rounded-lg transition-colors cursor-pointer"
              >
                📅 Grand Mock schedules
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-[#EEF2FF] flex gap-2">
              <input
                type="text"
                placeholder="Ask e.g. How to balance Redox formulas..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-gray-50 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8855FD] border border-transparent font-medium"
              />
              <button
                type="submit"
                disabled={sendingMessage || !chatInput.trim()}
                className="h-9 w-9 bg-[#8855FD] hover:bg-[#7645ED] text-white flex items-center justify-center rounded-xl shadow-md transition-colors cursor-pointer disabled:opacity-50"
              >
                <Send size={14} />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
