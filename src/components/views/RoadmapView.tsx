import React from 'react';
import { ROADMAP_WEEKS } from '../../data/practiceAndPrep';
import { AppState, SectionId } from '../../types/datalab';

interface RoadmapViewProps {
  state: AppState;
  onNavigate: (section: SectionId) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ state, onNavigate }) => {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[22px] font-semibold">12-Week Learning Roadmap</h1>
          <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Structured daily schedule at {state.settings.preferredTime} {state.settings.timezone}.
            Saturdays focus on revision, assessments, projects &amp; interview prep.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="px-3.5 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-[13px] font-medium hover:border-accent whitespace-nowrap cursor-pointer"
        >
          Customize Schedule
        </button>
      </header>

      <div className="overflow-x-auto rounded-md border border-light-outline-variant dark:border-dark-outline-variant">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
            <tr>
              <th className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Day
              </th>
              <th className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                SQL
              </th>
              <th className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Python
              </th>
              <th className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                R
              </th>
              <th className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Session Focus
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 bg-light-surface dark:bg-dark-surface">
            {Object.entries(state.settings.schedule).map(([day, cfg]) => (
              <tr key={day}>
                <td className="px-4 py-2.5 text-[13px] font-medium">{day}</td>
                <td className="px-4 py-2.5 font-mono text-[12px] tabular-nums">
                  {cfg.sql ? `${cfg.sql} min` : 'Rest'}
                </td>
                <td className="px-4 py-2.5 font-mono text-[12px] tabular-nums">
                  {cfg.python ? `${cfg.python} min` : 'Rest'}
                </td>
                <td className="px-4 py-2.5 font-mono text-[12px] tabular-nums">
                  {cfg.r ? `${cfg.r} min` : 'Rest'}
                </td>
                <td className="px-4 py-2.5 text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {cfg.focus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ROADMAP_WEEKS.map(w => (
          <article
            key={w.weeks}
            className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1.5"
          >
            <span className="text-[12px] font-semibold text-accent">{w.weeks}</span>
            <h2 className="font-title text-[15px] font-semibold">{w.title}</h2>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <strong className="text-light-on-surface dark:text-dark-on-surface">SQL:</strong> {w.sql}
            </p>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <strong className="text-light-on-surface dark:text-dark-on-surface">Python:</strong>{' '}
              {w.python}
            </p>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <strong className="text-light-on-surface dark:text-dark-on-surface">R:</strong> {w.r}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
