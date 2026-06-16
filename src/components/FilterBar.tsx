import React, { useState } from "react";
import { Filter, RotateCcw, Check, BookOpen, User, ShieldCheck, HelpCircle } from "lucide-react";
import { DashboardFilter } from "../types";

interface FilterBarProps {
  currentFilter: DashboardFilter;
  onFilterChange: (newFilter: DashboardFilter) => void;
  onReset: () => void;
}

export default function FilterBar({ currentFilter, onFilterChange, onReset }: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Available option arrays
  const courses = ["All Courses", "HSC Physics", "HSC Chemistry", "HSC Biology", "Admission Batch", "Medical Batch"];
  const subjects = ["All Subjects", "Physics", "Chemistry", "Biology", "Higher Math"];
  const dateRanges: ("Today" | "This Week" | "This Month" | "Last 3 Months" | "Custom")[] = [
    "Today",
    "This Week",
    "This Month",
    "Last 3 Months"
  ];
  const contentTypes = ["Videos", "Live Classes", "Exams", "MCQ Practice"];
  const teachers = ["All Teachers", "Apar Sen", "Yasin Shrabon", "Dr. Razaul Karim", "Dr. Subrata Halder", "Anik Sutanu"];

  const handleCourseChange = (course: string) => {
    onFilterChange({ ...currentFilter, courseId: course });
  };

  const handleSubjectToggle = (subj: string) => {
    let list = [...currentFilter.subjectIds];
    if (subj === "All Subjects") {
      list = [];
    } else {
      if (list.includes(subj)) {
        list = list.filter((x) => x !== subj);
      } else {
        list.push(subj);
      }
    }
    onFilterChange({ ...currentFilter, subjectIds: list });
  };

  const handleDateRangeChange = (range: "Today" | "This Week" | "This Month" | "Last 3 Months" | "Custom") => {
    onFilterChange({ ...currentFilter, dateRange: range });
  };

  const handleContentTypeToggle = (type: string) => {
    let list = [...currentFilter.contentTypes];
    if (list.includes(type)) {
      list = list.filter((x) => x !== type);
    } else {
      list.push(type);
    }
    onFilterChange({ ...currentFilter, contentTypes: list });
  };

  const handlePerformanceChange = (perf: "All" | "High" | "Medium" | "Low") => {
    onFilterChange({ ...currentFilter, performanceLevel: perf });
  };

  const handleStatusChange = (status: "All" | "Completed" | "In Progress" | "Pending") => {
    onFilterChange({ ...currentFilter, status: status });
  };

  const handleTeacherChange = (teacher: string) => {
    onFilterChange({ ...currentFilter, teacherId: teacher });
  };

  return (
    <div className="bg-white border border-[#EEF2FF] rounded-2xl p-4 shadow-sm mb-6 transition-all" id="dashboard-filter-bar">
      {/* Primary Row: Filters Display & Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Dashboard Icon Indicator */}
          <div className="p-2 bg-[#8855FD]/10 rounded-xl text-[#8855FD] flex items-center justify-center">
            <Filter size={16} />
          </div>
          <span className="text-sm font-bold text-gray-800">Advanced Filter Engine:</span>

          {/* Course Dropdown */}
          <div className="relative">
            <select
              value={currentFilter.courseId}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="appearance-none bg-[#F8F9FC] text-gray-700 text-xs px-3 py-2 pr-8 rounded-xl border border-gray-100 focus:outline-none focus:border-[#8855FD]/40 cursor-pointer font-medium"
              id="dropdown-course-select"
            >
              {courses.map((course) => (
                <option key={course} value={course}>
                  🏫 {course}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-gray-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Teacher Dropdown */}
          <div className="relative">
            <select
              value={currentFilter.teacherId}
              onChange={(e) => handleTeacherChange(e.target.value)}
              className="appearance-none bg-[#F8F9FC] text-gray-700 text-xs px-3 py-2 pr-8 rounded-xl border border-gray-100 focus:outline-none focus:border-[#8855FD]/40 cursor-pointer font-medium"
            >
              {teachers.map((teach) => (
                <option key={teach} value={teach}>
                  👨‍🏫 {teach}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-gray-400 text-[10px]">
              ▼
            </div>
          </div>

          {/* Quick Date Range Pills */}
          <div className="flex bg-[#F8F9FC] p-0.5 rounded-xl border border-gray-100 text-[11px] font-semibold text-gray-500">
            {dateRanges.map((range) => (
              <button
                key={range}
                onClick={() => handleDateRangeChange(range)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  currentFilter.dateRange === range
                    ? "bg-white text-[#8855FD] shadow-sm font-bold"
                    : "hover:text-gray-900"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 self-end lg:self-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="px-3.5 py-1.5 border border-gray-200 text-gray-600 hover:text-[#8855FD] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all bg-white hover:bg-[#EEF2FF]/30 cursor-pointer"
          >
            <span>{isOpen ? "Collapse Filters" : "More Criteria"}</span>
            <span className="text-[10px] bg-gray-100 rounded px-1.5 py-0.5">{isOpen ? "▲" : "▼"}</span>
          </button>
          <button
            onClick={onReset}
            className="p-2 border border-gray-100 hover:border-gray-200 text-gray-400 hover:text-rose-500 rounded-xl transition-all hover:bg-rose-50 cursor-pointer"
            title="Reset Filters"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* Expandable Secondary Filter Section */}
      {isOpen && (
        <div className="mt-4 pt-4 border-t border-[#EEF2FF] grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in text-xs">
          {/* Subject selections */}
          <div>
            <h5 className="font-bold text-gray-700 mb-2 flex items-center gap-1">
              <BookOpen size={12} className="text-indigo-500" />
              <span>Subjects Checklist:</span>
            </h5>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => handleSubjectToggle("All Subjects")}
                className={`px-2 py-1.5 rounded-lg border font-medium cursor-pointer transition-all ${
                  currentFilter.subjectIds.length === 0
                    ? "bg-[#8855FD]/10 border-[#8855FD]/30 text-[#8855FD]"
                    : "bg-white border-gray-100 text-gray-500 hover:bg-[#F8F9FC]"
                }`}
              >
                All Subjects
              </button>
              {subjects.filter(s => s !== "All Subjects").map((sub) => {
                const checked = currentFilter.subjectIds.includes(sub);
                return (
                  <button
                    key={sub}
                    onClick={() => handleSubjectToggle(sub)}
                    className={`px-2.5 py-1.5 rounded-lg border font-medium flex items-center gap-1 transition-all cursor-pointer ${
                      checked
                        ? "bg-[#8855FD]/10 border-[#8855FD]/30 text-[#8855FD]"
                        : "bg-white border-gray-100 text-gray-500 hover:bg-[#F8F9FC]"
                    }`}
                  >
                    {checked && <Check size={10} />}
                    <span>{sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Type Selector */}
          <div>
            <h5 className="font-bold text-gray-700 mb-2 flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-500" />
              <span>Content Category:</span>
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {contentTypes.map((type) => {
                const active = currentFilter.contentTypes.includes(type);
                return (
                  <button
                    key={type}
                    onClick={() => handleContentTypeToggle(type)}
                    className={`px-2.5 py-1.5 rounded-lg border font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? "bg-[#8855FD]/10 border-[#8855FD]/30 text-[#8855FD]"
                        : "bg-white border-gray-100 text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${active ? "bg-[#8855FD]" : "bg-gray-300"}`} />
                    <span>{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Performance Status */}
          <div>
            <h5 className="font-bold text-gray-700 mb-2">Performance Range:</h5>
            <div className="flex bg-[#F8F9FC] p-0.5 rounded-xl border border-gray-100">
              {(["All", "High", "Medium", "Low"] as const).map((perf) => (
                <button
                  key={perf}
                  onClick={() => handlePerformanceChange(perf)}
                  className={`flex-1 py-1.5 rounded-lg font-medium text-[11px] transition-all cursor-pointer ${
                    currentFilter.performanceLevel === perf
                      ? "bg-white text-[#8855FD] shadow-xs font-bold"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {perf}
                </button>
              ))}
            </div>
          </div>

          {/* Completion Status */}
          <div>
            <h5 className="font-bold text-gray-700 mb-2 font-medium">Activity Status:</h5>
            <div className="flex bg-[#F8F9FC] p-0.5 rounded-xl border border-gray-100">
              {(["All", "Completed", "In Progress", "Pending"] as const).map((state) => (
                <button
                  key={state}
                  onClick={() => handleStatusChange(state)}
                  className={`flex-1 py-1.5 rounded-lg font-medium text-[10px] transition-all cursor-pointer ${
                    currentFilter.status === state
                      ? "bg-white text-[#8855FD] shadow-xs font-bold"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
