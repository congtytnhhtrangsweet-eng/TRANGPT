import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Flame,
  Image as ImageIcon,
  Layers,
  Puzzle,
  RotateCcw,
  Sparkles,
  Target,
  Users,
  Briefcase,
  Drama,
  Newspaper,
  XCircle,
} from 'lucide-react';
import { CHUYEN_DE_STAGES } from '../data/chuyenDeData';
import type {
  ChuyenDeDecodeTask,
  ChuyenDeFillTask,
  ChuyenDeMatchTask,
  ChuyenDeMcqTask,
  ChuyenDeStage,
  ChuyenDeTask,
} from '../data/chuyenDeData';
import { addWrongRecords } from '../lib/wrongQuestionsStore';
import type { UserProfile, WrongQuestionRecord } from '../types';

interface ChuyenDeHubProps {
  user: UserProfile;
}

interface ChuyenDeProgress {
  solvedTaskIds: string[];
  wrongAttempts: number;
}

const POINTS_PER_TASK = 20;

function getStorageKey(uid: string): string {
  return `dtvh_chuyen_de_progress_${uid}`;
}

function loadProgress(uid: string): ChuyenDeProgress {
  try {
    const raw = window.localStorage.getItem(getStorageKey(uid));
    if (!raw) return { solvedTaskIds: [], wrongAttempts: 0 };
    const parsed = JSON.parse(raw) as Partial<ChuyenDeProgress>;
    return {
      solvedTaskIds: Array.isArray(parsed.solvedTaskIds) ? parsed.solvedTaskIds : [],
      wrongAttempts: typeof parsed.wrongAttempts === 'number' ? parsed.wrongAttempts : 0,
    };
  } catch {
    return { solvedTaskIds: [], wrongAttempts: 0 };
  }
}

function saveProgress(uid: string, progress: ChuyenDeProgress): void {
  try {
    window.localStorage.setItem(getStorageKey(uid), JSON.stringify(progress));
  } catch {
    // Ignore storage quota issues
  }
}

function getStageIcon(stageNumber: number) {
  switch (stageNumber) {
    case 26:
      return Sparkles;
    case 27:
      return Flame;
    case 28:
      return Puzzle;
    case 29:
      return Newspaper;
    case 30:
      return Users;
    case 31:
      return Drama;
    default:
      return Briefcase;
  }
}

function getAccentClasses(accent: 'orange' | 'blue' | 'green') {
  if (accent === 'orange') {
    return {
      text: 'text-[#FF7A2F]',
      bgSoft: 'bg-[#FF7A2F]/10',
      borderSoft: 'border-[#FF7A2F]/30',
      button: 'bg-[#FF7A2F] hover:bg-[#EA671D] text-white',
      ring: 'ring-[#FF7A2F]',
      hex: '#FF7A2F',
    };
  }
  if (accent === 'blue') {
    return {
      text: 'text-[#2B88FF]',
      bgSoft: 'bg-[#2B88FF]/10',
      borderSoft: 'border-[#2B88FF]/30',
      button: 'bg-[#2B88FF] hover:bg-[#1E74E6] text-white',
      ring: 'ring-[#2B88FF]',
      hex: '#2B88FF',
    };
  }
  return {
    text: 'text-[#28C76F]',
    bgSoft: 'bg-[#28C76F]/10',
    borderSoft: 'border-[#28C76F]/30',
    button: 'bg-[#28C76F] hover:bg-[#22AE60] text-white',
    ring: 'ring-[#28C76F]',
    hex: '#28C76F',
  };
}

const StageVisualCard: React.FC<{ stage: ChuyenDeStage }> = ({ stage }) => {
  const Icon = getStageIcon(stage.number);
  const accent = getAccentClasses(stage.accent);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex flex-col sm:flex-row items-center gap-5">
      {/* Heritage Explore Circular Emblem */}
      <div
        className="w-24 h-24 rounded-full border-2 border-dashed flex flex-col items-center justify-center shrink-0 bg-white"
        style={{ borderColor: accent.hex }}
      >
        <span className="text-[9px] font-bold tracking-widest uppercase text-slate-500">
          HERITAGE
        </span>
        <span className="font-display text-2xl font-bold text-slate-900 tabular-nums leading-none my-0.5">
          {stage.number}
        </span>
        <span className="text-[9px] font-bold tracking-widest uppercase text-slate-500">
          EXPLORE
        </span>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold mb-1" style={{ color: accent.hex }}>
          <Icon className="w-4 h-4" />
          <span>{stage.badgeCode}</span>
        </div>
        <h3 className="font-display text-xl font-bold text-slate-900">{stage.title}</h3>
        <p className="text-sm font-medium text-slate-600 mt-0.5">{stage.subtitle}</p>
        <p className="text-xs text-slate-500 mt-2">{stage.evidenceNote}</p>
      </div>
    </div>
  );
};

