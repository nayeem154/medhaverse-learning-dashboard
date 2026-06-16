import {
  StudentProfile,
  OverviewMetrics,
  SubjectAnalytics,
  VideoAnalytics,
  LiveClassAnalytics,
  MCQAnalytics,
  ExamAnalyticsSummary,
  TimelineDay,
  WeakTopic,
  StrongTopic,
  LeaderboardUser,
  AchievementBadge,
  DashboardFilter
} from "./types";

export const mockProfile: StudentProfile = {
  name: "Naim Bhuiyan",
  avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120",
  rank: 184,
  xp: 14250,
  streak: 67,
  tier: "Super Scholar",
  batch: "HSC 2026 Regular (Admission Focus)",
  district: "Dhaka (Dhaka College)"
};

export const defaultFilter: DashboardFilter = {
  courseId: "All Courses",
  subjectIds: [],
  dateRange: "This Month",
  contentTypes: ["Videos", "Live Classes", "Exams", "MCQ Practice"],
  performanceLevel: "All",
  status: "All",
  searchQuery: "",
  teacherId: "All Teachers"
};

export const mockOverviewMetrics: OverviewMetrics = {
  studyHours: { value: 128, trend: "up", trendValue: "+18%" },
  videosWatched: { value: 246, trend: "up", trendValue: "+12%", percentage: 92 },
  mcqsSolved: { value: 5420, trend: "up", trendValue: "+24%", accuracy: 88 },
  examsCompleted: { value: 32, trend: "up", trendValue: "+6%", overallRank: 184 },
  averageScore: { value: 91, trend: "up", trendValue: "+3.5%" },
  studyStreak: { value: 67, maxStreak: 90, trend: "up", trendValue: "+5 days this week" }
};

export const mockSubjectAnalytics: SubjectAnalytics[] = [
  {
    id: "phy",
    name: "Physics",
    score: 92,
    weakChaptersCount: 2,
    studyHours: 42,
    progressColor: "#8855FD",
    chapters: ["Newtonian Mechanics", "Thermodynamics", "Vector", "Gravitation"]
  },
  {
    id: "chem",
    name: "Chemistry",
    score: 84,
    weakChaptersCount: 4,
    studyHours: 34,
    progressColor: "#3B82F6",
    chapters: ["Organic Chemistry", "Electrochemistry", "Qualitative Chemistry", "Quantitative Chemistry"]
  },
  {
    id: "bio",
    name: "Biology",
    score: 89,
    weakChaptersCount: 1,
    studyHours: 28,
    progressColor: "#10B981",
    chapters: ["Genetics & Evolution", "Plant Physiology", "Zoology: Circulation", "Cell Structure"]
  },
  {
    id: "math",
    name: "Higher Math",
    score: 94,
    weakChaptersCount: 1,
    studyHours: 36,
    progressColor: "#F59E0B",
    chapters: ["Integration", "Trigonometry", "Conics", "Calculus: Differentiation"]
  }
];

export const mockVideoAnalytics: VideoAnalytics = {
  completionRate: 92,
  totalVideos: 246,
  completedCount: 226,
  averageWatchDuration: "24m 15s",
  skippedDuration: "3h 40m",
  averagePlaybackSpeed: "1.25x",
  lastWatchTime: "2 hours ago",
  recentActivity: [
    { date: "06-07", minutes: 45 },
    { date: "06-08", minutes: 120 },
    { date: "06-09", minutes: 30 },
    { date: "06-10", minutes: 90 },
    { date: "06-11", minutes: 180 },
    { date: "06-12", minutes: 60 },
    { date: "06-13", minutes: 105 }
  ],
  continueWatching: [
    {
      id: "cont-1",
      title: "HSC Organic Chemistry: Benzene Elimination Mechanism",
      duration: "45 mins",
      progress: 68,
      teacher: "Dr. Razaul Karim",
      subject: "Chemistry",
      thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=300",
      estimatedRemaining: "14 mins"
    },
    {
      id: "cont-2",
      title: "Newtonian Mechanics L-05: Torque and Circular Pulleys",
      duration: "60 mins",
      progress: 45,
      teacher: "Apar Sen",
      subject: "Physics",
      thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=300",
      estimatedRemaining: "33 mins"
    },
    {
      id: "cont-3",
      title: "Plant Physiology Course: Photosynthesis Dark Reaction Pathway",
      duration: "52 mins",
      progress: 82,
      teacher: "Dr. Subrata Halder",
      subject: "Biology",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=300",
      estimatedRemaining: "9 mins"
    }
  ]
};

