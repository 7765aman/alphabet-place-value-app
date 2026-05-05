import Link from "next/link";
import { examCatalog } from "@/lib/exam-data";

const featured = examCatalog.slice(0, 3);

export default function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="eyebrow">Syllabus-first exam prep</div>
        <h1>Study government exams with a cleaner, sharper daily workflow.</h1>
        <p className="hero-copy">
          PrepFlow keeps the focus on what matters: official syllabus, free
          resources, subject progress, and streak-based consistency. RRB JE
          Electronics is fully curated, with starter coverage for the broader
          exam set.
        </p>
        <div className="hero-actions">
          <Link href="/exams" className="button button-primary">
            Start with an exam
          </Link>
          <Link href="/exams/rrb-je-electronics" className="button button-subtle">
            Open RRB JE workspace
          </Link>
        </div>
      </section>

      <section className="section-grid">
        <article className="surface-card">
          <h2>What the app does</h2>
          <ul className="feature-list">
            <li>Shows syllabus before resources</li>
            <li>Groups study links by subject and source type</li>
            <li>Tracks completion by topic, subject, and day</li>
            <li>Builds a simple daily study plan automatically</li>
            <li>Maintains a visible streak to support consistency</li>
          </ul>
        </article>
        <article className="surface-card">
          <h2>Coverage model</h2>
          <ul className="feature-list">
            <li>Deep curation for RRB JE Electronics</li>
            <li>Starter support for UPSC, SSC, RRB NTPC, and IBPS PO</li>
            <li>Limited-coverage fallback for any unsupported exam</li>
            <li>Only free or publicly accessible resources are prioritized</li>
          </ul>
        </article>
      </section>

      <section className="surface-card">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Featured exams</div>
            <h2>Ready-to-use launch set</h2>
          </div>
          <Link href="/exams" className="text-link">
            Browse all exams
          </Link>
        </div>
        <div className="card-grid">
          {featured.map((exam) => (
            <Link key={exam.id} href={`/exams/${exam.slug}`} className="exam-card">
              <span className={`pill pill-${exam.coverage}`}>
                {exam.coverage === "full" ? "Flagship" : "Starter"}
              </span>
              <h3>{exam.name}</h3>
              <p>{exam.description}</p>
              <div className="meta-row">
                <span>{exam.subjects.length} subjects</span>
                <span>{exam.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
