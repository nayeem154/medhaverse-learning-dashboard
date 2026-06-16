export interface StudentProfile {
  name: string;
  avatarUrl: string;
  rank: number;
  xp: number;
  streak: number;
  tier: string;
  batch: string;
  district: string;
}

export interface OverviewMetrics {
  studyHours: { value: number; trend: string; trendValue: string };
  videosWatched: { value: number; trend: string; trendValue: string; percentage: number };
  mcqsSolved: { value: number; trend: string; trendValue: string; accuracy: number };
  examsCompleted: { value: number; trend: string; trendValue: string; overallRank: number };
  averageScore: { value: number; trend: string; trendValue: string };
  studyStreak: { value: number; maxStreak: number; trend: string; trendValue: string };
}

export interface SubjectAnalytics {
  id: string;
  name: string;
  score: number;
  weakChaptersCount: number;
  studyHours: number;
  progressColor: string;
  chapters: string[];
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  progress: number; // percentage
  teacher: string;
  subject: string;
  thumbnail: string;
  estimatedRemaining: string;
}

export interface VideoAnalytics {
  completionRate: number;
  totalVideos: number;
  completedCount: number;
  averageWatchDuration: string;
  skippedDuration: string;
  averagePlaybackSpeed: string;
  lastWatchTime: string;
  recentActivity: { date: string; minutes: number }[];
  continueWatching: VideoItem[];
}

export interface LiveClass {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  scheduledTime: string;
  duration: string;
  interactionScore: number;
  isRegistered: boolean;
  meetingLink?: string;
}

export interface LiveClassAnalytics {
  attendedCount: number;
  attendanceRate: number; // percentage
  missedCount: number;
  averageJoinDelay: string; // in mins
  interactionScore: number; // Out of 100
  upcomingClasses: LiveClass[];
  monthlyAttendance: { month: string; rate: number }[];
}

export interface MCQAnalyticsLevel {
  easy: { solved: number; correct: number; total: number };
  medium: { solved: number; correct: number; total: number };
  hard: { solved: number; correct: number; total: number };
}

export interface MCQAnalytics {
  solvedCount: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  overallAccuracy: number;
  averageDurationPerQuestion: number; // in seconds
  difficultyDistribution: { level: string; count: number; color: string }[];
  topicDistribution: { topic: string; correct: number; total: number }[];
  weakQuestions: { id: string; question: string; subject: string; difficulty: string }[];
}

export interface ExamRecord {
  id: string;
  name: string;
  subject: string;
  date: string;
  score: number;
  totalMarks: number;
  accuracy: number;
  rank: number;
  totalParticipants: number;
  duration: string; // "e.g., 45 mins"
  status: "Completed" | "Incomplete" | "Review Pending";
  percentile: number;
  highestScore: number;
  category: "Weekly Mock" | "Monthly Grand Mock" | "HSC Board Prep" | "Admission Test Prep";
}

export interface ExamAnalyticsSummary {
  history: ExamRecord[];
  averageScorePercent: number;
  highestPercentile: number;
  improvementRate: string;
  comparisonWithTopStudent: { category: string; studentScore: number; topperScore: number }[];
}

export interface TimelineDay {
  dayName: string; // "Monday", etc.
  hours: number;
  topics: string[];
  type: ("Videos" | "Live Classes" | "Exams" | "MCQ Practice" | "PDF Reading")[];
}

export interface WeakTopic {
  id: string;
  topicName: string;
  subject: string;
  confidence: number; // e.g., 42%
  weaknessPercentage: number; // e.g., 58%
  recommendedVideo: string;
  recommendedMCQsCount: number;
  recommendedAction: string;
}

export interface StrongTopic {
  id: string;
  topicName: string;
  subject: string;
  masteryScore: number; // e.g., 95%
  badgeDesc: string;
  improvementTrend: string; // "+12% this week"
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatarUrl: string;
  xp: number;
  streak: number;
  batch: string;
  district: string;
  isCurrentUser?: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  requirement: string;
  unlocked: boolean;
  unlockedAt?: string;
  progressValue: number;
  maxProgressValue: number;
  iconName: string;
}

export interface DashboardFilter {
  courseId: string;
  subjectIds: string[];
  dateRange: "Today" | "This Week" | "This Month" | "Last 3 Months" | "Custom";
  contentTypes: string[];
  performanceLevel: "All" | "High" | "Medium" | "Low";
  status: "All" | "Completed" | "In Progress" | "Pending";
  searchQuery: string;
  teacherId: string;
}
