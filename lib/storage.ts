import type { ProgressState } from "@/lib/types";

export const STORAGE_KEY = "prepflow-progress-v1";

export const defaultProgressState: ProgressState = {
  selectedExamId: "rrb-je-electronics",
  completedTopicIds: {},
  activityByDate: {},
  customExams: [],
  theme: "light"
};

export const readProgressState = (): ProgressState => {
  if (typeof window === "undefined") {
    return defaultProgressState;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgressState;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;

    return {
      ...defaultProgressState,
      ...parsed,
      completedTopicIds: parsed.completedTopicIds ?? {},
      activityByDate: parsed.activityByDate ?? {},
      customExams: parsed.customExams ?? []
    };
  } catch {
    return defaultProgressState;
  }
};

export const writeProgressState = (state: ProgressState) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
