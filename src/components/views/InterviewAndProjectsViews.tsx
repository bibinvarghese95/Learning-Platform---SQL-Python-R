import React, { useState } from 'react';
import { BUSINESS_PROJECTS, INTERVIEW_QUESTIONS } from '../../data/practiceAndPrep';

export const InterviewPrepView: React.FC = () => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">
          Interview Preparation Centre
        </h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Targeted preparation for Senior Data Analyst, Power BI Developer, and BI Consultant
          roles. Attempt each question before revealing the model answer.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {INTERVIEW_QUESTIONS.map(iq => (
          <article
            key={iq.id}
            className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {iq.role}
              </span>
              <span className="font-mono text-[12px] text-accent font-medium">{iq.lang}</span>
            </div>
            <h2 className="font-title text-[15px] font-semibold">{iq.q}</h2>
            <textarea
              rows={2}
              value={drafts[iq.id] || ''}
              onChange={e => setDrafts(prev => ({ ...prev, [iq.id]: e.target.value }))}
              placeholder="Draft your own answer here before revealing..."
              className="w-full p-2.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-[13px] focus:outline-none focus:border-accent"
            />
            <div>
              <button
                type="button"
                onClick={() =>
                  setRevealed(prev => ({ ...prev, [iq.id]: !prev[iq.id] }))
                }
                className="px-3 py-1.5 rounded-sm bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary text-[12px] font-medium hover:opacity-90 whitespace-nowrap cursor-pointer"
              >
                {revealed[iq.id] ? 'Hide Model Answer' : 'Reveal Model Answer'}
              </button>
            </div>
            {revealed[iq.id] && (
              <div className="p-3 rounded-sm bg-success-container text-on-success-container text-[13px]">
                <strong>Model Answer:</strong> {iq.answer}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export const ProjectsView: React.FC = () => {
  const [openSql, setOpenSql] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">
          End-to-End Business Projects
        </h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          8 real-world analytics projects combining SQL, Python, R, and Power BI.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {BUSINESS_PROJECTS.map(pr => (
          <article
            key={pr.id}
            className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="font-semibold text-accent">{pr.tools}</span>
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {pr.dataset}
                </span>
              </div>
              <h2 className="font-title text-[15px] font-semibold">{pr.title}</h2>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {pr.problem}
              </p>
              <ul className="list-disc pl-4 text-[13px] mt-1 space-y-0.5">
                {pr.deliverables.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSql(prev => ({ ...prev, [pr.id]: !prev[pr.id] }))
                }
                className="px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium hover:opacity-90 whitespace-nowrap cursor-pointer"
              >
                {openSql[pr.id] ? 'Hide Reference SQL' : 'Toggle Reference SQL'}
              </button>
              {openSql[pr.id] && (
                <pre className="mt-2.5 p-2.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] overflow-x-auto whitespace-pre-wrap">
                  {pr.solution}
                </pre>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
