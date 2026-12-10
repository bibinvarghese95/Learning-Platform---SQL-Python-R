import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  Bookmark,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Code2,
  Contrast,
  Database,
  Dumbbell,
  FileText,
  FolderKanban,
  Info,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LineChart,
  Loader2,
  Maximize2,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Route,
  Search,
  Settings,
  Sun,
  Table2,
  Terminal,
  XCircle
} from 'lucide-react';
import { AcademyView } from './components/views/AcademyView';
import { AssessmentsView } from './components/views/AssessmentsView';
import { CrossLanguageView } from './components/views/CrossLanguageView';
import { DashboardView } from './components/views/DashboardView';
import { DatasetExplorerView } from './components/views/DatasetExplorerView';
import {
  InterviewPrepView,
  ProjectsView
} from './components/views/InterviewAndProjectsViews';
import { PlaygroundView } from './components/views/PlaygroundView';
import { PracticeCentreView } from './components/views/PracticeCentreView';
import {
  AnalyticsView,
  BookmarksView,
  CheatSheetsView,
  FlashcardsView,
  NotesView,
  SettingsView
} from './components/views/ResourcesViews';
import { RoadmapView } from './components/views/RoadmapView';
import {
  CROSS_LANG_PROBLEMS,
  PYTHON_TOPICS,
  R_TOPICS,
  SQL_TOPICS
} from './data/curriculum';
import {
  EngineStatuses,
  ensurePyodide,
  ensureWebR,
  initSQL,
  subscribeEngineStatuses
} from './engines/codeRunner';
import { cloneDefaultState, loadState, saveState } from './state/storage';
import {
  ActivityEntry,
  AppState,
  CodeLanguage,
  EngineStatusState,
  SectionId,
  ThemeMode
} from './types/datalab';

interface NavItem {
  id: SectionId;
  label: string;
  Icon: React.FC<{ className?: string }>;
  trackColor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'roadmap', label: 'My Learning Roadmap', Icon: Route },
  { id: 'sql', label: 'SQL Academy', Icon: Database, trackColor: 'text-track-sql' },
  { id: 'python', label: 'Python Academy', Icon: Code2, trackColor: 'text-track-python' },
  { id: 'r', label: 'R Academy', Icon: LineChart, trackColor: 'text-track-r' },
  { id: 'cross-lang', label: 'One Problem, 3 Langs', Icon: ArrowLeftRight },
  { id: 'playground', label: 'Coding Playground', Icon: Terminal },
  { id: 'datasets', label: 'Dataset Explorer', Icon: Table2 },
  { id: 'practice', label: 'Practice Centre', Icon: Dumbbell },
  { id: 'assessments', label: 'Assessments', Icon: ClipboardCheck },
  { id: 'interview', label: 'Interview Prep', Icon: Briefcase },
  { id: 'projects', label: 'Business Projects', Icon: FolderKanban },
  { id: 'cheatsheets', label: 'Cheat Sheets', Icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards', Icon: Layers },
  { id: 'notes', label: 'My Notes', Icon: FileText },
  { id: 'bookmarks', label: 'Bookmarks', Icon: Bookmark },
  { id: 'analytics', label: 'Learning Analytics', Icon: Activity },
  { id: 'settings', label: 'Settings', Icon: Settings }
];

const SEPARATORS = new Set<SectionId>(['cross-lang', 'cheatsheets', 'settings']);

