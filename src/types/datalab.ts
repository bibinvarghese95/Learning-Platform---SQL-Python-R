export type SectionId =
  | 'dashboard'
  | 'roadmap'
  | 'sql'
  | 'python'
  | 'r'
  | 'cross-lang'
  | 'playground'
  | 'datasets'
  | 'practice'
  | 'assessments'
  | 'interview'
  | 'projects'
  | 'cheatsheets'
  | 'flashcards'
  | 'notes'
  | 'bookmarks'
  | 'analytics'
  | 'settings';

export type CodeLanguage = 'sql' | 'python' | 'r';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface DaySchedule {
  sql: number;
  python: number;
  r: number;
  focus: string;
}

export interface ActivityEntry {
  title: string;
  type: 'lesson' | 'exercise' | 'assessment' | 'note';
  timestamp: string;
}

export interface AssessmentResult {
  id: string;
  title: string;
  pct: number;
  date: string;
}

export interface CodeHistoryItem {
  lang: CodeLanguage;
  code: string;
  time: string;
}

export interface MistakeRecord {
  id: string;
  time: string;
}

export interface AppState {
  activeSection: SectionId;
  activeLesson: Record<CodeLanguage, string>;
  completedLessons: Record<string, boolean>;
  completedExercises: Record<string, { passed: boolean; time: string }>;
  assessmentResults: AssessmentResult[];
  notes: Record<string, string>;
  bookmarks: string[];
  flashcardStatus: Record<string, 'review' | 'mastered'>;
  codeHistory: CodeHistoryItem[];
  mistakes: MistakeRecord[];
  studyLog: {
    totalMinutes: number;
    streakDays: number;
    lastStudyDate: string | null;
    recentActivity: ActivityEntry[];
  };
  settings: {
    theme: ThemeMode;
    pace: string;
    preferredTime: string;
    timezone: string;
    distractionFree: boolean;
    schedule: Record<string, DaySchedule>;
  };
}

export interface ColumnDef {
  name: string;
  type: 'INTEGER' | 'TEXT' | 'REAL';
  key: 'PK' | 'FK' | '';
  desc: string;
}

export interface TableDef {
  description: string;
  columns: ColumnDef[];
  rows: Array<Array<string | number | null>>;
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  erd: string;
  tables: Record<string, TableDef>;
}

export interface QuizQuestion {
  q: string;
  opts: string[];
  ans: number;
}

export interface LessonTopic {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  mins: number;
  objectives: string[];
  concept: string;
  syntax: string;
  dialects: string;
  example: string;
  exercise: string;
  starter: string;
  solution: string;
  hint: string;
  mistakes: string[];
  interview: string;
  quiz: QuizQuestion;
}

export interface CrossLangProblem {
  id: string;
  title: string;
  businessContext: string;
  sql: string;
  python: string;
  r: string;
  dax: string;
  powerQuery: string;
  comparison: string;
}

export interface ExerciseItem {
  id: string;
  lang: CodeLanguage;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  prompt: string;
  starter: string;
  solution: string;
  hint: string;
}

export interface AssessmentQuestion {
  type: 'mcq' | 'predict';
  topic: 'SQL' | 'Python' | 'R';
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface Assessment {
  id: string;
  title: string;
  type: 'Daily' | 'Weekly' | 'Final';
  durationMin: number;
  questions: AssessmentQuestion[];
}

export interface InterviewQuestion {
  id: string;
  role: string;
  lang: string;
  q: string;
  answer: string;
}

export interface BusinessProject {
  id: string;
  title: string;
  tools: string;
  dataset: string;
  problem: string;
  deliverables: string[];
  solution: string;
}

export interface Flashcard {
  id: string;
  lang: string;
  front: string;
  back: string;
}

export interface RunResult {
  ok: boolean;
  columns?: string[];
  rows?: Array<Array<string | number | null>>;
  stdout?: string;
  ms?: number;
  error?: string;
  explanation?: string;
}

export type EngineStatusState = 'idle' | 'loading' | 'ready' | 'error';
