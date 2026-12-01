import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import type { ShuffledQuestion } from '../data/questions';
import {
  addDoc,
  collection,
  db,
  doc,
  handleFirestoreError,
  OperationType,
  serverTimestamp,
  setDoc,
} from '../lib/firebase';
import { addWrongRecords } from '../lib/wrongQuestionsStore';
import type { QuizMode, UserProfile, WrongQuestionRecord } from '../types';

interface QuizRunnerProps {
  user: UserProfile;
  examId: string;
  examTitle: string;
  mode: QuizMode;
  questions: ShuffledQuestion[];
  onExit: () => void;
  onProfileUpdated: (updated: UserProfile) => void;
  onRetry?: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDurationLabel(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s} giây`;
  return `${m} phút ${String(s).padStart(2, '0')} giây`;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({
  user,
  examId,
  examTitle,
  mode,
  questions,
  onExit,
  onProfileUpdated,
  onRetry,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  const submitQuiz = useCallback(async () => {
    if (submitted || saving) return;
    setConfirmSubmitOpen(false);
    setSubmitted(true);
    setSaveError('');

    const totalQuestions = questions.length;
    const correctIds: string[] = [];
    const wrongIds: string[] = [];
    const wrongDetails: WrongQuestionRecord[] = [];
    const nowIso = new Date().toISOString();

    for (const q of questions) {
      const selected = answers[q.id];
      if (selected === q.shuffledCorrectIndex) {
        correctIds.push(q.id);
      } else {
        wrongIds.push(q.id);
        const chosenText =
          selected !== undefined ? q.shuffledOptions[selected] : 'Chưa chọn đáp án';
        wrongDetails.push({
          id: q.id,
          question: q.question,
          options: [...q.shuffledOptions],
          correctIndex: q.shuffledCorrectIndex,
          selectedIndex: selected !== undefined ? selected : null,
          selectedText: chosenText,
          correctText: q.shuffledOptions[q.shuffledCorrectIndex],
          explanation: q.explanation,
          wrongAtIso: nowIso,
          sourceLabel: examTitle,
          sourceType: 'kien_thuc',
        });
      }
    }

    if (wrongDetails.length > 0) {
      addWrongRecords(user.uid, wrongDetails);
    }

    const correctCount = correctIds.length;
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 10 * 10) / 10;
    const accuracy = Math.round((correctCount / totalQuestions) * 100);
    const coinsReward = correctCount * 10;
    setEarnedCoins(coinsReward);

    // Teacher preview mode: DO NOT save garbage data to student scores
    if (user.role === 'teacher') {
      return;
    }

    setSaving(true);
    try {
      const nowIso = new Date().toISOString();
      const attemptPayload = {
        uid: user.uid,
        fullName: user.fullName.slice(0, 100),
        email: user.email.toLowerCase().slice(0, 150),
        className: (user.className || 'Chưa phân lớp').slice(0, 50),
        teacherName: (user.teacherName || 'Giáo viên').slice(0, 100),
        examId: examId.slice(0, 80),
        examTitle: examTitle.slice(0, 150),
        mode,
        completedAt: serverTimestamp(),
        completedAtIso: nowIso,
        durationSeconds: elapsedSeconds,
        duration: formatDurationLabel(elapsedSeconds).slice(0, 30),
        correctCount,
        wrongCount,
        totalQuestions,
        score,
        accuracy,
        wrongQuestionIds: wrongIds.slice(0, 200),
        correctQuestionIds: correctIds.slice(0, 200),
      };

      try {
        await addDoc(collection(db, 'quizAttempts'), attemptPayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'quizAttempts');
      }

      // Merge conquered and wrong question sets accurately
      const conqueredSet = new Set(user.conqueredQuestionIds);
      for (const cid of correctIds) conqueredSet.add(cid);

      const wrongSet = new Set(user.wrongQuestionIds);
      for (const cid of correctIds) wrongSet.delete(cid);
      for (const wid of wrongIds) wrongSet.add(wid);

      const today = new Date().toISOString().slice(0, 10);
      const updatedUser: UserProfile = {
        ...user,
        coins: user.coins + coinsReward,
        lastStudyDate: today,
        conqueredQuestionIds: Array.from(conqueredSet).slice(0, 200),
        wrongQuestionIds: Array.from(wrongSet).slice(0, 200),
      };

      try {
        await setDoc(doc(db, 'users', user.uid), {
          uid: updatedUser.uid,
          fullName: updatedUser.fullName,
          email: updatedUser.email,
          authEmail: updatedUser.authEmail || updatedUser.email,
          className: updatedUser.className,
          teacherName: updatedUser.teacherName,
          role: 'student',
          coins: updatedUser.coins,
          streakDays: updatedUser.streakDays,
          lastStudyDate: updatedUser.lastStudyDate,
          conqueredQuestionIds: updatedUser.conqueredQuestionIds,
          wrongQuestionIds: updatedUser.wrongQuestionIds,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      }

      onProfileUpdated(updatedUser);
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? 'Không thể lưu kết quả lên máy chủ. Vui lòng kiểm tra kết nối.'
          : 'Lỗi đồng bộ dữ liệu.'
      );
    } finally {
      setSaving(false);
    }
  }, [
    answers,
    elapsedSeconds,
    examId,
    examTitle,
    mode,
    onProfileUpdated,
    questions,
    saving,
    submitted,
    user,
  ]);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const results = useMemo(() => {
    const total = questions.length;
    let correct = 0;
    for (const q of questions) {
      if (answers[q.id] === q.shuffledCorrectIndex) correct++;
    }
    const wrong = total - correct;
    const score = Math.round((correct / total) * 10 * 10) / 10;
    const accuracy = Math.round((correct / total) * 100);
    return { total, correct, wrong, score, accuracy };
  }, [answers, questions]);

  if (!currentQuestion) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
        <p className="text-slate-600 mb-4">Không có câu hỏi nào trong chế độ này.</p>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 rounded-xl bg-[#2B88FF] text-white text-sm font-semibold cursor-pointer"
        >
          Quay lại
        </button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        {/* Result Summary Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <p className="text-xs font-semibold text-[#2B88FF] mb-1">
                Kết quả hoàn thành bài thi
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {examTitle}
              </h1>
              {user.role === 'teacher' && (
                <p className="mt-2 text-xs font-semibold text-[#2B88FF]">
                  Chế độ Giảng viên kiểm tra đề — Kết quả không lưu vào bảng điểm sinh viên.
                </p>
              )}
              {saving && (
                <p className="mt-2 text-xs text-slate-500">
                  Đang đồng bộ kết quả lên Firebase Firestore...
                </p>
              )}
              {saveError && (
                <p className="mt-2 text-xs text-red-600 font-medium">{saveError}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2B88FF]/10 hover:bg-[#2B88FF]/20 text-[#2B88FF] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Làm đề khác
                </button>
              )}
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Quay lại bảng điều khiển
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Điểm hệ 10</p>
              <p className="text-2xl font-bold text-[#FF7A2F] tabular-nums">
                {results.score.toFixed(1)}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Số câu đúng</p>
              <p className="text-2xl font-bold text-[#28C76F] tabular-nums">
                {results.correct} / {results.total}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Số câu sai</p>
              <p className="text-2xl font-bold text-red-600 tabular-nums">
                {results.wrong}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500 mb-1">Độ chính xác</p>
              <p className="text-2xl font-bold text-[#2B88FF] tabular-nums">
                {results.accuracy}%
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 col-span-2 sm:col-span-1">
              <p className="text-xs text-slate-500 mb-1">Xu thưởng</p>
              <p className="text-2xl font-bold text-[#FF7A2F] tabular-nums">
                +{user.role === 'teacher' ? 0 : earnedCoins}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Explanations */}
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Chi tiết đáp án & Giải thích ({questions.length} câu)
          </h2>

          {questions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.shuffledCorrectIndex;

            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="text-slate-700 tabular-nums">Câu {idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-[#28C76F]">
                        <CheckCircle2 className="w-4 h-4" />
                        Trả lời đúng
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-red-600">
                        <XCircle className="w-4 h-4" />
                        {chosen === undefined ? 'Chưa chọn đáp án' : 'Trả lời sai'}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-base font-semibold text-slate-900 leading-relaxed mb-4">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-4">
                  {q.shuffledOptions.map((opt, oIdx) => {
                    const isRightOption = oIdx === q.shuffledCorrectIndex;
                    const isUserPick = oIdx === chosen;

                    let cardStyle = 'border-slate-200 bg-slate-50 text-slate-700';
                    if (isRightOption) {
                      cardStyle = 'border-[#28C76F] bg-[#28C76F]/10 text-slate-900 font-medium';
                    } else if (isUserPick && !isRightOption) {
                      cardStyle = 'border-red-300 bg-red-50 text-red-800';
                    }

                    return (
                      <div
                        key={oIdx}
                        className={`p-3 rounded-xl border text-sm flex items-start gap-2.5 ${cardStyle}`}
                      >
                        <span className="font-mono font-bold shrink-0">
                          {OPTION_LABELS[oIdx]}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {isRightOption && (
                          <CheckCircle2 className="w-4 h-4 text-[#28C76F] shrink-0 mt-0.5" />
                        )}
                        {isUserPick && !isRightOption && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-[#2B88FF]/5 border border-[#2B88FF]/20 text-sm text-slate-700">
                  <span className="font-semibold text-[#2B88FF]">Giải thích: </span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quiz Top Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
            title="Thoát bài làm"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-bold text-slate-900 text-base sm:text-lg leading-snug">
              {examTitle}
            </h1>
            <p className="text-xs text-slate-500 tabular-nums">
              Đã trả lời {answeredCount} / {questions.length} câu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-mono font-semibold tabular-nums">
            <Clock className="w-4 h-4" />
            {formatTimer(elapsedSeconds)}
          </div>

          <button
            type="button"
            onClick={() => setConfirmSubmitOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Nộp bài
          </button>
        </div>
      </div>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Center Question Card */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="text-sm font-bold text-[#2B88FF] tabular-nums">
              Câu {currentIndex + 1} / {questions.length}
            </span>

            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7A2F] hover:text-[#EA671D] cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              {showHint ? 'Ẩn gợi ý' : 'Xem gợi ý'}
            </button>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed mb-5">
            {currentQuestion.question}
          </h2>

          {showHint && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#FF7A2F]/10 border border-[#FF7A2F]/25 text-sm text-slate-800">
              <span className="font-semibold text-[#FF7A2F]">Gợi ý tư duy: </span>
              {currentQuestion.hint}
            </div>
          )}

          <div className="space-y-3">
            {currentQuestion.shuffledOptions.map((optionText, idx) => {
              const isSelected = answers[currentQuestion.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))
                  }
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'border-[#2B88FF] bg-[#2B88FF]/10 text-slate-900'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#2B88FF] text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {OPTION_LABELS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed pt-0.5">
                    {optionText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setCurrentIndex((i) => Math.max(0, i - 1));
                setShowHint(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              Câu trước
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2B88FF] hover:bg-[#1E74E6] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Câu tiếp theo
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Hoàn thành & Nộp bài
              </button>
            )}
          </div>
        </div>

        {/* Right Question Navigator Grid */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Danh sách câu hỏi
          </h3>
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowHint(false);
                  }}
                  className={`h-9 rounded-lg font-mono text-xs font-semibold tabular-nums border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#FF7A2F] bg-[#FF7A2F] text-white'
                      : isAnswered
                        ? 'border-[#28C76F]/50 bg-[#28C76F]/15 text-[#198754]'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Đã chọn: {answeredCount}</span>
            <span>Còn lại: {questions.length - answeredCount}</span>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-lg">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Xác nhận nộp bài?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Bạn đã hoàn thành{' '}
                  <strong className="tabular-nums">
                    {answeredCount}/{questions.length}
                  </strong>{' '}
                  câu hỏi.{' '}
                  {answeredCount < questions.length &&
                    'Các câu chưa chọn sẽ tính là chưa đúng.'}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={() => void submitQuiz()}
                className="px-5 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] text-white text-sm font-semibold cursor-pointer"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
