"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useAppStore } from "@/components/app-providers";
import { getAllExams } from "@/lib/exam-utils";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const { progress } = useAppStore();
  const selectedExam = useMemo(
    () => getAllExams(progress.customExams).find((exam) => exam.id === progress.selectedExamId),
    [progress.customExams, progress.selectedExamId]
  );

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand-lockup">
          <div className="brand-mark">PF</div>
          <div className="brand-copy">
            <strong>PrepFlow</strong>
            <span>Minimal government exam prep</span>
          </div>
        </Link>

        <div className="header-actions">
          <Link href="/alphabet" className="nav-link">
            Alphabet
          </Link>
          <Link href="/exams" className="nav-link">
            Exams
          </Link>
          <Link
            href={selectedExam ? `/exams/${selectedExam.slug}` : "/exams/rrb-je-electronics"}
            className="nav-link"
          >
            Open dashboard
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