export const mockLiveClassAnalytics: LiveClassAnalytics = {
  attendedCount: 28,
  attendanceRate: 93.3,
  missedCount: 2,
  averageJoinDelay: "1m 45s",
  interactionScore: 89,
  upcomingClasses: [
    {
      id: "live-1",
      title: "Grand Board Masterclass: Circular Motion & Angular Mechanics",
      subject: "Physics",
      teacher: "Apar Sen",
      scheduledTime: "Today at 7:30 PM",
      duration: "90 mins",
      interactionScore: 95,
      isRegistered: true,
      meetingLink: "https://meet.google.com/medha-phy"
    },
    {
      id: "live-2",
      title: "Quick-fire Chemistry: Aldehyde & Ketone Electrophilic Addition",
      subject: "Chemistry",
      teacher: "Yasin Shrabon",
      scheduledTime: "Tomorrow at 4:00 PM",
      duration: "75 mins",
      interactionScore: 88,
      isRegistered: true
    },
    {
      id: "live-3",
      title: "Math Tricks: Conics Hyperbola Super-Shortcuts (BUET Special)",
      subject: "Higher Math",
      teacher: "Anik Sutanu",
      scheduledTime: "June 16, 6:00 PM",
      duration: "100 mins",
      interactionScore: 92,
      isRegistered: false
    }
  ],
  monthlyAttendance: [
    { month: "Jan", rate: 85 },
    { month: "Feb", rate: 90 },
    { month: "Mar", rate: 88 },
    { month: "Apr", rate: 95 },
    { month: "May", rate: 92 },
    { month: "Jun", rate: 93.3 }
  ]
};

export const mockMCQAnalytics: MCQAnalytics = {
  solvedCount: 5420,
  correctCount: 4770,
  wrongCount: 450,
  skippedCount: 200,
  overallAccuracy: 88,
  averageDurationPerQuestion: 22.4,
  difficultyDistribution: [
    { level: "Easy", count: 2420, color: "#10B981" },
    { level: "Medium", count: 2100, color: "#3B82F6" },
    { level: "Hard", count: 900, color: "#F59E0B" }
  ],
  topicDistribution: [
    { topic: "Newtonian Mechanics", correct: 420, total: 470 },
    { topic: "Thermodynamics", correct: 310, total: 370 },
    { topic: "Organic Chemistry", correct: 280, total: 380 },
    { topic: "Integration Basics", correct: 340, total: 380 },
    { topic: "Genetics (Mendelian)", correct: 410, total: 430 }
  ],
  weakQuestions: [
    {
      id: "q-1",
      question: "Which structural property explains the anomaly of hyperbola eccentricity when conic elements shift?",
      subject: "Higher Math",
      difficulty: "Hard"
    },
    {
      id: "q-2",
      question: "Identify the final major product formed in the nucleophilic addition of Grignard reagent to Propanone under extreme dry acid.",
      subject: "Chemistry",
      difficulty: "Hard"
    },
    {
      id: "q-3",
      question: "Determine the terminal velocity of a water droplet of radius 0.2mm falling in real air given the viscosity coeff.",
      subject: "Physics",
      difficulty: "Medium"
    }
  ]
};

