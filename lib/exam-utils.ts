import { examCatalog } from "@/lib/exam-data";
import type {
  Coverage,
  DailyPlan,
  Exam,
  ProgressState,
  StreakStats,
  Subject,
  Topic
} from "@/lib/types";

const todayKey = () =>
  new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

export const getTodayKey = todayKey;

export const getAllExams = (customExams: Exam[] = []) => {
  const merged = [...examCatalog];

  customExams.forEach((customExam) => {
    if (!merged.find((exam) => exam.slug === customExam.slug)) {
      merged.push(customExam);
    }
  });

  return merged;
};

export const findExamBySlug = (slug: string, customExams: Exam[] = []) =>
  getAllExams(customExams).find((exam) => exam.slug === slug);

export const buildCustomExam = (name: string): Exam => {
  const slugBase = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  const slug = slugBase || `custom-exam-${Date.now()}`;
  const query = encodeURIComponent(name);
  const officialQuery = encodeURIComponent(`${name} official syllabus`);
  const pdfQuery = encodeURIComponent(`${name} syllabus pdf free`);

  return {
    id: `custom-${slug}`,
    name,
    slug,
    category: "Custom exam",
    description:
      "Limited-coverage fallback workspace with quick discovery links for official syllabus, PDFs, websites, and YouTube resources.",
    coverage: "limited",
    isCustom: true,
    officialLinks: [
      {
        id: `${slug}-official-search`,
        title: "Search official syllabus",
        url: `https://www.google.com/search?q=${officialQuery}`,
        description: "Search for the official exam website and latest syllabus notice.",
        type: "website",
        tags: ["Website", "Official"],
        isOfficial: true,
        isFree: true
      }
    ],
    subjects: [
      {
        id: "exam-overview",
        name: "Exam Discovery",
        summary:
          "Use these links to identify the official syllabus, free notes, and relevant starter classes before building your study plan.",
        topics: [
          { id: "official-syllabus", title: "Find and confirm the official syllabus" },
          { id: "free-notes", title: "Collect subject-wise free notes or PDFs" },
          { id: "video-classes", title: "Shortlist free YouTube classes or playlists" }
        ],
        resources: [
          {
            id: `${slug}-pdf-search`,
            title: "Search free PDF notes",
            url: `https://www.google.com/search?q=${pdfQuery}`,
            description: "Discover publicly accessible PDF notes and syllabus copies.",
            type: "pdf",
            tags: ["PDF", "Notes"],
            isFree: true
          },
          {
            id: `${slug}-youtube-search`,
            title: "Search YouTube classes",
            url: `https://www.youtube.com/results?search_query=${query}+free+classes`,
            description: "Find free lecture playlists and revision videos for this exam.",
            type: "youtube",
            tags: ["YouTube", "Notes"],
            isFree: true
          },
          {
            id: `${slug}-website-search`,
            title: "Search free website articles",
            url: `https://www.google.com/search?q=${query}+study+material+free`,
            description: "Find open website articles and preparation guides.",
            type: "website",
            tags: ["Website", "Practice"],
            isFree: true
          }
        ]
      }
    ]
  };
};

const makeTopicKey = (examId: string, subjectId: string, topicId: string) =>
  `${examId}::${subjectId}::${topicId}`;

export const getTopicKey = makeTopicKey;

export const isTopicCompleted = (
  progress: ProgressState,
  examId: string,
  subjectId: string,
  topicId: string
) => Boolean(progress.completedTopicIds[makeTopicKey(examId, subjectId, topicId)]);

export const getSubjectCompletion = (
  progress: ProgressState,
  examId: string,
  subject: Subject
) => {
  const completed = subject.topics.filter((topic) =>
    isTopicCompleted(progress, examId, subject.id, topic.id)
  ).length;
  const total = subject.topics.length || 1;

  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100)
  };
};

export const getExamCompletion = (progress: ProgressState, exam: Exam) => {
  const total = exam.subjects.reduce((sum, subject) => sum + subject.topics.length, 0);
  const completed = exam.subjects.reduce(
    (sum, subject) => sum + getSubjectCompletion(progress, exam.id, subject).completed,
    0
  );

  return {
    total,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100)
  };
};