interface TaskRunnerProps {
  task: ChuyenDeTask;
  stageLabel: string;
  isSolved: boolean;
  onTaskResult: (taskId: string, correct: boolean, wrongRecord?: WrongQuestionRecord) => void;
}

const TaskCard: React.FC<TaskRunnerProps> = ({ task, stageLabel, isSolved, onTaskResult }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string>('');
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const shuffledRightItems = useMemo(() => {
    if (task.type !== 'match') return [];
    const items = task.pairs.map((p) => p.right);
    // Deterministic rotation so options are not trivially 1-1 aligned horizontally
    if (items.length >= 3) {
      return [items[1], items[2], items[0], ...items.slice(3)];
    }
    return [...items].reverse();
  }, [task]);

  const handleMcqOrDecodeSubmit = (t: ChuyenDeMcqTask | ChuyenDeDecodeTask) => {
    if (selectedIdx === null) return;
    const ok = selectedIdx === t.correctIndex;
    setFeedback({
      correct: ok,
      message: ok ? `Chính xác! ${t.explanation}` : `Chưa chính xác. ${t.explanation}`,
    });
    const wrongRecord: WrongQuestionRecord | undefined = ok
      ? undefined
      : {
          id: `cd_${t.id}`,
          question: t.type === 'mcq' ? t.question : `${t.prompt} (${t.clues.join(' ')})`,
          options: [...t.options],
          correctIndex: t.correctIndex,
          selectedIndex: selectedIdx,
          selectedText: t.options[selectedIdx],
          correctText: t.options[t.correctIndex],
          explanation: t.explanation,
          wrongAtIso: new Date().toISOString(),
          sourceLabel: stageLabel,
          sourceType: 'chuyen_de',
        };
    onTaskResult(t.id, ok, wrongRecord);
  };

  const handleFillSubmit = (t: ChuyenDeFillTask) => {
    if (!selectedWord) return;
    const ok = selectedWord === t.correctWord;
    setFeedback({
      correct: ok,
      message: ok ? `Chính xác! ${t.explanation}` : `Chưa chính xác. Đáp án đúng là "${t.correctWord}". ${t.explanation}`,
    });
    const correctIdx = Math.max(0, t.wordBank.indexOf(t.correctWord));
    const selectedWordIdx = t.wordBank.indexOf(selectedWord);
    const wrongRecord: WrongQuestionRecord | undefined = ok
      ? undefined
      : {
          id: `cd_${t.id}`,
          question: `${t.promptBefore} _____ ${t.promptAfter}`,
          options: [...t.wordBank],
          correctIndex: correctIdx,
          selectedIndex: selectedWordIdx >= 0 ? selectedWordIdx : null,
          selectedText: selectedWord,
          correctText: t.correctWord,
          explanation: t.explanation,
          wrongAtIso: new Date().toISOString(),
          sourceLabel: stageLabel,
          sourceType: 'chuyen_de',
        };
    onTaskResult(t.id, ok, wrongRecord);
  };

  const handleMatchSubmit = (t: ChuyenDeMatchTask) => {
    if (Object.keys(matchedPairs).length < t.pairs.length) return;
    const allCorrect = t.pairs.every((p) => matchedPairs[p.id] === p.right);
    setFeedback({
      correct: allCorrect,
      message: allCorrect
        ? `Hoàn hảo! Bạn đã ghép đúng toàn bộ ${t.pairs.length} cặp. ${t.explanation}`
        : `Có cặp ghép chưa khớp. Hãy kiểm tra lại mối liên hệ giữa hai cột nhé! ${t.explanation}`,
    });
    const correctSummary = t.pairs.map((p, i) => `${i + 1}. ${p.left} → ${p.right}`).join(' | ');
    const chosenSummary = t.pairs
      .map((p, i) => `${i + 1}. ${p.left} → ${matchedPairs[p.id] || '?'}`)
      .join(' | ');
    const wrongRecord: WrongQuestionRecord | undefined = allCorrect
      ? undefined
      : {
          id: `cd_${t.id}`,
          question: `${t.title}: ${t.prompt}`,
          options: [
            correctSummary,
            'Ghép ngẫu nhiên không theo mối liên hệ nội dung gốc',
            'Chỉ chọn một cặp đầu tiên và bỏ qua các cặp còn lại',
            'Đảo ngược toàn bộ thứ tự các vế so với ý nghĩa văn bản',
          ],
          correctIndex: 0,
          selectedIndex: null,
          selectedText: chosenSummary,
          correctText: correctSummary,
          explanation: t.explanation,
          wrongAtIso: new Date().toISOString(),
          sourceLabel: stageLabel,
          sourceType: 'chuyen_de',
        };
    onTaskResult(t.id, allCorrect, wrongRecord);
  };

  const resetLocalTask = () => {
    setSelectedIdx(null);
    setSelectedWord('');
    setActiveLeftId(null);
    setMatchedPairs({});
    setFeedback(null);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-[#2B88FF]/10 text-[#2B88FF] flex items-center justify-center shrink-0">
            {task.type === 'match' ? (
              <Layers className="w-4 h-4" />
            ) : task.type === 'fill' ? (
              <BookOpen className="w-4 h-4" />
            ) : task.type === 'decode' ? (
              <Puzzle className="w-4 h-4" />
            ) : (
              <Target className="w-4 h-4" />
            )}
          </span>
          <div>
            <h4 className="font-bold text-slate-900 text-base">{task.title}</h4>
            <p className="text-xs text-slate-500">{task.visualCaption}</p>
          </div>
        </div>

        {isSolved && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28C76F]">
            <CheckCircle2 className="w-4 h-4" />
            Đã hoàn thành (+{POINTS_PER_TASK} điểm)
          </span>
        )}
      </div>

      {/* MCQ Task */}
      {task.type === 'mcq' && (
        <div className="space-y-3">
          <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
            {task.question}
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {task.options.map((opt, idx) => {
              const active = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setFeedback(null);
                  }}
                  className={`text-left p-3.5 rounded-xl border text-sm transition-colors flex items-start gap-3 cursor-pointer ${
                    active
                      ? 'border-[#2B88FF] bg-[#2B88FF]/10 text-slate-900 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#2B88FF] text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={() => handleMcqOrDecodeSubmit(task)}
              className="px-4 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Kiểm tra đáp án
            </button>
            {feedback && (
              <button
                type="button"
                onClick={resetLocalTask}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Làm lại câu này
              </button>
            )}
          </div>
        </div>
      )}

      {/* Decode Task */}
      {task.type === 'decode' && (
        <div className="space-y-4">
          <p className="text-sm sm:text-base font-semibold text-slate-800">{task.prompt}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {task.clues.map((clue, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-[#2B88FF]/5 border border-[#2B88FF]/20 text-xs sm:text-sm text-slate-700 leading-relaxed"
              >
                <p className="font-bold text-[#2B88FF] mb-1">Dữ kiện #{idx + 1}</p>
                <p>{clue.replace(/^\d+\.\s*/, '')}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-2.5">
            {task.options.map((opt, idx) => {
              const active = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSelectedIdx(idx);
                    setFeedback(null);
                  }}
                  className={`text-left p-3.5 rounded-xl border text-sm transition-colors flex items-start gap-3 cursor-pointer ${
                    active
                      ? 'border-[#2B88FF] bg-[#2B88FF]/10 text-slate-900 font-medium'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#2B88FF] text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {['A', 'B', 'C', 'D'][idx]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={() => handleMcqOrDecodeSubmit(task)}
              className="px-4 py-2 rounded-xl bg-[#2B88FF] hover:bg-[#1E74E6] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Giải mã ngay
            </button>
            {feedback && (
              <button
                type="button"
                onClick={resetLocalTask}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Thử lại
              </button>
            )}
          </div>
        </div>
      )}

      {/* Fill-in-the-blank Task */}
      {task.type === 'fill' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-slate-800 leading-relaxed">
            <span>{task.promptBefore}</span>
            <span
              className={`inline-block min-w-[140px] px-3 py-0.5 mx-1 rounded-lg border text-center font-semibold ${
                selectedWord
                  ? 'border-[#2B88FF] bg-[#2B88FF]/10 text-[#2B88FF]'
                  : 'border-dashed border-slate-400 bg-white text-slate-400'
              }`}
            >
              {selectedWord || '... chọn từ điền ...'}
            </span>
            <span>{task.promptAfter}</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {task.wordBank.map((word) => {
              const active = selectedWord === word;
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    setSelectedWord(word);
                    setFeedback(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#FF7A2F] bg-[#FF7A2F] text-white'
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              disabled={!selectedWord}
              onClick={() => handleFillSubmit(task)}
              className="px-4 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Kiểm tra câu điền
            </button>
            {feedback && (
              <button
                type="button"
                onClick={resetLocalTask}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Chọn lại
              </button>
            )}
          </div>
        </div>
      )}

      {/* Match Task */}
      {task.type === 'match' && (
        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-800">{task.prompt}</p>
          <p className="text-xs text-slate-500">
            Hướng dẫn: Nhấn vào một thẻ ở cột trái, sau đó nhấn vào thẻ tương ứng ở cột phải để ghép cặp.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left column */}
            <div className="space-y-2.5">
              {task.pairs.map((pair, idx) => {
                const isSelected = activeLeftId === pair.id;
                const pairedRight = matchedPairs[pair.id];
                return (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => {
                      setActiveLeftId(pair.id);
                      setFeedback(null);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#FF7A2F] bg-[#FF7A2F]/10 text-slate-900 font-semibold'
                        : pairedRight
                          ? 'border-[#2B88FF]/40 bg-[#2B88FF]/5 text-slate-900'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>
                        <strong className="font-mono text-[#FF7A2F] mr-1.5">{idx + 1}.</strong>
                        {pair.left}
                      </span>
                      {pairedRight && (
                        <span className="text-[11px] font-semibold text-[#2B88FF] shrink-0">
                          Đã ghép
                        </span>
                      )}
                    </div>
                    {pairedRight && (
                      <p className="mt-1.5 text-xs text-[#2B88FF] font-medium">
                        → {pairedRight}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right column */}
            <div className="space-y-2.5">
              {shuffledRightItems.map((rightText, idx) => {
                const assignedLeftEntry = Object.entries(matchedPairs).find(
                  ([, val]) => val === rightText
                );
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (!activeLeftId) return;
                      setMatchedPairs((prev) => {
                        const next = { ...prev };
                        // Remove rightText from any other left item first
                        for (const [k, v] of Object.entries(next)) {
                          if (v === rightText) delete next[k];
                        }
                        next[activeLeftId] = rightText;
                        return next;
                      });
                      setActiveLeftId(null);
                      setFeedback(null);
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                      assignedLeftEntry
                        ? 'border-[#2B88FF]/50 bg-[#2B88FF]/10 text-slate-900 font-medium'
                        : activeLeftId
                          ? 'border-[#FF7A2F]/40 bg-white hover:bg-[#FF7A2F]/5 text-slate-800'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="font-mono font-bold text-[#2B88FF] mr-1.5">
                      {['A', 'B', 'C', 'D'][idx]}.
                    </span>
                    {rightText}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={Object.keys(matchedPairs).length < task.pairs.length}
              onClick={() => handleMatchSubmit(task)}
              className="px-4 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Kiểm tra ghép nối ({Object.keys(matchedPairs).length}/{task.pairs.length})
            </button>
            <button
              type="button"
              onClick={resetLocalTask}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Xóa chọn lại
            </button>
          </div>
        </div>
      )}

      {/* Immediate Feedback Banner */}
      {feedback && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
            feedback.correct
              ? 'border-[#28C76F]/40 bg-[#28C76F]/10 text-slate-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.correct ? (
            <CheckCircle2 className="w-4 h-4 text-[#28C76F] shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}
    </div>
  );
};

export const ChuyenDeHub: React.FC<ChuyenDeHubProps> = ({ user }) => {
  const [progress, setProgress] = useState<ChuyenDeProgress>(() => loadProgress(user.uid));
  const [selectedStageId, setSelectedStageId] = useState<string>(CHUYEN_DE_STAGES[0].id);
  const [showReferenceBoard, setShowReferenceBoard] = useState(false);

  useEffect(() => {
    setProgress(loadProgress(user.uid));
  }, [user.uid]);

  const solvedSet = useMemo(() => new Set(progress.solvedTaskIds), [progress.solvedTaskIds]);

  const completedStagesCount = useMemo(() => {
    return CHUYEN_DE_STAGES.filter((stage) =>
      stage.tasks.every((t) => solvedSet.has(t.id))
    ).length;
  }, [solvedSet]);

  const totalTasksCount = useMemo(
    () => CHUYEN_DE_STAGES.reduce((acc, s) => acc + s.tasks.length, 0),
    []
  );

  const totalScore = progress.solvedTaskIds.length * POINTS_PER_TASK;
  const maxScore = totalTasksCount * POINTS_PER_TASK;

  const activeStageIndex = CHUYEN_DE_STAGES.findIndex((s) => s.id === selectedStageId);
  const activeStage =
    CHUYEN_DE_STAGES[activeStageIndex >= 0 ? activeStageIndex : 0];

  const handleTaskResult = (
    taskId: string,
    correct: boolean,
    wrongRecord?: WrongQuestionRecord
  ) => {
    if (!correct && wrongRecord) {
      addWrongRecords(user.uid, [wrongRecord]);
    }
    setProgress((prev) => {
      const nextSolved = new Set(prev.solvedTaskIds);
      let nextWrong = prev.wrongAttempts;
      if (correct) {
        nextSolved.add(taskId);
      } else {
        nextWrong += 1;
      }
      const next: ChuyenDeProgress = {
        solvedTaskIds: Array.from(nextSolved),
        wrongAttempts: nextWrong,
      };
      saveProgress(user.uid, next);
      return next;
    });
  };

  const handleResetProgress = () => {
    const empty: ChuyenDeProgress = { solvedTaskIds: [], wrongAttempts: 0 };
    setProgress(empty);
    saveProgress(user.uid, empty);
  };

  return (
    <div className="space-y-8">
      {/* Header & Isolated Progress Summary */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#FF7A2F] mb-1.5">
              Hành trình Khám phá Di sản · Dữ liệu tách biệt hoàn toàn với mục Kiến thức
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Chuyên đề: HERITAGE 26 – 32 EXPLORE
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Trọn bộ 7 chặng trải nghiệm sáng tạo di sản (Tiết 26 – Tiết 32). Mỗi chặng gồm phần hệ thống hóa kiến thức kèm minh họa trực quan và 3 thử thách tương tác (ghép nối, điền khuyết, giải mã, tình huống) để xác nhận minh chứng học tập.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowReferenceBoard((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B88FF]/10 hover:bg-[#2B88FF]/20 text-[#2B88FF] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              {showReferenceBoard ? 'Ẩn bảng ảnh 7 chặng' : 'Xem bảng ảnh 7 chặng'}
            </button>
            {progress.solvedTaskIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm lại từ đầu
              </button>
            )}
          </div>
        </div>

        {/* 3 Separate Stats Cards for Chuyên đề */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Chặng đã hoàn thành</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {completedStagesCount} / {CHUYEN_DE_STAGES.length}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Nhiệm vụ đã chinh phục</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {progress.solvedTaskIds.length} / {totalTasksCount}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#2B88FF]/10 text-[#2B88FF] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500">Điểm tích lũy Chuyên đề</p>
              <p className="text-2xl font-bold text-[#28C76F] tabular-nums mt-0.5">
                {totalScore} / {maxScore}
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[#28C76F]/10 text-[#28C76F] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Optional Reference Visual Map */}
        {showReferenceBoard && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
              <img
                src="/assets/aistudio/A_nh_chu_p_Ma_n_hi_nh_2026-12-01_lu_c_00.23.45_f0ed59eb.png"
                alt="Bản đồ 7 Chặng HERITAGE 26-32 EXPLORE"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col justify-between p-4">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] mb-3">
                <img
                  src="/assets/aistudio/dau-truong-van-hoc-anh-dong_9b0d4bde.png"
                  alt="Minh họa Di sản Văn học"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-600">
                <ImageIcon className="w-4 h-4 text-[#FF7A2F] shrink-0 mt-0.5" />
                <span>
                  Mỗi chặng được xác nhận sau khi hoàn thành đầy đủ 3 minh chứng học tập tương ứng trong phần nhiệm vụ bên dưới.
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 7 Heritage Explore Stage Selector Grid */}
      <section aria-label="Danh sách 7 chặng chuyên đề">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CHUYEN_DE_STAGES.map((stage) => {
            const solvedInStage = stage.tasks.filter((t) => solvedSet.has(t.id)).length;
            const isStageDone = solvedInStage === stage.tasks.length;
            const isSelected = stage.id === activeStage.id;
            const accent = getAccentClasses(stage.accent);

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageId(stage.id)}
                className={`text-left bg-white rounded-2xl p-5 border transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? `border-2 ${accent.borderSoft} ring-2 ${accent.ring}/20 shadow-sm`
                    : 'border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="w-12 h-12 rounded-full border-2 border-dashed flex flex-col items-center justify-center shrink-0"
                    style={{ borderColor: accent.hex }}
                  >
                    <span className="text-[7px] font-bold uppercase text-slate-500 leading-none">
                      HERITAGE
                    </span>
                    <span className="font-display text-sm font-bold text-slate-900 tabular-nums leading-tight">
                      {stage.number}
                    </span>
                  </div>

                  {isStageDone ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28C76F]">
                      <CheckCircle2 className="w-4 h-4" />
                      Hoàn thành
                    </span>
                  ) : (
                    <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                      {solvedInStage}/{stage.tasks.length}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 text-base leading-snug">
                    {stage.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">{stage.subtitle}</p>
                </div>
              </button>
            );
          })}

          {/* 8th Summary Card mirroring 0/7 tile in reference layout */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col items-center justify-center text-center gap-2">
            <div className="w-11 h-11 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {completedStagesCount}/{CHUYEN_DE_STAGES.length}
            </p>
            <p className="text-xs font-medium text-slate-600">Chặng đã hoàn thành</p>
          </div>
        </div>
      </section>

      {/* Active Stage Content + Interactive Tasks */}
      <section className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <span className="text-xs font-semibold text-slate-500">
              Tiết {activeStage.number} / 32 · Tiến độ chặng này:{' '}
              <strong className="text-slate-900 tabular-nums">
                {activeStage.tasks.filter((t) => solvedSet.has(t.id)).length}/{activeStage.tasks.length} nhiệm vụ
              </strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeStageIndex <= 0}
                onClick={() =>
                  setSelectedStageId(CHUYEN_DE_STAGES[Math.max(0, activeStageIndex - 1)].id)
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Chặng trước
              </button>
              <button
                type="button"
                disabled={activeStageIndex >= CHUYEN_DE_STAGES.length - 1}
                onClick={() =>
                  setSelectedStageId(
                    CHUYEN_DE_STAGES[
                      Math.min(CHUYEN_DE_STAGES.length - 1, activeStageIndex + 1)
                    ].id
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Chặng tiếp
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <StageVisualCard stage={activeStage} />

          {/* Knowledge Summary for Active Stage */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Nội dung trọng tâm & Ghi nhớ nhanh
            </h3>
            <ul className="space-y-2">
              {activeStage.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-md bg-[#2B88FF]/10 text-[#2B88FF] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">Từ khóa: </span>
              {activeStage.keywords.join(' · ')}
            </div>
          </div>
        </div>

        {/* Interactive Mission Set for Active Stage */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Nhiệm vụ tương tác — {activeStage.title} ({activeStage.tasks.length} thử thách)
          </h3>

          {activeStage.tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              stageLabel={`Chuyên đề · ${activeStage.badgeCode}: ${activeStage.title}`}
              isSolved={solvedSet.has(task.id)}
              onTaskResult={handleTaskResult}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
