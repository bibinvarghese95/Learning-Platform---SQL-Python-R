import React, { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { AppState, CodeLanguage, LessonTopic } from '../../types/datalab';
import { CodeRunnerIDE } from '../CodeRunnerIDE';

interface AcademyViewProps {
  lang: CodeLanguage;
  title: string;
  topics: LessonTopic[];
  state: AppState;
  onSelectLesson: (lang: CodeLanguage, lessonId: string) => void;
  onToggleComplete: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
  onRunRecorded: (lang: CodeLanguage, code: string) => void;
  onExercisePassed: (id: string) => void;
  onExerciseMistake: (id: string) => void;
  onToast: (msg: string) => void;
}

export const AcademyView: React.FC<AcademyViewProps> = ({
  lang,
  title,
  topics,
  state,
  onSelectLesson,
  onToggleComplete,
  onToggleBookmark,
  onRunRecorded,
  onExercisePassed,
  onExerciseMistake,
  onToast
}) => {
  const activeId = state.activeLesson[lang] || topics[0].id;
  const lesson = topics.find(t => t.id === activeId) || topics[0];
  const isDone = !!state.completedLessons[lesson.id];
  const isBookmarked = state.bookmarks.includes(lesson.id);

  const [quizFeedback, setQuizFeedback] = useState<{
    correct: boolean;
    picked: number;
  } | null>(null);

  useEffect(() => {
    setQuizFeedback(null);
  }, [lesson.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Curriculum Sidebar */}
      <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-1.5 max-h-[82vh] overflow-y-auto pr-1">
        <h1 className="font-headline text-[18px] font-semibold mb-1">{title}</h1>
        {topics.map((t, idx) => {
          const done = !!state.completedLessons[t.id];
          const curr = t.id === lesson.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectLesson(lang, t.id)}
              className={`w-full p-2.5 rounded-sm border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                curr
                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-transparent'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
              }`}
            >
              <div className="min-w-0">
                <div className="text-[12px] font-medium truncate">
                  {idx + 1}. {t.title}
                </div>
                <div className="text-[12px] opacity-80">
                  {t.level} · {t.mins}m
                </div>
              </div>
              {done && (
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${curr ? 'text-current' : 'text-success'}`}
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Lesson Content + Live IDE */}
      <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-4">
        <div className="p-6 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                <span className="text-accent">{lesson.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{lesson.mins} min</span>
              </div>
              <h2 className="font-headline text-[22px] font-semibold">{lesson.title}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(lesson.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-[12px] font-medium hover:border-accent whitespace-nowrap cursor-pointer"
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-warning text-warning' : ''}`}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleComplete(lesson.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[12px] font-medium whitespace-nowrap cursor-pointer ${
                  isDone
                    ? 'bg-success text-light-on-primary'
                    : 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isDone ? 'Completed' : 'Mark Complete'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="text-[12px] font-semibold text-accent mb-1">
                Concept &amp; Business Context
              </div>
              <p className="text-[13px] leading-relaxed">{lesson.concept}</p>
            </div>
            <div className="p-3.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="text-[12px] font-semibold text-accent mb-1">
                Environment &amp; Dialect Notes
              </div>
              <p className="text-[13px] leading-relaxed">{lesson.dialects}</p>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-semibold mb-1">Guided Practical Exercise</div>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2.5">
              {lesson.exercise}
            </p>
            <CodeRunnerIDE
              lang={lang}
              starterCode={lesson.starter}
              solutionCode={lesson.solution}
              exerciseId={lesson.id}
              hint={lesson.hint}
              onRunRecorded={onRunRecorded}
              onExercisePassed={onExercisePassed}
              onExerciseMistake={onExerciseMistake}
              onToast={onToast}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="text-[12px] font-semibold text-error mb-1">Common Mistakes</div>
              <ul className="list-disc pl-4 text-[13px] space-y-1">
                {lesson.mistakes.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>
            <div className="p-3.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
              <div className="text-[12px] font-semibold text-light-secondary dark:text-dark-secondary mb-1">
                Interview Question
              </div>
              <p className="text-[13px] leading-relaxed">{lesson.interview}</p>
            </div>
          </div>

          {/* Quick Knowledge Check */}
          <div className="p-4 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant">
            <div className="text-[13px] font-semibold mb-2">
              Knowledge Check: {lesson.quiz.q}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lesson.quiz.opts.map((opt, idx) => {
                const isSelected = quizFeedback?.picked === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setQuizFeedback({
                        correct: idx === lesson.quiz.ans,
                        picked: idx
                      })
                    }
                    className={`p-2.5 rounded-sm border text-left text-[13px] transition-colors cursor-pointer ${
                      isSelected
                        ? quizFeedback.correct
                          ? 'border-success bg-success-container/40'
                          : 'border-error bg-error-container/40'
                        : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {quizFeedback && (
              <div
                className={`mt-2 text-[12px] font-medium ${
                  quizFeedback.correct ? 'text-success' : 'text-error'
                }`}
              >
                {quizFeedback.correct
                  ? 'Correct! Well reasoned.'
                  : 'Not quite — try another option.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
