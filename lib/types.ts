export type ResourceType = "youtube" | "pdf" | "website";
export type Coverage = "full" | "starter" | "limited";

export interface Resource {
  id: string;
  title: string;
  url: string;
  description: string;
  type: ResourceType;
  tags: string[];
  isOfficial?: boolean;
  isFree: boolean;
}

export interface Topic {
  id: string;
  title: string;
  note?: string;
  priority?: "high" | "medium" | "light";
}

export interface Subject {
  id: string;
  name: string;
  summary: string;
  topics: Topic[];
  resources: Resource[];
}

export interface Exam {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  officialLinks: Resource[];
  subjects: Subject[];
  coverage: Coverage;
  isCustom?: boolean;
}

export interface DailyActivityEntry {
  topicIds: string[];
  subjectIds: string[];
  examIds: string[];
}

export interface StreakStats {
  current: number;
  best: number;
  lastActiveDate?: string;
}

export interface ProgressState {
  selectedExamId?: string;
  completedTopicIds: Record<string, true>;
  activityByDate: Record<string, DailyActivityEntry>;
  customExams: Exam[];
  theme: "light" | "dark";
}

export interface DailyPlan {
  date: string;
  examId: string;
  suggestedTopicIds: string[];
  completionSummary: string;
}