export const mockExamAnalytics: ExamAnalyticsSummary = {
  history: [
    {
      id: "exam-1",
      name: "Weekly Physics Mock: Thermal & Gravity Mechanics",
      subject: "Physics",
      date: "06-11-2026",
      score: 95,
      totalMarks: 100,
      accuracy: 95,
      rank: 42,
      totalParticipants: 5542,
      duration: "45 mins",
      status: "Completed",
      percentile: 99.24,
      highestScore: 100,
      category: "Weekly Mock"
    },
    {
      id: "exam-2",
      name: "Chemistry Grand Admission Test: Organic Compounds L-08",
      subject: "Chemistry",
      date: "06-08-2026",
      score: 82,
      totalMarks: 100,
      accuracy: 82,
      rank: 245,
      totalParticipants: 6890,
      duration: "60 mins",
      status: "Completed",
      percentile: 96.44,
      highestScore: 98,
      category: "Admission Test Prep"
    },
    {
      id: "exam-3",
      name: "Pre-Board Biology Combined Chapter 2 to 5 Test",
      subject: "Biology",
      date: "06-03-2026",
      score: 91,
      totalMarks: 100,
      accuracy: 91,
      rank: 104,
      totalParticipants: 4200,
      duration: "45 mins",
      status: "Completed",
      percentile: 97.52,
      highestScore: 98,
      category: "HSC Board Prep"
    },
    {
      id: "exam-4",
      name: "Integration and Differential Equation Marathon",
      subject: "Higher Math",
      date: "05-28-2026",
      score: 98,
      totalMarks: 100,
      accuracy: 98,
      rank: 12,
      totalParticipants: 3900,
      duration: "50 mins",
      status: "Completed",
      percentile: 99.69,
      highestScore: 100,
      category: "Weekly Mock"
    },
    {
      id: "exam-5",
      name: "Weekly Chemistry Mock: Qualitative Chemistry Redox",
      subject: "Chemistry",
      date: "05-20-2026",
      score: 78,
      totalMarks: 100,
      accuracy: 78,
      rank: 512,
      totalParticipants: 5040,
      duration: "40 mins",
      status: "Completed",
      percentile: 89.84,
      highestScore: 99,
      category: "Weekly Mock"
    }
  ],
  averageScorePercent: 91.2,
  highestPercentile: 99.69,
  improvementRate: "+4.2% overall increase",
  comparisonWithTopStudent: [
    { category: "Physics", studentScore: 95, topperScore: 100 },
    { category: "Chemistry", studentScore: 82, topperScore: 98 },
    { category: "Biology", studentScore: 91, topperScore: 98 },
    { category: "Higher Math", studentScore: 98, topperScore: 100 }
  ]
};

export const mockTimelineDays: TimelineDay[] = [
  { dayName: "Mon", hours: 4.5, topics: ["Newtonian Physics Pulley Mechanics", "Organic Nomenclature"], type: ["Videos", "MCQ Practice"] },
  { dayName: "Tue", hours: 6.2, topics: ["Mendels Hereditary Laws", "Live Board Practice"], type: ["Live Classes", "PDF Reading"] },
  { dayName: "Wed", hours: 3.8, topics: ["Thermodynamics Isobaric Cycles", "Math integration basics"], type: ["Videos", "PDF Reading"] },
  { dayName: "Thu", hours: 5.5, topics: ["Weekly Physics Test Drive", "Redox Balancing Practise"], type: ["Exams", "MCQ Practice"] },
  { dayName: "Fri", hours: 7.0, topics: ["Apar Classes On Satellites", "Cell Structure Cytoplasm Analysis"], type: ["Live Classes", "PDF Reading"] },
  { dayName: "Sat", hours: 8.2, topics: ["Grand Admission Mock Exam", "Review of Chemistry mistakes"], type: ["Exams", "Live Classes"] },
  { dayName: "Sun", hours: 5.1, topics: ["Trigonometry Compound Angles", "Biology Revise on Mitochondria"], type: ["Videos", "MCQ Practice"] }
];

