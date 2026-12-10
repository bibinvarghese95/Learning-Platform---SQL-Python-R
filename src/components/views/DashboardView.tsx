import React from 'react';
import { ArrowLeftRight, Code2, Database, LineChart, Play } from 'lucide-react';
import { getProgressStats } from '../../state/storage';
import { AppState, SectionId } from '../../types/datalab';
import { ProgressRing } from '../ProgressRing';

interface DashboardViewProps {
  state: AppState;
  onNavigate: (section: SectionId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ state, onNavigate }) => {
  const s = getProgressStats(state);
  const dayNames = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];
  const dayName = dayNames[new Date().getDay()];
  const todayPlan = state.settings.schedule[dayName] || {
    sql: 30,
    python: 30,
    r: 30,
    focus: 'Core Concepts & Practice'
  };

  const scheduleDays = Object.entries(state.settings.schedule).filter(
    ([d]) => d !== 'Sunday'
  );
  const maxDay = Math.max(
    180,
    ...scheduleDays.map(([, c]) => c.sql + c.python + c.r)
  );
  const weekMins = scheduleDays.reduce(
    (acc, [, c]) => acc + c.sql + c.python + c.r,
    0
  );
  const weekHrs = (weekMins / 60).toFixed(weekMins % 60 === 0 ? 0 : 1);

  const trackCards: Array<{
    name: string;
    done: number;
    total: number;
    pct: number;
    navId: SectionId;
    colorCls: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    {
      name: 'SQL Academy',
      done: s.sqlDone,
      total: s.sqlTotal,
      pct: s.sqlPct,
      navId: 'sql',
      colorCls: 'text-track-sql',
      Icon: Database
    },
    {
      name: 'Python Academy',
      done: s.pyDone,
      total: s.pyTotal,
      pct: s.pyPct,
      navId: 'python',
      colorCls: 'text-track-python',
      Icon: Code2
    },
    {
      name: 'R Academy',
      done: s.rDone,
      total: s.rTotal,
      pct: s.rPct,
      navId: 'r',
      colorCls: 'text-track-r',
      Icon: LineChart
    }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Banner */}
      <section className="p-6 rounded-md liquid-glass flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center shrink-0">
            <ProgressRing pct={s.overallPct} colorClass="text-accent" size={68} stroke={6} />
            <span className="absolute font-mono text-[12px] font-semibold tabular-nums">
              {s.overallPct}%
            </span>
          </div>
          <div className="flex flex-col gap-1 max-w-xl">
            <h1 className="font-headline text-[22px] md:text-[24px] font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
              Welcome back, Bibin
            </h1>
            <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Week 1 of 12 · Senior Data Analyst &amp; Power BI Developer Track
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('sql')}
            className="liquid-press inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>Continue Learning</span>
          </button>
        </div>
      </section>

      {/* Bento Grid: Track Rings + Weekly Study Schedule + Today's Plan */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* 3 Track Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {trackCards.map(card => (
              <button
                key={card.navId}
                type="button"
                onClick={() => onNavigate(card.navId)}
                className="liquid-press p-4 rounded-md liquid-glass hover:border-accent cursor-pointer flex items-center justify-between gap-3 text-left"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <card.Icon className={`w-4 h-4 shrink-0 ${card.colorCls}`} />
                    <span className="font-title text-[15px] font-semibold truncate">
                      {card.name}
                    </span>
                  </div>
                  <div className="font-headline text-[18px] font-semibold tabular-nums">
                    {card.pct}%
                  </div>
                  <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {card.done} / {card.total} lessons
                  </div>
                </div>
                <ProgressRing pct={card.pct} colorClass={card.colorCls} size={54} stroke={5} />
              </button>
            ))}
          </div>

          {/* Compact Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <article className="p-4 rounded-md liquid-glass flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Exercises
              </span>
              <div className="font-headline text-[18px] font-semibold tabular-nums">
                {s.exDone} / {s.exTotal}
              </div>
            </article>
            <article className="p-4 rounded-md liquid-glass flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Assessment Avg
              </span>
              <div className="font-headline text-[18px] font-semibold tabular-nums">
                {s.avgScore}%
              </div>
            </article>
            <article className="p-4 rounded-md liquid-glass flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Study Streak
              </span>
              <div className="font-headline text-[18px] font-semibold tabular-nums">
                {state.studyLog.streakDays}d · {state.studyLog.totalMinutes}m
              </div>
            </article>
          </div>

          {/* Weekly Study Allocation Chart */}
          <div className="p-6 rounded-md liquid-glass flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-title text-[15px] font-semibold">
                  Weekly Study Schedule
                </span>
                <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {weekHrs}h / wk
                </span>
              </div>
              <div className="flex items-center gap-4 text-[12px] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-sql inline-block" />
                  SQL
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-python inline-block" />
                  Python
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-r inline-block" />
                  R
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              {scheduleDays.map(([d, cfg]) => {
                const total = cfg.sql + cfg.python + cfg.r;
                const isToday = d === dayName;
                const wSql = ((cfg.sql / maxDay) * 100).toFixed(1);
                const wPy = ((cfg.python / maxDay) * 100).toFixed(1);
                const wR = ((cfg.r / maxDay) * 100).toFixed(1);
                return (
                  <div
                    key={d}
                    title={`${d}: SQL ${cfg.sql}m, Python ${cfg.python}m, R ${cfg.r}m`}
                    className={`flex items-center gap-3 ${
                      isToday
                        ? 'px-2 py-1 -mx-2 rounded-sm bg-light-surface-container/60 dark:bg-dark-surface-container/60'
                        : ''
                    }`}
                  >
                    <span
                      className={`w-9 shrink-0 text-[12px] font-medium ${
                        isToday
                          ? 'font-semibold text-light-on-surface dark:text-dark-on-surface'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {d.slice(0, 3)}
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden flex items-center gap-0.5 p-0.5">
                      {cfg.sql > 0 && (
                        <div
                          className="h-full rounded-full bg-track-sql transition-all duration-300"
                          style={{ width: `${wSql}%` }}
                        />
                      )}
                      {cfg.python > 0 && (
                        <div
                          className="h-full rounded-full bg-track-python transition-all duration-300"
                          style={{ width: `${wPy}%` }}
                        />
                      )}
                      {cfg.r > 0 && (
                        <div
                          className="h-full rounded-full bg-track-r transition-all duration-300"
                          style={{ width: `${wR}%` }}
                        />
                      )}
                    </div>
                    <span
                      className={`w-11 shrink-0 text-right font-mono text-[12px] tabular-nums ${
                        isToday
                          ? 'font-semibold text-light-on-surface dark:text-dark-on-surface'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {total}m
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 4 cols: Today's Plan */}
        <div className="lg:col-span-4 p-6 rounded-md liquid-glass flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-[18px] font-semibold truncate">
                Today · {dayName}
              </h2>
              <span className="shrink-0 whitespace-nowrap text-[12px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                {state.settings.preferredTime} UAE
              </span>
            </div>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {todayPlan.focus}
            </p>
            <div className="flex flex-col gap-1.5 mt-1">
              <div className="flex justify-between items-center p-2.5 rounded-sm bg-light-surface-container/70 dark:bg-dark-surface-container/70">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-sql" />
                  SQL Track
                </span>
                <span className="font-mono text-[12px] tabular-nums">{todayPlan.sql} min</span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-sm bg-light-surface-container/70 dark:bg-dark-surface-container/70">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-python" />
                  Python Track
                </span>
                <span className="font-mono text-[12px] tabular-nums">
                  {todayPlan.python} min
                </span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-sm bg-light-surface-container/70 dark:bg-dark-surface-container/70">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-track-r" />
                  R Track
                </span>
                <span className="font-mono text-[12px] tabular-nums">{todayPlan.r} min</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('cross-lang')}
            className="liquid-press w-full py-2.5 px-4 rounded-full liquid-glass-pill text-[13px] font-medium text-light-primary dark:text-dark-primary flex items-center justify-center gap-1.5 hover:border-accent cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" aria-hidden="true" />
            <span>One Problem, 3 Languages</span>
          </button>
        </div>
      </section>

      {/* Recent Activity & Recommended Next Steps */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <h2 className="font-headline text-[18px] font-semibold mb-3">
            Recent Learning Activity
          </h2>
          {state.studyLog.recentActivity.length === 0 ? (
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              No activity recorded yet. Start with SQL Lesson 1 or One Problem, Three Languages.
            </p>
          ) : (
            <ul className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60">
              {state.studyLog.recentActivity.slice(0, 6).map((a, idx) => (
                <li key={idx} className="py-2 flex items-center justify-between gap-2">
                  <span className="text-[13px]">{a.title}</span>
                  <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {a.timestamp}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
          <h2 className="font-headline text-[18px] font-semibold">Recommended Next Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('cross-lang')}
              className="p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent text-left transition-colors cursor-pointer"
            >
              <div className="font-title text-[14px] font-semibold">One Problem, 3 Langs</div>
              <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                SQL vs Python vs R + DAX
              </div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('datasets')}
              className="p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent text-left transition-colors cursor-pointer"
            >
              <div className="font-title text-[14px] font-semibold">Dataset Explorer</div>
              <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Inspect 5 business schemas
              </div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('practice')}
              className="p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent text-left transition-colors cursor-pointer"
            >
              <div className="font-title text-[14px] font-semibold">Practice Centre</div>
              <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                180 graded coding challenges
              </div>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('interview')}
              className="p-3 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-accent text-left transition-colors cursor-pointer"
            >
              <div className="font-title text-[14px] font-semibold">Interview Prep</div>
              <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Senior Data Analyst &amp; BI
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
