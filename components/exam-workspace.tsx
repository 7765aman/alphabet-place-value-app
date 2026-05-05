"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useAppStore } from "@/components/app-providers";
import {
  findExamBySlug,
  getCoverageLabel,
  getDailyPlan,
  getExamCompletion,
  getStreakStats,
  getSubjectCompletion,
  getTopicByKey,
  isTopicCompleted
} from "@/lib/exam-utils";
import type { Subject } from "@/lib/types";

type WorkspaceView =
  | "dashboard"
  | "syllabus"
  | "resources"
  | "plan"
  | "progress"
  | "streak";

const navItems: Array<{ view: WorkspaceView; label: string; path: string }> = [
  { view: "dashboard", label: "Dashboard", path: "" },
  { view: "syllabus", label: "Syllabus", path: "/syllabus" },
  { view: "resources", label: "Resources", path: "/resources" },
  { view: "plan", label: "Daily Plan", path: "/plan" },
  { view: "progress", label: "Progress", path: "/progress" },
  { view: "streak", label: "Streak", path: "/streak" }
];

export function ExamWorkspace({
  slug,
  view
}: {
  slug: string;
  view: WorkspaceView;
}) {
  const { progress, hydrated, selectExam, toggleTopic } = useAppStore();
  const exam = findExamBySlug(slug, progress.customExams);
  const examId = exam?.id;

  useEffect(() => {
    if (examId && progress.selectedExamId !== examId) {
      selectExam(examId);
    }
  }, [examId, progress.selectedExamId, selectExam]);

  if (!hydrated) {
    return <section className="empty-card">Loading your exam workspace...</section>;
  }

  if (!exam) {
    return (
      <section className="empty-card">
        <div className="eyebrow">Exam not found</div>
        <h2>This workspace does not exist yet.</h2>
        <p className="summary-copy">
          Use the exam selection page to pick a supported exam or create a
          custom limited-coverage shell.
        </p>
        <div className="hero-actions">
          <Link href="/exams" className="button button-primary">
            Go to exam selection
          </Link>
        </div>
      </section>
    );
  }

  const examCompletion = getExamCompletion(progress, exam);
  const streak = getStreakStats(progress, exam.id);
  const dailyPlan = getDailyPlan(progress, exam);
  const pendingCount = examCompletion.total - examCompletion.completed;

  return (
    <div className="page-stack">
      <section className="workspace-shell">
        <div className="workspace-hero">
          <div className="eyebrow">{exam.category}</div>
          <h1>{exam.name}</h1>
          <p>{exam.description}</p>
          <div className="meta-row">
            <span>{getCoverageLabel(exam.coverage)}</span>
            <span>{exam.subjects.length} subjects</span>
            <span>{pendingCount} topics left</span>
          </div>
        </div>

        {exam.coverage === "limited" ? (
          <div className="tracker-row">
            <strong>Limited coverage mode</strong>
            <p className="muted-copy">
              This exam shell is designed for quick discovery. Confirm the
              official syllabus first, then add your own study routine using the
              tracker below.
            </p>
          </div>
        ) : null}

        <div className="workspace-nav">
          {navItems.map((item) => (
            <Link
              key={item.view}
              href={`/exams/${exam.slug}${item.path}`}
              className={`workspace-tab ${item.view === view ? "is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="metric-grid">
          <MetricCard label="Overall progress" value={`${examCompletion.percent}%`} />
          <MetricCard label="Current streak" value={`${streak.current} days`} />
          <MetricCard label="Best streak" value={`${streak.best} days`} />
          <MetricCard label="Today plan" value={`${dailyPlan.suggestedTopicIds.length} topics`} />
        </div>
      </section>

      {view === "dashboard" ? (
        <>
          <section className="surface-card">
            <div className="section-heading">
              <div>
                <div className="eyebrow">Study today</div>
                <h2>Start with the syllabus, then move to resources</h2>
              </div>
            </div>
            <p className="summary-copy">{dailyPlan.completionSummary}</p>
            <div className="page-stack" style={{ marginTop: 18 }}>
              {dailyPlan.suggestedTopicIds.length > 0 ? (
                dailyPlan.suggestedTopicIds.map((topicKey) => {
                  const details = getTopicByKey(exam, topicKey);
                  if (!details.subject || !details.topic) return null;
                  const done = isTopicCompleted(
                    progress,
                    exam.id,
                    details.subject.id,
                    details.topic.id
                  );

                  return (
                    <TopicRow
                      key={topicKey}
                      subjectName={details.subject.name}
                      title={details.topic.title}
                      note={details.topic.note}
                      done={done}
                      onToggle={() =>
                        toggleTopic(exam.id, details.subject!.id, details.topic!.id)
                      }
                    />
                  );
                })
              ) : (
                <div className="empty-card">
                  <h2>Today is open for revision.</h2>
                  <p className="summary-copy">
                    All tracked topics are complete. Revisit weak subjects or
                    solve previous-year questions.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="surface-card">
            <div className="section-heading">
              <div>
                <div className="eyebrow">Subjects</div>
                <h2>Exam-specific progress overview</h2>
              </div>
              <Link href={`/exams/${exam.slug}/progress`} className="text-link">
                Open progress tracker
              </Link>
            </div>
            <div className="subject-grid">
              {exam.subjects.map((subject) => (
                <SubjectCard key={subject.id} examId={exam.id} subject={subject} />
              ))}
            </div>
          </section>
        </>
      ) : null}

      {view === "syllabus" ? (
        <section className="surface-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Syllabus first</div>
              <h2>Break the exam into workable subjects and topics</h2>
            </div>
          </div>
          <div className="page-stack">
            {exam.subjects.map((subject) => (
              <SyllabusBlock key={subject.id} subject={subject} examId={exam.id} />
            ))}
          </div>
        </section>
      ) : null}

      {view === "resources" ? (
        <section className="surface-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Resource library</div>
              <h2>Free links organized by subject and source type</h2>
            </div>
          </div>

          <div className="resource-toolbar">
            {exam.officialLinks.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="button button-subtle"
              >
                {resource.title}
              </a>
            ))}
          </div>

          <div className="page-stack" style={{ marginTop: 18 }}>
            {exam.subjects.map((subject) => (
              <div key={subject.id} className="page-stack">
                <div>
                  <h3>{subject.name}</h3>
                  <p className="summary-copy">{subject.summary}</p>
                </div>
                <div className="resource-grid">
                  {subject.resources.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                      className="resource-card"
                    >
                      <h4>{resource.title}</h4>
                      <p>{resource.description}</p>
                      <div className="tag-row">
                        {resource.tags.map((tag) => (
                          <span key={tag} className={`tag tag-${tag.toLowerCase()}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {view === "plan" ? (
        <section className="surface-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Daily plan</div>
              <h2>Simple and actionable for serious preparation</h2>
            </div>
          </div>
          <p className="summary-copy">{dailyPlan.completionSummary}</p>
          <div className="page-stack" style={{ marginTop: 18 }}>
            {dailyPlan.suggestedTopicIds.map((topicKey, index) => {
              const details = getTopicByKey(exam, topicKey);
              if (!details.subject || !details.topic) return null;

              return (
                <div key={topicKey} className="plan-item">
                  <div className="eyebrow">Task {index + 1}</div>
                  <h3>{details.topic.title}</h3>
                  <div className="tracker-meta">
                    <span>{details.subject.name}</span>
                    <span>
                      {isTopicCompleted(progress, exam.id, details.subject.id, details.topic.id)
                        ? "Completed"
                        : "Pending"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {view === "progress" ? (
        <section className="surface-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Progress tracker</div>
              <h2>Track completion by subject and date</h2>
            </div>
          </div>
          <div className="page-stack">
            {exam.subjects.map((subject) => (
              <div key={subject.id} className="page-stack">
                <SubjectCard examId={exam.id} subject={subject} expanded />
                <div className="topic-checklist">
                  {subject.topics.map((topic) => (
                    <TopicRow
                      key={topic.id}
                      subjectName={subject.name}
                      title={topic.title}
                      note={topic.note}
                      done={isTopicCompleted(progress, exam.id, subject.id, topic.id)}
                      onToggle={() => toggleTopic(exam.id, subject.id, topic.id)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {view === "streak" ? (
        <section className="surface-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Consistency dashboard</div>
              <h2>Stay close to your syllabus every day</h2>
            </div>
          </div>

          <div className="metric-grid">
            <MetricCard label="Current streak" value={`${streak.current} days`} />
            <MetricCard label="Best streak" value={`${streak.best} days`} />
            <MetricCard
              label="Last study date"
              value={streak.lastActiveDate ?? "No activity yet"}
            />
          </div>

          <div className="empty-card">
            <h2>How streaks work</h2>
            <p className="summary-copy">
              A day counts when you complete at least one topic. Miss more than
              one day and the current streak resets, while your best streak
              stays saved.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-card">
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
    </div>
  );
}

function SubjectCard({
  examId,
  subject,
  expanded = false
}: {
  examId: string;
  subject: Subject;
  expanded?: boolean;
}) {
  const { progress } = useAppStore();
  const completion = getSubjectCompletion(progress, examId, subject);
  const resourceCounts = subject.resources.reduce<Record<string, number>>((acc, resource) => {
    acc[resource.type] = (acc[resource.type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <article className="subject-card">
      <div className="subject-meta">
        <span>
          {completion.completed}/{completion.total} topics complete
        </span>
        <span>{completion.percent}% covered</span>
      </div>
      <h3>{subject.name}</h3>
      <p>{subject.summary}</p>
      <div className="progress-rail">
        <div className="progress-fill" style={{ width: `${completion.percent}%` }} />
      </div>
      <div className="subject-meta">
        <span>{resourceCounts.website ?? 0} websites</span>
        <span>{resourceCounts.youtube ?? 0} YouTube</span>
        <span>{resourceCounts.pdf ?? 0} PDFs</span>
      </div>
      {expanded ? (
        <ul className="subject-stats">
          {subject.topics.map((topic) => (
            <li key={topic.id}>{topic.title}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

function SyllabusBlock({ subject, examId }: { subject: Subject; examId: string }) {
  const { progress, toggleTopic } = useAppStore();
  const completion = getSubjectCompletion(progress, examId, subject);

  return (
    <article className="subject-card">
      <div className="section-heading">
        <div>
          <h3>{subject.name}</h3>
          <p className="summary-copy">{subject.summary}</p>
        </div>
        <span className="pill pill-starter">{completion.percent}% complete</span>
      </div>

      <div className="topic-checklist">
        {subject.topics.map((topic) => (
          <TopicRow
            key={topic.id}
            subjectName={subject.name}
            title={topic.title}
            note={topic.note}
            done={isTopicCompleted(progress, examId, subject.id, topic.id)}
            onToggle={() => toggleTopic(examId, subject.id, topic.id)}
          />
        ))}
      </div>
    </article>
  );
}

function TopicRow({
  title,
  note,
  subjectName,
  done,
  onToggle
}: {
  title: string;
  note?: string;
  subjectName: string;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="tracker-row">
      <div className="section-heading">
        <button type="button" className="topic-toggle" onClick={onToggle}>
          <strong>{title}</strong>
          <span>{note ?? `Subject: ${subjectName}`}</span>
        </button>
        <span className={`status-chip ${done ? "status-done" : "status-pending"}`}>
          {done ? "Completed" : "Pending"}
        </span>
      </div>
    </div>
  );
}
