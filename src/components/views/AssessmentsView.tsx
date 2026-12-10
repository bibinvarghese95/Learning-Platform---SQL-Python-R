import React, { useState } from 'react';
import { ASSESSMENTS } from '../../data/practiceAndPrep';

interface AssessmentsViewProps {
  onAssessmentComplete: (id: string, title: string, pct: number) => void;
}

export const AssessmentsView: React.FC<AssessmentsViewProps> = ({
  onAssessmentComplete
}) => {
  const [activeId, setActiveId] = useState<string>(ASSESSMENTS[0].id);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedScore, setSubmittedScore] = useState<{
    correct: number;
    total: number;
    pct: number;
  } | null>(null);

  const assess = ASSESSMENTS.find(a => a.id === activeId) || ASSESSMENTS[0];

  const handleSelectAssessment = (id: string) => {
    setActiveId(id);
    setAnswers({});
    setSubmittedScore(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let correct = 0;
    assess.questions.forEach((q, qi) => {
      if (answers[qi] === q.ans) correct++;
    });
    const pct = Math.round((correct / assess.questions.length) * 100);
    setSubmittedScore({ correct, total: assess.questions.length, pct });
    onAssessmentComplete(assess.id, assess.title, pct);
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">
          Assessments &amp; Mastery Checks
        </h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Daily, Weekly, and Final assessments with instant scoring, detailed explanations, and
          weak-topic tracking.
        </p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {ASSESSMENTS.map(a => (
          <button
            key={a.id}
            type="button"
            onClick={() => handleSelectAssessment(a.id)}
            className={`px-3 py-1.5 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              a.id === assess.id
                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-transparent'
                : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
            }`}
          >
            {a.title} ({a.durationMin}m)
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4"
      >
        {assess.questions.map((q, qi) => {
          const isSubmitted = submittedScore !== null;
          const isRight = answers[qi] === q.ans;
          return (
            <div
              key={`${assess.id}-q-${qi}`}
              className="p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant"
            >
              <div className="text-[12px] font-semibold text-accent mb-1">
                {q.topic} · {q.type === 'predict' ? 'Output Prediction' : 'Multiple Choice'}
              </div>
              <div className="font-title text-[15px] font-semibold mb-2">
                {qi + 1}. {q.q}
              </div>
              <div className="flex flex-col gap-1.5">
                {q.opts.map((opt, oi) => (
                  <label
                    key={oi}
                    className="flex items-center gap-2.5 p-2.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant cursor-pointer hover:border-accent"
                  >
                    <input
                      type="radio"
                      name={`q_${assess.id}_${qi}`}
                      checked={answers[qi] === oi}
                      onChange={() => setAnswers(prev => ({ ...prev, [qi]: oi }))}
                      className="text-accent focus:ring-accent"
                    />
                    <span className="text-[13px]">{opt}</span>
                  </label>
                ))}
              </div>
              {isSubmitted && (
                <div
                  className={`mt-2.5 p-2.5 rounded-sm text-[13px] ${
                    isRight
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {isRight ? 'Correct! ' : 'Incorrect. '}
                  {q.exp}
                </div>
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-headline text-[18px] font-semibold tabular-nums">
            {submittedScore
              ? `Score: ${submittedScore.correct} / ${submittedScore.total} (${submittedScore.pct}%)`
              : ''}
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            Submit Assessment
          </button>
        </div>
      </form>
    </div>
  );
};
