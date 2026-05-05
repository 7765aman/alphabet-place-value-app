"use client";

import { FormEvent, useMemo, useState } from "react";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

type QuestionKind = "normal" | "reverse" | "pair" | "extended";

interface AlphabetRow {
  letter: string;
  normal: number;
  reverse: number;
  pair: string;
}

interface QuizQuestion {
  kind: QuestionKind;
  prompt: string;
  answer: string;
  helper: string;
}

const alphabetRows: AlphabetRow[] = alphabet.map((letter, index) => ({
  letter,
  normal: index + 1,
  reverse: 26 - index,
  pair: alphabet[25 - index]
}));

function letterForExtendedValue(value: number) {
  return alphabet[(value - 1) % alphabet.length];
}

function createQuestion(): QuizQuestion {
  const kinds: QuestionKind[] = ["normal", "reverse", "pair", "extended"];
  const kind = kinds[Math.floor(Math.random() * kinds.length)];
  const row = alphabetRows[Math.floor(Math.random() * alphabetRows.length)];

  if (kind === "normal") {
    return {
      kind,
      prompt: `What is the normal order value of ${row.letter}?`,
      answer: String(row.normal),
      helper: `${row.letter} is number ${row.normal} in A to Z.`
    };
  }

  if (kind === "reverse") {
    return {
      kind,
      prompt: `What is the reverse order value of ${row.letter}?`,
      answer: String(row.reverse),
      helper: `${row.letter} is number ${row.reverse} when Z counts as 1.`
    };
  }

  if (kind === "pair") {
    return {
      kind,
      prompt: `Which letter pairs with ${row.letter} in A-Z reverse matching?`,
      answer: row.pair,
      helper: `${row.letter} pairs with ${row.pair}.`
    };
  }

  const extendedValue = Math.floor(Math.random() * 74) + 27;
  const extendedLetter = letterForExtendedValue(extendedValue);

  return {
    kind,
    prompt: `Beyond Z, which letter is number ${extendedValue}?`,
    answer: extendedLetter,
    helper: `${extendedValue} cycles back to ${extendedLetter}.`
  };
}

function normalizeAnswer(value: string) {
  return value.trim().toUpperCase();
}

export default function AlphabetPage() {
  const [finderValue, setFinderValue] = useState(27);
  const [question, setQuestion] = useState<QuizQuestion>(() => createQuestion());
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const extendedExamples = useMemo(
    () =>
      Array.from({ length: 74 }, (_, index) => {
        const value = index + 27;
        return {
          value,
          letter: letterForExtendedValue(value)
        };
      }),
    []
  );

  const finderLetter = letterForExtendedValue(finderValue);
  const finderCycle = Math.floor((finderValue - 1) / 26) + 1;

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!answer.trim() || feedback) return;

    const isCorrect = normalizeAnswer(answer) === question.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");
    setScore((current) => ({
      correct: current.correct + (isCorrect ? 1 : 0),
      total: current.total + 1
    }));
  }

  function nextQuestion() {
    setQuestion(createQuestion());
    setAnswer("");
    setFeedback(null);
  }

  function resetPractice() {
    setQuestion(createQuestion());
    setAnswer("");
    setFeedback(null);
    setScore({ correct: 0, total: 0 });
  }

  return (
    <div className="page-stack alphabet-page">
      <section className="alphabet-hero">
        <div>
          <div className="eyebrow">Alphabet place value</div>
          <h1>Learn A to Z, Z to A, pairs, and numbers beyond 26.</h1>
          <p>
            Practice normal order, reverse order, opposite pairs, and repeating
            alphabet positions up to 100 in one clean workspace.
          </p>
        </div>
        <div className="alphabet-hero-panel" aria-label="Quick examples">
          <div>
            <span>Normal</span>
            <strong>A = 1</strong>
          </div>
          <div>
            <span>Reverse</span>
            <strong>A = 26</strong>
          </div>
          <div>
            <span>Pair</span>
            <strong>A - Z</strong>
          </div>
          <div>
            <span>Beyond Z</span>
            <strong>27 = A</strong>
          </div>
        </div>
      </section>

      <section className="alphabet-tool-grid">
        <article className="alphabet-panel finder-panel">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Beyond Z</div>
              <h2>Number finder</h2>
            </div>
          </div>
          <label className="number-control">
            <span>Choose a number from 1 to 100</span>
            <input
              min="1"
              max="100"
              type="number"
              value={finderValue}
              onChange={(event) => {
                const value = Number(event.target.value);
                if (Number.isNaN(value)) return;
                setFinderValue(Math.min(100, Math.max(1, value)));
              }}
            />
          </label>
          <div className="finder-result">
            <span>{finderValue}</span>
            <strong>{finderLetter}</strong>
            <p>Cycle {finderCycle} of the alphabet sequence</p>
          </div>
          <input
            aria-label="Number finder slider"
            className="alphabet-slider"
            min="1"
            max="100"
            type="range"
            value={finderValue}
            onChange={(event) => setFinderValue(Number(event.target.value))}
          />
        </article>

        <article className="alphabet-panel quiz-panel">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Practice quiz</div>
              <h2>Mixed drills</h2>
            </div>
            <span className="score-chip">
              {score.correct}/{score.total}
            </span>
          </div>
          <div className={`quiz-kind quiz-kind-${question.kind}`}>
            {question.kind === "normal"
              ? "Normal Order"
              : question.kind === "reverse"
                ? "Reverse Order"
                : question.kind === "pair"
                  ? "Pair"
                  : "Beyond Z"}
          </div>
          <p className="quiz-prompt">{question.prompt}</p>
          <form className="quiz-form" onSubmit={checkAnswer}>
            <input
              aria-label="Quiz answer"
              placeholder="Type answer"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
            />
            <button className="button button-primary" type="submit" disabled={Boolean(feedback)}>
              Check
            </button>
          </form>
          {feedback ? (
            <div className={`answer-feedback answer-${feedback}`}>
              <strong>{feedback === "correct" ? "Correct" : "Not quite"}</strong>
              <span>
                Answer: {question.answer}. {question.helper}
              </span>
            </div>
          ) : null}
          <div className="button-row">
            <button className="button button-subtle" type="button" onClick={nextQuestion}>
              Next question
            </button>
            <button className="button button-subtle" type="button" onClick={resetPractice}>
              Reset practice
            </button>
          </div>
        </article>
      </section>

      <section className="alphabet-panel">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Reference chart</div>
            <h2>Normal Order, Reverse Order, and Pair</h2>
          </div>
        </div>
        <div className="alphabet-chart">
          {alphabetRows.map((row) => (
            <article key={row.letter} className="letter-card">
              <strong>{row.letter}</strong>
              <dl>
                <div>
                  <dt>Normal Order</dt>
                  <dd>{row.normal}</dd>
                </div>
                <div>
                  <dt>Reverse Order</dt>
                  <dd>{row.reverse}</dd>
                </div>
                <div>
                  <dt>Pair</dt>
                  <dd>
                    {row.letter}-{row.pair}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="alphabet-panel">
        <div className="section-heading">
          <div>
            <div className="eyebrow">1 to 100</div>
            <h2>Extended alphabet sequence</h2>
          </div>
        </div>
        <div className="extended-strip">
          {extendedExamples.map((item) => (
            <span key={item.value}>
              {item.value} = {item.letter}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
