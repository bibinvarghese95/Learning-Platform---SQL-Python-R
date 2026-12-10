import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { CROSS_LANG_PROBLEMS } from '../../data/curriculum';
import { runCode } from '../../engines/codeRunner';
import { CodeLanguage, RunResult } from '../../types/datalab';
import { ResultTable } from '../ResultTable';

interface CrossLanguageViewProps {
  activeIdx: number;
  onSelectProblem: (idx: number) => void;
}

export const CrossLanguageView: React.FC<CrossLanguageViewProps> = ({
  activeIdx,
  onSelectProblem
}) => {
  const safeIdx = activeIdx >= 0 && activeIdx < CROSS_LANG_PROBLEMS.length ? activeIdx : 0;
  const p = CROSS_LANG_PROBLEMS[safeIdx];

  const [outputs, setOutputs] = useState<
    Record<string, { loading: boolean; result?: RunResult }>
  >({});

  const handleRun = async (lang: CodeLanguage, code: string) => {
    const key = `${p.id}-${lang}`;
    setOutputs(prev => ({ ...prev, [key]: { loading: true } }));
    const res = await runCode(lang, code);
    setOutputs(prev => ({ ...prev, [key]: { loading: false, result: res } }));
  };

  const blocks: Array<{ label: string; lang: CodeLanguage; code: string }> = [
    { label: 'SQL (ANSI / SQLite)', lang: 'sql', code: p.sql },
    { label: 'Python (Pandas)', lang: 'python', code: p.python },
    { label: 'R (Base R)', lang: 'r', code: p.r }
  ];

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">
          One Problem, Three Languages (+ Power Query &amp; DAX)
        </h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Compare SQL, Python, R, and Power BI side-by-side on the exact same business problem and
          run them live.
        </p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {CROSS_LANG_PROBLEMS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectProblem(idx)}
            className={`px-3 py-1.5 rounded-sm text-[12px] font-medium border transition-colors cursor-pointer ${
              idx === safeIdx
                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-transparent'
                : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <section className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
        <div>
          <h2 className="font-headline text-[18px] font-semibold">{p.title}</h2>
          <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            {p.businessContext}
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {blocks.map(b => {
            const key = `${p.id}-${b.lang}`;
            const state = outputs[key];
            return (
              <div
                key={b.lang}
                className="p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-[15px] font-semibold">{b.label}</span>
                  <button
                    type="button"
                    disabled={state?.loading}
                    onClick={() => handleRun(b.lang, b.code)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium hover:opacity-90 disabled:opacity-60 whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{state?.loading ? 'Running...' : 'Run'}</span>
                  </button>
                </div>

                <pre className="p-2.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-[12px] overflow-x-auto whitespace-pre-wrap">
                  {b.code}
                </pre>

                <div className="font-mono text-[12px]">
                  {state?.loading && (
                    <span className="text-light-secondary dark:text-dark-secondary">
                      Running...
                    </span>
                  )}
                  {!state?.loading && state?.result && !state.result.ok && (
                    <span className="text-error">{state.result.error}</span>
                  )}
                  {!state?.loading && state?.result && state.result.ok && (
                    <div>
                      <div className="whitespace-pre-wrap">{state.result.stdout}</div>
                      <ResultTable
                        columns={state.result.columns}
                        rows={state.result.rows}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="text-[12px] font-semibold text-accent mb-1">
              DAX Equivalent (Power BI)
            </div>
            <pre className="font-mono text-[12px] whitespace-pre-wrap">{p.dax}</pre>
          </div>
          <div className="p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="text-[12px] font-semibold text-accent mb-1">
              Power Query (M) Equivalent
            </div>
            <pre className="font-mono text-[12px] whitespace-pre-wrap">{p.powerQuery}</pre>
          </div>
        </div>

        <div className="p-3.5 rounded-sm bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container text-[13px]">
          <strong>Methodology &amp; When to Use Which:</strong> {p.comparison}
        </div>
      </section>
    </div>
  );
};
