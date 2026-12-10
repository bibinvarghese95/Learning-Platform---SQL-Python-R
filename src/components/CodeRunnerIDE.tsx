import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Play } from 'lucide-react';
import { normalizeResultSignature, runCode } from '../engines/codeRunner';
import { CodeLanguage, RunResult } from '../types/datalab';
import { ResultTable } from './ResultTable';

interface CodeRunnerIDEProps {
  lang: CodeLanguage;
  starterCode: string;
  solutionCode?: string;
  exerciseId?: string;
  hint?: string;
  onRunRecorded?: (lang: CodeLanguage, code: string) => void;
  onExercisePassed?: (exerciseId: string) => void;
  onExerciseMistake?: (exerciseId: string) => void;
  onToast?: (msg: string) => void;
}

export const CodeRunnerIDE: React.FC<CodeRunnerIDEProps> = ({
  lang,
  starterCode,
  solutionCode,
  exerciseId,
  hint,
  onRunRecorded,
  onExercisePassed,
  onExerciseMistake,
  onToast
}) => {
  const [code, setCode] = useState(starterCode || '');
  const [running, setRunning] = useState(false);
  const [runningMode, setRunningMode] = useState<'run' | 'check' | null>(null);
  const [result, setResult] = useState<RunResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [verdict, setVerdict] = useState<{
    status: 'pass' | 'fail' | 'error';
    text: string;
  } | null>(null);

  const gutterRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    setCode(starterCode || '');
    setResult(null);
    setShowHint(false);
    setVerdict(null);
  }, [starterCode, exerciseId, lang]);

  const engineLabel =
    lang === 'sql'
      ? 'SQLite 3.x (SQL.js Wasm)'
      : lang === 'python'
        ? 'Python 3.12 + Pandas (Pyodide)'
        : 'R 4.x (WebR Wasm)';

  const trackLabelClass =
    lang === 'sql'
      ? 'bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container'
      : lang === 'python'
        ? 'bg-warning-container text-on-warning-container'
        : 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container';

  const lineCount = Math.max(7, code.split('\n').length);
  const lineNums = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.substring(0, start) + '  ' + code.substring(end);
      setCode(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const handleRun = async () => {
    setRunning(true);
    setRunningMode('run');
    setVerdict(null);
    onRunRecorded?.(lang, code);
    const res = await runCode(lang, code);
    setResult(res);
    setRunning(false);
    setRunningMode(null);
  };

  const handleCheck = async () => {
    if (!solutionCode) return;
    setRunning(true);
    setRunningMode('check');
    const userRes = await runCode(lang, code);
    const refRes = await runCode(lang, solutionCode);
    setResult(userRes);

    if (!userRes.ok) {
      setVerdict({
        status: 'error',
        text: 'Not passed yet — fix the execution error first.'
      });
    } else {
      const uSig = normalizeResultSignature(userRes);
      const rSig = normalizeResultSignature(refRes);
      if (uSig && rSig && uSig === rSig) {
        setVerdict({
          status: 'pass',
          text: 'Passed! Your output matches the expected analytical result.'
        });
        if (exerciseId) onExercisePassed?.(exerciseId);
      } else {
        setVerdict({
          status: 'fail',
          text: 'Output differs from expected result. Compare your columns, filters, or sorting.'
        });
        if (exerciseId) onExerciseMistake?.(exerciseId);
      }
    }
    setRunning(false);
    setRunningMode(null);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    onToast?.('Code copied to clipboard');
  };

  const handleLoadSolution = () => {
    if (!solutionCode) return;
    setCode(solutionCode);
    onToast?.('Reference solution loaded into editor');
  };

  const handleReset = () => {
    setCode(starterCode || '');
    setVerdict(null);
    setShowHint(false);
  };

  const handleClear = () => {
    setResult(null);
    setVerdict(null);
  };

  return (
    <div className="rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low overflow-hidden shadow-sm">
      <div className="px-4 py-2.5 bg-light-surface-container/70 dark:bg-dark-surface-container/70 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full ${trackLabelClass} text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap`}
          >
            {lang}
          </span>
          <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {engineLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={running}
            onClick={handleRun}
            className="liquid-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>{runningMode === 'run' ? 'Running...' : 'Run Code'}</span>
          </button>

          {solutionCode && (
            <button
              type="button"
              disabled={running}
              onClick={handleCheck}
              className="liquid-press inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary text-[13px] font-medium hover:opacity-90 disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{runningMode === 'check' ? 'Checking...' : 'Check Answer'}</span>
            </button>
          )}

          {hint && (
            <button
              type="button"
              onClick={() => setShowHint(v => !v)}
              className="liquid-press px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[12px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container whitespace-nowrap cursor-pointer"
            >
              Hint
            </button>
          )}

          {solutionCode && (
            <button
              type="button"
              onClick={handleLoadSolution}
              className="liquid-press px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[12px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container whitespace-nowrap cursor-pointer"
            >
              Solution
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="liquid-press px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[12px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container whitespace-nowrap cursor-pointer"
          >
            Copy
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="liquid-press px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[12px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container whitespace-nowrap cursor-pointer"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="liquid-press px-2.5 py-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[12px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container whitespace-nowrap cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface overflow-hidden">
          <pre
            ref={gutterRef}
            aria-hidden="true"
            className="select-none py-3 px-2.5 text-right font-mono text-[13px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container/50 dark:bg-dark-surface-container/50 border-r border-light-outline-variant/60 dark:border-dark-outline-variant/60 min-w-[2.5rem] overflow-hidden"
          >
            {lineNums}
          </pre>
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            rows={Math.min(14, Math.max(7, lineCount))}
            spellCheck={false}
            aria-label={`${lang.toUpperCase()} code editor`}
            className="code-editor-area flex-1 py-3 px-3 bg-transparent border-0 font-mono text-[13px] leading-[20px] text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:ring-0"
          />
        </div>

        {showHint && hint && (
          <div className="mt-2.5 p-3 rounded-sm bg-warning-container text-on-warning-container text-[13px]">
            Hint: {hint}
          </div>
        )}

        {verdict && (
          <div
            className={`mt-2.5 p-3 rounded-sm text-[13px] font-medium ${
              verdict.status === 'pass'
                ? 'bg-success-container text-on-success-container'
                : verdict.status === 'error'
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-warning-container text-on-warning-container'
            }`}
          >
            {verdict.text}
          </div>
        )}

        <div className="mt-2.5">
          {running && (
            <div className="text-[13px] text-light-secondary dark:text-dark-secondary">
              {runningMode === 'check'
                ? 'Validating output against reference solution...'
                : `Executing ${lang.toUpperCase()}...`}
            </div>
          )}

          {!running && !result && (
            <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Output will appear here after execution.
            </div>
          )}

          {!running && result && !result.ok && (
            <div className="p-3 rounded-sm bg-error-container text-on-error-container font-mono text-[12px]">
              <div className="font-sans text-[13px] font-semibold mb-1">Execution Error</div>
              <pre className="whitespace-pre-wrap">{result.error}</pre>
              {result.explanation && (
                <div className="mt-2 font-sans text-[13px]">{result.explanation}</div>
              )}
            </div>
          )}

          {!running && result && result.ok && (
            <div>
              <div className="font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap bg-light-surface dark:bg-dark-surface p-3 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant">
                {result.stdout}
              </div>
              <ResultTable columns={result.columns} rows={result.rows} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
