"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { buildCustomExam, getTodayKey, getTopicKey } from "@/lib/exam-utils";
import { defaultProgressState, readProgressState, writeProgressState } from "@/lib/storage";
import type { Exam, ProgressState } from "@/lib/types";

interface AppStoreValue {
  progress: ProgressState;
  hydrated: boolean;
  selectExam: (examId: string) => void;
  toggleTopic: (examId: string, subjectId: string, topicId: string) => void;
  createCustomExam: (name: string) => Exam;
  setTheme: (theme: "light" | "dark") => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(defaultProgressState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const state = readProgressState();
    setProgress(state);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeProgressState(progress);
    document.documentElement.dataset.theme = progress.theme;
  }, [hydrated, progress]);

  const selectExam = useCallback((examId: string) => {
    setProgress((current) => {
      if (current.selectedExamId === examId) {
        return current;
      }

      return { ...current, selectedExamId: examId };
    });
  }, []);

  const toggleTopic = useCallback((examId: string, subjectId: string, topicId: string) => {
    const key = getTopicKey(examId, subjectId, topicId);
    const date = getTodayKey();

    setProgress((current) => {
      const completedTopicIds = { ...current.completedTopicIds };
      const existingEntry = current.activityByDate[date] ?? {
        topicIds: [],
        subjectIds: [],
        examIds: []
      };

      if (completedTopicIds[key]) {
        delete completedTopicIds[key];
      } else {
        completedTopicIds[key] = true;
      }

      const topicSet = new Set(existingEntry.topicIds);
      if (!topicSet.has(key) && !current.completedTopicIds[key]) {
        topicSet.add(key);
      }

      const subjectSet = new Set(existingEntry.subjectIds);
      subjectSet.add(subjectId);

      const examSet = new Set(existingEntry.examIds);
      examSet.add(examId);

      return {
        ...current,
        completedTopicIds,
        activityByDate: {
          ...current.activityByDate,
          [date]: {
            topicIds: [...topicSet],
            subjectIds: [...subjectSet],
            examIds: [...examSet]
          }
        }
      };
    });
  }, []);

  const createCustomExam = useCallback((name: string) => {
    const exam = buildCustomExam(name);
    setProgress((current) => {
      const existing = current.customExams.find((item) => item.slug === exam.slug);
      const customExams = existing ? current.customExams : [...current.customExams, exam];

      return {
        ...current,
        customExams,
        selectedExamId: exam.id
      };
    });

    return exam;
  }, []);

  const setTheme = useCallback((theme: "light" | "dark") => {
    setProgress((current) => {
      if (current.theme === theme) {
        return current;
      }

      return { ...current, theme };
    });
  }, []);

  const value = useMemo<AppStoreValue>(
    () => ({
      progress,
      hydrated,
      selectExam,
      toggleTopic,
      createCustomExam,
      setTheme
    }),
    [createCustomExam, hydrated, progress, selectExam, setTheme, toggleTopic]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export const useAppStore = () => {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error("useAppStore must be used within AppProviders");
  }
  return context;
};
