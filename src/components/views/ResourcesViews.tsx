import React, { useState } from 'react';
import { PYTHON_TOPICS, R_TOPICS, SQL_TOPICS } from '../../data/curriculum';
import { CHEAT_SHEETS, FLASHCARDS } from '../../data/practiceAndPrep';
import { getProgressStats } from '../../state/storage';
import { AppState, ThemeMode } from '../../types/datalab';

export const CheatSheetsView: React.FC = () => (
  <div className="flex flex-col gap-6">
    <h1 className="font-headline text-[22px] font-semibold">Quick-Reference Cheat Sheets</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {CHEAT_SHEETS.map(sheet => (
        <article
          key={sheet.title}
          className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant"
        >
          <h2 className="font-title text-[15px] font-semibold mb-2">{sheet.title}</h2>
          <pre className="p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] whitespace-pre-wrap">
            {sheet.code}
          </pre>
        </article>
      ))}
    </div>
  </div>
);

interface FlashcardsViewProps {
  state: AppState;
  onRateCard: (id: string, status: 'review' | 'mastered') => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ state, onRateCard }) => {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">Spaced-Repetition Flashcards</h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Click any card to reveal the answer and mark your recall status.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FLASHCARDS.map(fc => {
          const st = state.flashcardStatus[fc.id];
          const isFlipped = !!flipped[fc.id];
          return (
            <article
              key={fc.id}
              className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2 text-[12px]">
                  <span className="font-semibold text-accent">{fc.lang}</span>
                  {st && (
                    <span
                      className={`font-medium capitalize ${
                        st === 'mastered' ? 'text-success' : 'text-on-warning-container'
                      }`}
                    >
                      {st}
                    </span>
                  )}
                </div>
                <h2 className="font-title text-[15px] font-semibold">{fc.front}</h2>
                {isFlipped && (
                  <p className="mt-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {fc.back}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setFlipped(prev => ({ ...prev, [fc.id]: !prev[fc.id] }))}
                  className="px-2.5 py-1 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-medium hover:border-accent cursor-pointer"
                >
                  {isFlipped ? 'Hide' : 'Flip'}
                </button>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => onRateCard(fc.id, 'review')}
                    className="px-2.5 py-1 rounded-sm bg-warning-container text-on-warning-container text-[12px] font-medium cursor-pointer"
                  >
                    Review
                  </button>
                  <button
                    type="button"
                    onClick={() => onRateCard(fc.id, 'mastered')}
                    className="px-2.5 py-1 rounded-sm bg-success-container text-on-success-container text-[12px] font-medium cursor-pointer"
                  >
                    Mastered
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

interface NotesViewProps {
  initialText: string;
  onSaveNotes: (text: string) => void;
}

export const NotesView: React.FC<NotesViewProps> = ({ initialText, onSaveNotes }) => {
  const [text, setText] = useState(initialText);

  return (
    <div className="flex flex-col gap-4 max-w-4xl">
      <h1 className="font-headline text-[22px] font-semibold">My Personal Study Notes</h1>
      <textarea
        rows={12}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write your SQL, Python, R, and interview study notes here..."
        className="w-full p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:outline-none focus:border-accent"
      />
      <div>
        <button
          type="button"
          onClick={() => onSaveNotes(text)}
          className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 cursor-pointer"
        >
          Save Notes
        </button>
      </div>
    </div>
  );
};

interface BookmarksViewProps {
  state: AppState;
  onOpenLesson: (lessonId: string) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({ state, onOpenLesson }) => {
  const allLessons = [...SQL_TOPICS, ...PYTHON_TOPICS, ...R_TOPICS];
  const items = allLessons.filter(l => state.bookmarks.includes(l.id));

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-headline text-[22px] font-semibold">
        Bookmarked Lessons ({items.length})
      </h1>
      {items.length === 0 ? (
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          No lessons bookmarked yet. Click Bookmark inside any SQL, Python, or R lesson.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(l => (
            <div
              key={l.id}
              className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-title text-[15px] font-semibold">{l.title}</div>
                <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {l.level} · {l.mins}m
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenLesson(l.id)}
                className="px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium cursor-pointer"
              >
                Open
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface AnalyticsViewProps {
  state: AppState;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ state }) => {
  const s = getProgressStats(state);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline text-[22px] font-semibold">Learning Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Lessons Completed
          </div>
          <div className="font-headline text-[22px] font-semibold tabular-nums mt-1">
            {s.doneLessons} / {s.totalLessons}
          </div>
        </div>
        <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Exercises Solved
          </div>
          <div className="font-headline text-[22px] font-semibold tabular-nums mt-1">
            {s.exDone} / {s.exTotal}
          </div>
        </div>
        <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Recorded Mistakes to Review
          </div>
          <div className="font-headline text-[22px] font-semibold tabular-nums mt-1">
            {state.mistakes.length}
          </div>
        </div>
      </div>

      <div className="p-5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
        <h2 className="font-title text-[15px] font-semibold">Track Completion Breakdown</h2>
        {[
          { label: 'SQL Academy', pct: s.sqlPct, done: s.sqlDone, total: s.sqlTotal, bar: 'bg-track-sql' },
          { label: 'Python Academy', pct: s.pyPct, done: s.pyDone, total: s.pyTotal, bar: 'bg-track-python' },
          { label: 'R Academy', pct: s.rPct, done: s.rDone, total: s.rTotal, bar: 'bg-track-r' }
        ].map(row => (
          <div key={row.label} className="flex flex-col gap-1">
            <div className="flex justify-between text-[13px]">
              <span className="font-medium">{row.label}</span>
              <span className="font-mono text-[12px] tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {row.done}/{row.total} ({row.pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
              <div className={`h-full rounded-full ${row.bar}`} style={{ width: `${row.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      {state.mistakes.length > 0 && (
        <div className="p-5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <h2 className="font-title text-[15px] font-semibold mb-2">Recent Mistakes Log</h2>
          <ul className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 text-[13px]">
            {state.mistakes.slice(0, 10).map((m, idx) => (
              <li key={idx} className="py-1.5 flex justify-between">
                <span className="font-mono">{m.id}</span>
                <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {m.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

interface SettingsViewProps {
  state: AppState;
  onSetAppearance: (mode: ThemeMode) => void;
  onSavePreferences: (time: string, pace: string) => void;
  onExportProgress: () => void;
  onImportProgress: (file: File) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  state,
  onSetAppearance,
  onSavePreferences,
  onExportProgress,
  onImportProgress,
  onResetProgress
}) => {
  const [time, setTime] = useState(state.settings.preferredTime);
  const [pace, setPace] = useState(state.settings.pace);

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">
          Platform &amp; Schedule Settings
        </h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Progress is saved locally in your browser. Use Export/Import JSON to back up or move your
          progress.
        </p>
      </header>

      <section className="p-6 rounded-md liquid-glass flex flex-col gap-4">
        <h2 className="font-title text-[15px] font-semibold">Appearance &amp; Study Preferences</h2>
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-medium">Appearance Mode</span>
          <div className="inline-flex p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container w-fit">
            {(
              [
                ['light', 'Light'],
                ['dark', 'Dark'],
                ['auto', 'Automatic']
              ] as Array<[ThemeMode, string]>
            ).map(([val, lbl]) => (
              <button
                key={val}
                type="button"
                onClick={() => onSetAppearance(val)}
                className={`liquid-press px-4 py-1.5 rounded-full text-[12px] font-medium cursor-pointer ${
                  state.settings.theme === val
                    ? 'bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-medium">Preferred Study Time (UAE GST)</span>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              className="px-3 py-2 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px]"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-medium">Learning Pace</span>
            <select
              value={pace}
              onChange={e => setPace(e.target.value)}
              className="px-3 py-2 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
            >
              {['Standard (12 Weeks)', 'Accelerated (8 Weeks)', 'Flexible (16 Weeks)'].map(p => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <button
            type="button"
            onClick={() => onSavePreferences(time, pace)}
            className="liquid-press px-4 py-2 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[13px] font-medium cursor-pointer"
          >
            Save Preferences
          </button>
        </div>
      </section>

      <section className="p-6 rounded-md liquid-glass flex flex-col gap-4">
        <h2 className="font-title text-[15px] font-semibold">Progress Backup (Export / Import)</h2>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onExportProgress}
            className="liquid-press px-4 py-2 rounded-full bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary text-[13px] font-medium cursor-pointer"
          >
            Export Progress JSON
          </button>
          <label className="liquid-press px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[13px] font-medium cursor-pointer">
            <span>Import Progress JSON</span>
            <input
              type="file"
              accept=".json"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) onImportProgress(file);
                e.target.value = '';
              }}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={onResetProgress}
            className="liquid-press px-4 py-2 rounded-full bg-error text-on-error text-[13px] font-medium cursor-pointer"
          >
            Reset All Progress
          </button>
        </div>
      </section>
    </div>
  );
};
