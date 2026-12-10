import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EXERCISE_BANK } from '../../data/practiceAndPrep';
import { AppState, CodeLanguage } from '../../types/datalab';
import { CodeRunnerIDE } from '../CodeRunnerIDE';

interface PracticeCentreViewProps {
  state: AppState;
  onRunRecorded: (lang: CodeLanguage, code: string) => void;
  onExercisePassed: (id: string) => void;
  onExerciseMistake: (id: string) => void;
  onToast: (msg: string) => void;
}

export const PracticeCentreView: React.FC<PracticeCentreViewProps> = ({
  state,
  onRunRecorded,
  onExercisePassed,
  onExerciseMistake,
  onToast
}) => {
  const [langFilter, setLangFilter] = useState<CodeLanguage>('sql');
  const [diffFilter, setDiffFilter] = useState<string>('All');
  const [selectedExId, setSelectedExId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      EXERCISE_BANK.filter(
        e => e.lang === langFilter && (diffFilter === 'All' || e.difficulty === diffFilter)
      ),
    [langFilter, diffFilter]
  );

  const ex = filtered.find(e => e.id === selectedExId) || filtered[0];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[22px] font-semibold">
            Practice Centre (180 Coding Exercises)
          </h1>
          <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            60 SQL, 60 Python, and 60 R challenges validated by actual execution output.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
            {(['sql', 'python', 'r'] as CodeLanguage[]).map(l => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLangFilter(l);
                  setSelectedExId(null);
                }}
                className={`px-3 py-1 rounded-sm text-[12px] font-medium uppercase whitespace-nowrap cursor-pointer ${
                  langFilter === l
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by difficulty"
            value={diffFilter}
            onChange={e => {
              setDiffFilter(e.target.value);
              setSelectedExId(null);
            }}
            className="px-3 py-1.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-medium"
          >
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map(d => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 max-h-[75vh] overflow-y-auto flex flex-col gap-1.5 pr-1">
          {filtered.map(item => {
            const passed = state.completedExercises[item.id]?.passed;
            const active = item.id === ex.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedExId(item.id)}
                className={`p-2.5 rounded-sm border text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  active
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-transparent'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[12px] font-medium truncate">{item.title}</div>
                  <div className="text-[12px] opacity-80">{item.difficulty}</div>
                </div>
                {passed && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${active ? 'text-current' : 'text-success'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="text-[12px] font-semibold text-accent mb-1">{ex.difficulty}</div>
            <h2 className="font-headline text-[18px] font-semibold">{ex.title}</h2>
            <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              {ex.prompt}
            </p>
          </div>

          <CodeRunnerIDE
            lang={ex.lang}
            starterCode={ex.starter}
            solutionCode={ex.solution}
            exerciseId={ex.id}
            hint={ex.hint}
            onRunRecorded={onRunRecorded}
            onExercisePassed={onExercisePassed}
            onExerciseMistake={onExerciseMistake}
            onToast={onToast}
          />
        </div>
      </div>
    </div>
  );
};