export const getRecentSubjectFocus = (progress: ProgressState, examId: string) => {
  const entries = Object.entries(progress.activityByDate)
    .filter(([, value]) => value.examIds.includes(examId))
    .sort(([dateA], [dateB]) => (dateA > dateB ? -1 : 1));

  const seen = new Set<string>();
  const orderedSubjects: string[] = [];

  entries.forEach(([, value]) => {
    value.subjectIds.forEach((subjectId) => {
      if (!seen.has(subjectId)) {
        seen.add(subjectId);
        orderedSubjects.push(subjectId);
      }
    });
  });

  return orderedSubjects;
};

export const getDailyPlan = (progress: ProgressState, exam: Exam): DailyPlan => {
  const recentFocus = getRecentSubjectFocus(progress, exam.id);
  const subjectOrder = [...exam.subjects].sort((left, right) => {
    const leftIndex = recentFocus.indexOf(left.id);
    const rightIndex = recentFocus.indexOf(right.id);

    if (leftIndex === -1 && rightIndex === -1) return 0;
    if (leftIndex === -1) return 1;
    if (rightIndex === -1) return -1;
    return leftIndex - rightIndex;
  });

  const suggestedTopicIds: string[] = [];

  subjectOrder.forEach((subject) => {
    subject.topics.forEach((topic) => {
      if (
        suggestedTopicIds.length < 5 &&
        !isTopicCompleted(progress, exam.id, subject.id, topic.id)
      ) {
        suggestedTopicIds.push(makeTopicKey(exam.id, subject.id, topic.id));
      }
    });
  });

  return {
    date: todayKey(),
    examId: exam.id,
    suggestedTopicIds,
    completionSummary:
      suggestedTopicIds.length > 0
        ? `Focus on ${suggestedTopicIds.length} pending topics today, starting with your most recent active subjects.`
        : "Everything in this exam workspace is marked complete. Use today for revision or practice."
  };
};

const dateDiffInDays = (left: string, right: string) => {
  const leftDate = new Date(`${left}T00:00:00`);
  const rightDate = new Date(`${right}T00:00:00`);
  return Math.round((leftDate.getTime() - rightDate.getTime()) / 86400000);
};

export const getStreakStats = (
  progress: ProgressState,
  examId?: string
): StreakStats => {
  const activeDates = Object.entries(progress.activityByDate)
    .filter(([, entry]) => {
      if (entry.topicIds.length === 0) return false;
      if (!examId) return true;
      return entry.examIds.includes(examId);
    })
    .map(([date]) => date)
    .sort();

  if (activeDates.length === 0) {
    return { current: 0, best: 0 };
  }

  let best = 1;
  let running = 1;

  for (let index = 1; index < activeDates.length; index += 1) {
    if (dateDiffInDays(activeDates[index], activeDates[index - 1]) === 1) {
      running += 1;
      best = Math.max(best, running);
    } else if (activeDates[index] !== activeDates[index - 1]) {
      running = 1;
    }
  }

  let current = 0;
  const today = todayKey();
  let cursor = today;

  for (let index = activeDates.length - 1; index >= 0; index -= 1) {
    const date = activeDates[index];
    const diff = dateDiffInDays(cursor, date);

    if (diff === 0 || diff === 1) {
      current += 1;
      cursor = date;
      continue;
    }

    break;
  }

  if (dateDiffInDays(today, activeDates[activeDates.length - 1]) > 1) {
    current = 0;
  }

  return {
    current,
    best,
    lastActiveDate: activeDates[activeDates.length - 1]
  };
};

export const getTopicByKey = (exam: Exam, topicKey: string) => {
  const [, subjectId, topicId] = topicKey.split("::");
  const subject = exam.subjects.find((item) => item.id === subjectId);
  const topic = subject?.topics.find((item) => item.id === topicId);

  return { subject, topic };
};

export const getCoverageLabel = (coverage: Coverage) => {
  if (coverage === "full") return "Full coverage";
  if (coverage === "starter") return "Starter coverage";
  return "Limited coverage";
};

export const flattenTopics = (exam: Exam): Array<{ subject: Subject; topic: Topic }> =>
  exam.subjects.flatMap((subject) => subject.topics.map((topic) => ({ subject, topic })));