function renderEngineIcon(status: EngineStatusState) {
  if (status === 'ready') {
    return <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />;
  }
  if (status === 'loading') {
    return (
      <Loader2
        className="w-3.5 h-3.5 text-warning animate-spin shrink-0"
        aria-hidden="true"
      />
    );
  }
  if (status === 'error') {
    return <XCircle className="w-3.5 h-3.5 text-error shrink-0" aria-hidden="true" />;
  }
  return (
    <Circle
      className="w-3.5 h-3.5 text-light-outline dark:text-dark-outline shrink-0"
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [distractionFree, setDistractionFree] = useState(false);
  const [crossLangIdx, setCrossLangIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [engineStatuses, setEngineStatuses] = useState<EngineStatuses>({
    sql: { state: 'idle', label: 'SQL: Init' },
    python: { state: 'idle', label: 'Py: Lazy' },
    r: { state: 'idle', label: 'R: Lazy' }
  });

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  }, []);

  const updateAndSave = useCallback((updater: (prev: AppState) => AppState) => {
    setState(prev => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  // Theme application
  useEffect(() => {
    const applyTheme = () => {
      const mode = state.settings.theme || 'light';
      const systemDark =
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = mode === 'dark' || (mode === 'auto' && systemDark);
      document.documentElement.classList.toggle('dark', isDark);
    };
    applyTheme();
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handler = () => {
      if (state.settings.theme === 'auto') applyTheme();
    };
    mq?.addEventListener?.('change', handler);
    return () => mq?.removeEventListener?.('change', handler);
  }, [state.settings.theme]);

  // Subscribe to Wasm engine statuses and pre-initialize SQLite
  useEffect(() => {
    const unsub = subscribeEngineStatuses(setEngineStatuses);
    initSQL().catch(() => {});
    return unsub;
  }, []);

  const appendActivity = (
    prev: AppState,
    title: string,
    type: ActivityEntry['type']
  ): AppState['studyLog'] => {
    const today = new Date().toISOString().slice(0, 10);
    const recentActivity = [
      { title, type, timestamp: new Date().toLocaleString() },
      ...prev.studyLog.recentActivity
    ].slice(0, 25);
    const isNewDay = prev.studyLog.lastStudyDate !== today;
    return {
      totalMinutes: prev.studyLog.totalMinutes + 5,
      streakDays: isNewDay ? (prev.studyLog.streakDays || 0) + 1 : prev.studyLog.streakDays,
      lastStudyDate: today,
      recentActivity
    };
  };

  const navigateTo = useCallback(
    (section: SectionId) => {
      updateAndSave(prev => ({ ...prev, activeSection: section }));
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateAndSave]
  );

  const handleOpenLessonById = useCallback(
    (id: string) => {
      if (id.startsWith('sql')) {
        updateAndSave(prev => ({
          ...prev,
          activeSection: 'sql',
          activeLesson: { ...prev.activeLesson, sql: id }
        }));
      } else if (id.startsWith('py')) {
        updateAndSave(prev => ({
          ...prev,
          activeSection: 'python',
          activeLesson: { ...prev.activeLesson, python: id }
        }));
      } else {
        updateAndSave(prev => ({
          ...prev,
          activeSection: 'r',
          activeLesson: { ...prev.activeLesson, r: id }
        }));
      }
      setMobileMenuOpen(false);
    },
    [updateAndSave]
  );

  const handleSelectLesson = (lang: CodeLanguage, id: string) => {
    updateAndSave(prev => ({
      ...prev,
      activeLesson: { ...prev.activeLesson, [lang]: id }
    }));
  };

  const handleToggleComplete = (id: string) => {
    updateAndSave(prev => {
      const nextCompleted = { ...prev.completedLessons };
      let nextStudyLog = prev.studyLog;
      if (nextCompleted[id]) {
        delete nextCompleted[id];
      } else {
        nextCompleted[id] = true;
        nextStudyLog = appendActivity(prev, `Completed lesson ${id}`, 'lesson');
      }
      return { ...prev, completedLessons: nextCompleted, studyLog: nextStudyLog };
    });
  };

  const handleToggleBookmark = (id: string) => {
    updateAndSave(prev => {
      const exists = prev.bookmarks.includes(id);
      const bookmarks = exists
        ? prev.bookmarks.filter(b => b !== id)
        : [...prev.bookmarks, id];
      return { ...prev, bookmarks };
    });
  };

  const handleRunRecorded = (lang: CodeLanguage, code: string) => {
    updateAndSave(prev => ({
      ...prev,
      codeHistory: [
        { lang, code, time: new Date().toLocaleTimeString() },
        ...prev.codeHistory
      ].slice(0, 20)
    }));
  };

  const handleExercisePassed = (exerciseId: string) => {
    updateAndSave(prev => ({
      ...prev,
      completedExercises: {
        ...prev.completedExercises,
        [exerciseId]: { passed: true, time: new Date().toISOString() }
      },
      studyLog: appendActivity(prev, `Solved ${exerciseId}`, 'exercise')
    }));
  };

  const handleExerciseMistake = (exerciseId: string) => {
    updateAndSave(prev => ({
      ...prev,
      mistakes: [
        { id: exerciseId, time: new Date().toLocaleTimeString() },
        ...prev.mistakes
      ].slice(0, 50)
    }));
  };

  const handleAssessmentComplete = (id: string, title: string, pct: number) => {
    updateAndSave(prev => ({
      ...prev,
      assessmentResults: [
        ...prev.assessmentResults,
        { id, title, pct, date: new Date().toISOString() }
      ],
      studyLog: appendActivity(prev, `Completed ${title} (${pct}%)`, 'assessment')
    }));
  };

  const handleRateCard = (id: string, status: 'review' | 'mastered') => {
    updateAndSave(prev => ({
      ...prev,
      flashcardStatus: { ...prev.flashcardStatus, [id]: status }
    }));
  };

  const handleSaveNotes = (text: string) => {
    updateAndSave(prev => ({
      ...prev,
      notes: { ...prev.notes, general: text }
    }));
    showToast('Notes saved');
  };

  const handleSetAppearance = (mode: ThemeMode) => {
    updateAndSave(prev => ({
      ...prev,
      settings: { ...prev.settings, theme: mode }
    }));
    showToast(`Appearance: ${mode.charAt(0).toUpperCase() + mode.slice(1)}`);
  };

  const handleToggleThemeCycle = () => {
    const order: ThemeMode[] = ['light', 'dark', 'auto'];
    const current = state.settings.theme || 'light';
    const next = order[(order.indexOf(current) + 1) % order.length];
    handleSetAppearance(next);
  };

  const handleSavePreferences = (preferredTime: string, pace: string) => {
    updateAndSave(prev => ({
      ...prev,
      settings: { ...prev.settings, preferredTime, pace }
    }));
    showToast('Settings saved');
  };

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datalab-academy-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportProgress = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<AppState>;
        const base = cloneDefaultState();
        const merged: AppState = {
          ...base,
          ...parsed,
          activeLesson: { ...base.activeLesson, ...(parsed.activeLesson || {}) },
          studyLog: { ...base.studyLog, ...(parsed.studyLog || {}) },
          settings: {
            ...base.settings,
            ...(parsed.settings || {}),
            schedule: {
              ...base.settings.schedule,
              ...(parsed.settings?.schedule || {})
            }
          }
        };
        setState(merged);
        saveState(merged);
        showToast('Progress imported');
      } catch {
        showToast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handleResetProgress = () => {
    const fresh = cloneDefaultState();
    setState(fresh);
    saveState(fresh);
    showToast('Progress reset to 0%');
  };

  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const entries = [
      ...SQL_TOPICS.map(t => ({
        title: t.title,
        tag: 'SQL',
        act: () => handleOpenLessonById(t.id)
      })),
      ...PYTHON_TOPICS.map(t => ({
        title: t.title,
        tag: 'Python',
        act: () => handleOpenLessonById(t.id)
      })),
      ...R_TOPICS.map(t => ({
        title: t.title,
        tag: 'R',
        act: () => handleOpenLessonById(t.id)
      })),
      ...CROSS_LANG_PROBLEMS.map((c, idx) => ({
        title: c.title,
        tag: '3-Lang',
        act: () => {
          setCrossLangIdx(idx);
          navigateTo('cross-lang');
        }
      }))
    ];
    return entries.filter(x => x.title.toLowerCase().includes(q)).slice(0, 10);
  }, [searchQuery, handleOpenLessonById, navigateTo]);

  const ThemeIcon =
    state.settings.theme === 'auto'
      ? Contrast
      : state.settings.theme === 'dark'
        ? Sun
        : Moon;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row pb-16 lg:pb-0">
      {/* Mobile Top App Bar */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-2 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setMobileMenuOpen(true)}
            className="liquid-press inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            <BarChart3 className="w-5 h-5 text-accent" aria-hidden="true" />
            <span className="font-headline text-[15px] font-semibold">DataLab Academy</span>
          </div>
        </div>
        <button
          type="button"
          aria-label="Toggle appearance"
          onClick={handleToggleThemeCycle}
          className="liquid-press inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface cursor-pointer"
        >
          <ThemeIcon className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-light-on-surface/35 dark:bg-dark-surface/65 lg:hidden"
        />
      )}

      {/* Docked Navigation Drawer */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 min-h-screen lg:h-screen ${
          sidebarCollapsed ? 'w-[72px]' : 'w-64'
        } bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } ${distractionFree ? 'lg:hidden' : 'lg:translate-x-0'} shrink-0`}
      >
        {/* Brand Header */}
        <div
          className={`${
            sidebarCollapsed
              ? 'flex-col justify-center px-2'
              : 'justify-between px-4'
          } py-4 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center gap-2`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" aria-hidden="true" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className="font-headline text-[15px] font-semibold truncate">
                  DataLab
                </div>
                <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  Bibin Varghese
                </div>
              </div>
            )}
          </div>
          <button
            type="button"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed(c => !c)}
            className="liquid-press hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 cursor-pointer"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Navigation List */}
        <nav
          aria-label="Primary navigation"
          className="flex-1 overflow-y-auto px-2 py-3 flex flex-col gap-0.5"
        >
          {NAV_ITEMS.map(item => {
            const active = state.activeSection === item.id;
            const iconColor = active
              ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
              : item.trackColor || '';
            return (
              <React.Fragment key={item.id}>
                {SEPARATORS.has(item.id) && (
                  <div className="my-1 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50" />
                )}
                <button
                  type="button"
                  title={item.label}
                  onClick={() => navigateTo(item.id)}
                  className={`liquid-press w-full flex items-center ${
                    sidebarCollapsed ? 'justify-center' : ''
                  } gap-2.5 px-3 py-2 rounded-full text-left cursor-pointer ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container font-medium'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <item.Icon
                    className={`w-[18px] h-[18px] shrink-0 ${iconColor}`}
                    aria-hidden="true"
                  />
                  {!sidebarCollapsed && (
                    <span className="text-[13px] truncate">{item.label}</span>
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        {!sidebarCollapsed && (
          <div className="p-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="px-3 py-2 rounded-sm bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-between">
              <span className="text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                UAE Study
              </span>
              <span className="font-mono text-[12px] text-light-primary dark:text-dark-primary tabular-nums">
                {state.settings.preferredTime} GST
              </span>
            </div>
          </div>
        )}
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Top App Bar */}
        <header className="sticky top-0 z-20 hidden lg:flex items-center justify-between gap-4 px-6 py-3 bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search SQL, Python, R, datasets..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-transparent focus:border-light-primary dark:focus:border-dark-primary text-[13px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => initSQL().catch(() => {})}
              title="SQLite WebAssembly Engine"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap cursor-pointer hover:border-accent"
            >
              {renderEngineIcon(engineStatuses.sql.state)}
              <span>{engineStatuses.sql.label}</span>
            </button>

            <button
              type="button"
              onClick={() => ensurePyodide().catch(() => {})}
              title="Click to preload Python 3.12 + Pandas Wasm"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap cursor-pointer hover:border-accent"
            >
              {renderEngineIcon(engineStatuses.python.state)}
              <span>{engineStatuses.python.label}</span>
            </button>

            <button
              type="button"
              onClick={() => ensureWebR().catch(() => {})}
              title="Click to preload R 4.x WebR Wasm"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/60 dark:border-dark-outline-variant/60 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap cursor-pointer hover:border-accent"
            >
              {renderEngineIcon(engineStatuses.r.state)}
              <span>{engineStatuses.r.label}</span>
            </button>

            <button
              type="button"
              title="Distraction-Free Mode"
              onClick={() => {
                setDistractionFree(v => !v);
                showToast('Toggled Distraction-Free Mode');
              }}
              className="liquid-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high text-[12px] font-medium whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Focus</span>
            </button>

            <button
              type="button"
              aria-label="Cycle Light / Dark / Auto"
              onClick={handleToggleThemeCycle}
              className="liquid-press inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
            >
              <ThemeIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Global Search Results Dropdown */}
        {searchQuery.trim() !== '' && (
          <div className="mx-6 mt-2 p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-md max-h-96 overflow-y-auto z-30">
            {searchHits.length === 0 ? (
              <div className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No matching topics found.
              </div>
            ) : (
              searchHits.map((hit, idx) => (
                <button
                  key={`${hit.tag}-${idx}`}
                  type="button"
                  onClick={() => {
                    hit.act();
                    setSearchQuery('');
                  }}
                  className="w-full p-2 rounded-sm hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[13px]">{hit.title}</span>
                  <span className="text-[12px] font-medium text-accent">{hit.tag}</span>
                </button>
              ))
            )}
          </div>
        )}

        {/* Dynamic Main Content Container */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {state.activeSection === 'dashboard' && (
            <DashboardView state={state} onNavigate={navigateTo} />
          )}
          {state.activeSection === 'roadmap' && (
            <RoadmapView state={state} onNavigate={navigateTo} />
          )}
          {state.activeSection === 'sql' && (
            <AcademyView
              lang="sql"
              title="SQL Academy"
              topics={SQL_TOPICS}
              state={state}
              onSelectLesson={handleSelectLesson}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onRunRecorded={handleRunRecorded}
              onExercisePassed={handleExercisePassed}
              onExerciseMistake={handleExerciseMistake}
              onToast={showToast}
            />
          )}
          {state.activeSection === 'python' && (
            <AcademyView
              lang="python"
              title="Python Academy"
              topics={PYTHON_TOPICS}
              state={state}
              onSelectLesson={handleSelectLesson}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onRunRecorded={handleRunRecorded}
              onExercisePassed={handleExercisePassed}
              onExerciseMistake={handleExerciseMistake}
              onToast={showToast}
            />
          )}
          {state.activeSection === 'r' && (
            <AcademyView
              lang="r"
              title="R Academy"
              topics={R_TOPICS}
              state={state}
              onSelectLesson={handleSelectLesson}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onRunRecorded={handleRunRecorded}
              onExercisePassed={handleExercisePassed}
              onExerciseMistake={handleExerciseMistake}
              onToast={showToast}
            />
          )}
          {state.activeSection === 'cross-lang' && (
            <CrossLanguageView
              activeIdx={crossLangIdx}
              onSelectProblem={setCrossLangIdx}
            />
          )}
          {state.activeSection === 'playground' && (
            <PlaygroundView onRunRecorded={handleRunRecorded} onToast={showToast} />
          )}
          {state.activeSection === 'datasets' && <DatasetExplorerView />}
          {state.activeSection === 'practice' && (
            <PracticeCentreView
              state={state}
              onRunRecorded={handleRunRecorded}
              onExercisePassed={handleExercisePassed}
              onExerciseMistake={handleExerciseMistake}
              onToast={showToast}
            />
          )}
          {state.activeSection === 'assessments' && (
            <AssessmentsView onAssessmentComplete={handleAssessmentComplete} />
          )}
          {state.activeSection === 'interview' && <InterviewPrepView />}
          {state.activeSection === 'projects' && <ProjectsView />}
          {state.activeSection === 'cheatsheets' && <CheatSheetsView />}
          {state.activeSection === 'flashcards' && (
            <FlashcardsView state={state} onRateCard={handleRateCard} />
          )}
          {state.activeSection === 'notes' && (
            <NotesView
              initialText={state.notes.general || ''}
              onSaveNotes={handleSaveNotes}
            />
          )}
          {state.activeSection === 'bookmarks' && (
            <BookmarksView state={state} onOpenLesson={handleOpenLessonById} />
          )}
          {state.activeSection === 'analytics' && <AnalyticsView state={state} />}
          {state.activeSection === 'settings' && (
            <SettingsView
              state={state}
              onSetAppearance={handleSetAppearance}
              onSavePreferences={handleSavePreferences}
              onExportProgress={handleExportProgress}
              onImportProgress={handleImportProgress}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Quick mobile navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-2 py-1.5 bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-around"
      >
        <button
          type="button"
          onClick={() => navigateTo('dashboard')}
          className={`liquid-press flex flex-col items-center gap-0.5 px-3 py-1 rounded-full cursor-pointer ${
            state.activeSection === 'dashboard'
              ? 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px]">Home</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('sql')}
          className={`liquid-press flex flex-col items-center gap-0.5 px-3 py-1 rounded-full cursor-pointer ${
            state.activeSection === 'sql'
              ? 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Database className="w-4 h-4 text-track-sql" aria-hidden="true" />
          <span className="text-[11px]">SQL</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('python')}
          className={`liquid-press flex flex-col items-center gap-0.5 px-3 py-1 rounded-full cursor-pointer ${
            state.activeSection === 'python'
              ? 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <Code2 className="w-4 h-4 text-track-python" aria-hidden="true" />
          <span className="text-[11px]">Python</span>
        </button>
        <button
          type="button"
          onClick={() => navigateTo('r')}
          className={`liquid-press flex flex-col items-center gap-0.5 px-3 py-1 rounded-full cursor-pointer ${
            state.activeSection === 'r'
              ? 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container'
              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
          }`}
        >
          <LineChart className="w-4 h-4 text-track-r" aria-hidden="true" />
          <span className="text-[11px]">R</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="liquid-press flex flex-col items-center gap-0.5 px-3 py-1 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
        >
          <LayoutGrid className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px]">More</span>
        </button>
      </nav>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-5 right-5 z-50 px-4 py-2.5 rounded-full liquid-glass-pill text-[13px] font-medium flex items-center gap-2 shadow-md"
        >
          <Info className="w-4 h-4 text-accent" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
