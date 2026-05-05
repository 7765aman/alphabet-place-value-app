"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/components/app-providers";
import { getAllExams, getCoverageLabel } from "@/lib/exam-utils";

export function ExamSelection() {
  const [query, setQuery] = useState("");
  const [customExamName, setCustomExamName] = useState("");
  const router = useRouter();
  const { progress, createCustomExam, selectExam } = useAppStore();

  const exams = useMemo(
    () =>
      getAllExams(progress.customExams).filter((exam) => {
        const term = query.trim().toLowerCase();
        if (!term) return true;
        return (
          exam.name.toLowerCase().includes(term) ||
          exam.category.toLowerCase().includes(term)
        );
      }),
    [progress.customExams, query]
  );

  return (
    <div className="page-stack">
      <section className="workspace-shell search-panel">
        <div>
          <div className="eyebrow">Exam selection</div>
          <h1>Select your target exam</h1>
          <p className="summary-copy">
            Start with a curated launch exam or create a limited-coverage custom
            workspace for anything not yet fully supported.
          </p>
        </div>

        <div className="filter-row">
          <input
            className="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by exam name or category"
            aria-label="Search exams"
          />
        </div>

        <div className="inline-form">
          <input
            className="custom-exam-input"
            value={customExamName}
            onChange={(event) => setCustomExamName(event.target.value)}
            placeholder="Add an unsupported exam for quick discovery"
            aria-label="Custom exam name"
          />
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              const trimmed = customExamName.trim();
              if (!trimmed) return;
              const exam = createCustomExam(trimmed);
              selectExam(exam.id);
              setCustomExamName("");
              router.push(`/exams/${exam.slug}`);
            }}
          >
            Create quick shell
          </button>
        </div>
      </section>

      <section className="card-grid">
        {exams.map((exam) => (
          <Link
            key={exam.id}
            href={`/exams/${exam.slug}`}
            className="exam-card"
            onClick={() => selectExam(exam.id)}
          >
            <span className={`pill pill-${exam.coverage}`}>{getCoverageLabel(exam.coverage)}</span>
            <h3>{exam.name}</h3>
            <p>{exam.description}</p>
            <div className="meta-row">
              <span>{exam.category}</span>
              <span>{exam.subjects.length} subjects</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
