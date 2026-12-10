import { PYTHON_TOPICS, R_TOPICS, SQL_TOPICS } from '../data/curriculum';
import { EXERCISE_BANK } from '../data/practiceAndPrep';
import { AppState } from '../types/datalab';

export const STORAGE_KEY = 'datalab_academy_bibin_v1';

export const DEFAULT_STATE: AppState = {
  activeSection: 'dashboard',
  activeLesson: { sql: 'sql-01', python: 'py-01', r: 'r-01' },
  completedLessons: {},
  completedExercises: {},
  assessmentResults: [],
  notes: {},
  bookmarks: [],
  flashcardStatus: {},
  codeHistory: [],
  mistakes: [],
  studyLog: {
    totalMinutes: 0,
    streakDays: 0,
    lastStudyDate: null,
    recentActivity: []
  },
  settings: {
    theme: 'light',
    pace: 'Standard (12 Weeks)',
    preferredTime: '20:00',
    timezone: 'Asia/Dubai (UAE)',
    distractionFree: false,
    schedule: {
      Monday: { sql: 30, python: 30, r: 30, focus: 'Core Concepts & Practice' },
      Tuesday: { sql: 30, python: 30, r: 30, focus: 'Core Concepts & Practice' },
      Wednesday: { sql: 30, python: 30, r: 30, focus: 'Core Concepts & Practice' },
      Thursday: { sql: 30, python: 30, r: 30, focus: 'Core Concepts & Practice' },
      Friday: { sql: 30, python: 30, r: 30, focus: 'Core Concepts & Practice' },
      Saturday: {
        sql: 60,
        python: 60,
        r: 60,
        focus: 'Revision, Assessments, Projects & Interview Prep'
      },
      Sunday: { sql: 0, python: 0, r: 0, focus: 'Rest Day' }
    }
  }
};

export function cloneDefaultState(): AppState {
  return JSON.parse(JSON.stringify(DEFAULT_STATE)) as AppState;
}

export function loadState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = cloneDefaultState();
    return {
      ...base,
      ...parsed,
      activeLesson: { ...base.activeLesson, ...(parsed.activeLesson || {}) },
      studyLog: { ...base.studyLog, ...(parsed.studyLog || {}) },
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
        schedule: { ...base.settings.schedule, ...(parsed.settings?.schedule || {}) }
      }
    };
  } catch {
    return cloneDefaultState();
  }
}

export function saveState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Sandboxed iframe opaque origin fallback
  }
}

export interface ProgressStats {
  sqlDone: number;
  sqlTotal: number;
  sqlPct: number;
  pyDone: number;
  pyTotal: number;
  pyPct: number;
  rDone: number;
  rTotal: number;
  rPct: number;
  doneLessons: number;
  totalLessons: number;
  overallPct: number;
  exDone: number;
  exTotal: number;
  avgScore: number;
}

export function getProgressStats(state: AppState): ProgressStats {
  const sqlDone = SQL_TOPICS.filter(t => state.completedLessons[t.id]).length;
  const pyDone = PYTHON_TOPICS.filter(t => state.completedLessons[t.id]).length;
  const rDone = R_TOPICS.filter(t => state.completedLessons[t.id]).length;
  const totalLessons = SQL_TOPICS.length + PYTHON_TOPICS.length + R_TOPICS.length;
  const doneLessons = sqlDone + pyDone + rDone;
  const exDone = Object.values(state.completedExercises).filter(e => e.passed).length;
  const avgScore = state.assessmentResults.length
    ? Math.round(
        state.assessmentResults.reduce((a, b) => a + b.pct, 0) /
          state.assessmentResults.length
      )
    : 0;

  return {
    sqlDone,
    sqlTotal: SQL_TOPICS.length,
    sqlPct: Math.round((sqlDone / SQL_TOPICS.length) * 100),
    pyDone,
    pyTotal: PYTHON_TOPICS.length,
    pyPct: Math.round((pyDone / PYTHON_TOPICS.length) * 100),
    rDone,
    rTotal: R_TOPICS.length,
    rPct: Math.round((rDone / R_TOPICS.length) * 100),
    doneLessons,
    totalLessons,
    overallPct: Math.round((doneLessons / totalLessons) * 100),
    exDone,
    exTotal: EXERCISE_BANK.length,
    avgScore
  };
}