export const mockWeakTopics: WeakTopic[] = [
  {
    id: "weak-1",
    topicName: "Organic Chemistry: Aldehydes & Ketones reaction pathways",
    subject: "Chemistry",
    confidence: 42,
    weaknessPercentage: 58,
    recommendedVideo: "Organic Chemistry Master Class L-14",
    recommendedMCQsCount: 30,
    recommendedAction: "Review Grignard addition mechanisms & nucleophilic attack"
  },
  {
    id: "weak-2",
    topicName: "Newtonian Mechanics: Rotational Inertia & Torque calculations",
    subject: "Physics",
    confidence: 49,
    weaknessPercentage: 51,
    recommendedVideo: "Physics Mechanics Part 2: Angular Forces",
    recommendedMCQsCount: 25,
    recommendedAction: "Re-watch Apar Sen's lecture on Pulley systems & Compound Inertia"
  },
  {
    id: "weak-3",
    topicName: "Conics: Hyperbola Eccentricity and Parametric Coordinates",
    subject: "Higher Math",
    confidence: 54,
    weaknessPercentage: 46,
    recommendedVideo: "Math Tricks: Hyperbola shortcuts",
    recommendedMCQsCount: 15,
    recommendedAction: "Practice drawing focus-directrix axes under coordinate shifts"
  }
];

export const mockStrongTopics: StrongTopic[] = [
  {
    id: "strong-1",
    topicName: "Electricity & Magnetism: Gauss's Law Applications",
    subject: "Physics",
    masteryScore: 98,
    badgeDesc: "Static Overlord Extraordinaire",
    improvementTrend: "Top 0.5% scorer this batch"
  },
  {
    id: "strong-2",
    topicName: "Higher Math: Integration by Substitution Methods",
    subject: "Higher Math",
    masteryScore: 96,
    badgeDesc: "Integration Wizard",
    improvementTrend: "+15% speed of computation"
  },
  {
    id: "strong-3",
    topicName: "Biology: Animal Tissue Taxonomy and Blood Osmosis",
    subject: "Biology",
    masteryScore: 92,
    badgeDesc: "Cellular Commander",
    improvementTrend: "Flawless score on 4 consecutive quizzes"
  }
];

export const mockLeaderboard: LeaderboardUser[] = [
  { rank: 1, name: "Tahmid Ahmed", avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100", xp: 21450, streak: 120, batch: "Admission Batch", district: "Chittagong" },
  { rank: 2, name: "Nusrat Jahan", avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100", xp: 19800, streak: 89, batch: "Medical Batch", district: "Sylhet" },
  { rank: 184, name: "Naim Bhuiyan", avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100", xp: 14250, streak: 67, batch: "HSC Regular", district: "Dhaka", isCurrentUser: true },
  { rank: 185, name: "Samiur Rahman", avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100", xp: 14200, streak: 54, batch: "Admission Batch", district: "Rajshahi" },
  { rank: 186, name: "Maria Sultana", avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100", xp: 14190, streak: 72, batch: "Engineering Special", district: "Khulna" }
];

export const mockAchievements: AchievementBadge[] = [
  { id: "ach-1", title: "Time Warrior", requirement: "Accumulate 100 Solved Hours", unlocked: true, unlockedAt: "2 weeks ago", progressValue: 128, maxProgressValue: 100, iconName: "Clock" },
  { id: "ach-2", title: "Practice Titan", requirement: "Complete 5000+ MCQs Practice", unlocked: true, unlockedAt: "Yesterday", progressValue: 5420, maxProgressValue: 5000, iconName: "Award" },
  { id: "ach-3", title: "Unbroken Chain", requirement: "Maintain a study streak of 30 Days", unlocked: true, unlockedAt: "3 weeks ago", progressValue: 67, maxProgressValue: 30, iconName: "Flame" },
  { id: "ach-4", title: "Board Elite", requirement: "Gain 95%+ in a grand mock exam", unlocked: true, unlockedAt: "3 days ago", progressValue: 98, maxProgressValue: 95, iconName: "Zap" },
  { id: "ach-5", title: "Flawless Streak", requirement: "Sustain 60 Days Streak Active", unlocked: true, unlockedAt: "7 days ago", progressValue: 67, maxProgressValue: 60, iconName: "Shield" },
  { id: "ach-6", title: "BUET Dreamer", requirement: "Get in top 100 in 5 Admission tests", unlocked: false, progressValue: 3, maxProgressValue: 5, iconName: "Compass" }
];
