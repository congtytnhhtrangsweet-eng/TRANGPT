import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Play,
  RefreshCw,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  db,
  doc,
  handleFirestoreError,
  OperationType,
  serverTimestamp,
  setDoc,
} from '../lib/firebase';
import {
  clearAllWrongRecords,
  getMergedWrongRecords,
  removeWrongRecordById,
} from '../lib/wrongQuestionsStore';
import type { UserProfile, WrongQuestionRecord } from '../types';

interface WrongQuestionsReviewProps {
  user: UserProfile;
  onProfileUpdated: (updated: UserProfile) => void;
  onGoToTopics: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export const WrongQuestionsReview: React.FC<WrongQuestionsReviewProps> = ({
  user,
  onProfileUpdated,
  onGoToTopics,
}) => {
  const [records, setRecords] = useState<WrongQuestionRecord[]>(() =>
    getMergedWrongRecords(user.uid, user.wrongQuestionIds)
  );
  const [autoRemoveOnCorrect, setAutoRemoveOnCorrect] = useState(true);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  // Per-card inline practice state
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [cardSelectedIdx, setCardSelectedIdx] = useState<Record<string, number>>({});
  const [cardFeedback, setCardFeedback] = useState<
    Record<string, { checked: boolean; correct: boolean }>
  >({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({});

  // Sequential round mode ("Ôn tập theo lượt")
  const [roundActive, setRoundActive] = useState(false);
  const [roundQueue, setRoundQueue] = useState<WrongQuestionRecord[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [roundPick, setRoundPick] = useState<number | null>(null);
  const [roundChecked, setRoundChecked] = useState<boolean>(false);
  const [roundCorrectCount, setRoundCorrectCount] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);

  useEffect(() => {
    setRecords(getMergedWrongRecords(user.uid, user.wrongQuestionIds));
  }, [user.uid, user.wrongQuestionIds]);

  const syncUserWrongIdsToFirestore = async (
    nextWrongIds: string[],
    newlyConqueredId?: string
  ) => {
    const conqueredSet = new Set(user.conqueredQuestionIds);
    if (newlyConqueredId) {
      conqueredSet.add(newlyConqueredId);
    }

    const updatedUser: UserProfile = {
      ...user,
      wrongQuestionIds: nextWrongIds.slice(0, 200),
      conqueredQuestionIds: Array.from(conqueredSet).slice(0, 200),
    };
    onProfileUpdated(updatedUser);

    if (user.role !== 'student') return;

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
  };

  const handleDeleteOne = (id: string) => {
    const nextRecords = removeWrongRecordById(user.uid, id);
    setRecords(nextRecords);
    const nextFirestoreIds = user.wrongQuestionIds.filter((wid) => wid !== id);
    void syncUserWrongIdsToFirestore(nextFirestoreIds);
  };

  const handleClearAll = () => {
    clearAllWrongRecords(user.uid);
    setRecords([]);
    setConfirmClearAll(false);
    setMasteredIds({});
    setCardFeedback({});
    setCardSelectedIdx({});
    void syncUserWrongIdsToFirestore([]);
  };

  const handleCardCheck = (rec: WrongQuestionRecord) => {
    const chosenIdx = cardSelectedIdx[rec.id];
    if (chosenIdx === undefined) return;
    const isCorrect = chosenIdx === rec.correctIndex;

    setCardFeedback((prev) => ({
      ...prev,
      [rec.id]: { checked: true, correct: isCorrect },
    }));

    if (isCorrect) {
      setMasteredIds((prev) => ({ ...prev, [rec.id]: true }));
      if (autoRemoveOnCorrect) {
        removeWrongRecordById(user.uid, rec.id);
        const nextIds = user.wrongQuestionIds.filter((wid) => wid !== rec.id);
        const conqueredId = rec.sourceType === 'kien_thuc' ? rec.id : undefined;
        void syncUserWrongIdsToFirestore(nextIds, conqueredId);
      }
    }
  };

  const handleDismissMasteredCard = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
    if (activeCardId === id) setActiveCardId(null);
  };

  const startRound = () => {
    if (records.length === 0) return;
    setRoundQueue([...records]);
    setRoundIndex(0);
    setRoundPick(null);
    setRoundChecked(false);
    setRoundCorrectCount(0);
    setRoundFinished(false);
    setRoundActive(true);
  };

  const handleRoundCheck = () => {
    const current = roundQueue[roundIndex];
    if (!current || roundPick === null || roundChecked) return;
    setRoundChecked(true);
    const isCorrect = roundPick === current.correctIndex;
    if (isCorrect) {
      setRoundCorrectCount((c) => c + 1);
      setMasteredIds((prev) => ({ ...prev, [current.id]: true }));
      if (autoRemoveOnCorrect) {
        const nextRecords = removeWrongRecordById(user.uid, current.id);
        setRecords(nextRecords);
        const nextIds = user.wrongQuestionIds.filter((wid) => wid !== current.id);
        const conqueredId = current.sourceType === 'kien_thuc' ? current.id : undefined;
        void syncUserWrongIdsToFirestore(nextIds, conqueredId);
      }
    }
  };

  const handleRoundNext = () => {
    if (roundIndex + 1 >= roundQueue.length) {
      setRoundFinished(true);
      return;
    }
    setRoundIndex((i) => i + 1);
    setRoundPick(null);
    setRoundChecked(false);
  };

  const remainingCount = useMemo(() => records.length, [records]);

  // Sequential Round View
  if (roundActive) {
    const current = roundQueue[roundIndex];

    if (roundFinished || !current) {
      return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm max-w-3xl mx-auto space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#28C76F] mb-1">
                Hoàn thành lượt ôn tập câu làm sai
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Tổng kết lượt ôn tập
              </h1>
            </div>
            <button
              type="button"
              onClick={() => {
                setRoundActive(false);
                setRecords(getMergedWrongRecords(user.uid, user.wrongQuestionIds));
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Về danh sách câu sai
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Tổng số câu đã ôn</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
                {roundQueue.length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Trả lời đúng lại</p>
              <p className="text-2xl font-bold text-[#28C76F] tabular-nums mt-1">
                {roundCorrectCount} / {roundQueue.length}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs text-slate-500">Còn lại trong danh sách</p>
              <p className="text-2xl font-bold text-[#FF7A2F] tabular-nums mt-1">
                {records.length} câu
              </p>
            </div>
          </div>
        </div>
      );
    }

    const isCorrect = roundChecked && roundPick === current.correctIndex;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setRoundActive(false);
                setRecords(getMergedWrongRecords(user.uid, user.wrongQuestionIds));
              }}
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
              title="Quay lại danh sách"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="font-bold text-slate-900 text-base sm:text-lg">
                Ôn tập theo lượt các câu làm sai
              </h1>
              <p className="text-xs text-slate-500">
                Nguồn: {current.sourceLabel}
              </p>
            </div>
          </div>

          <span className="font-mono text-sm font-bold text-[#2B88FF] tabular-nums">
            Câu {roundIndex + 1} / {roundQueue.length}
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Làm sai lúc: {formatDateTime(current.wrongAtIso)}</span>
            <span aria-hidden="true">·</span>
            <span className="text-red-600 font-medium">
              Trước đó đã chọn: {current.selectedText}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
            {current.question}
          </h2>

          <div className="space-y-3">
            {current.options.map((opt, idx) => {
              const isSelected = roundPick === idx;
              const isRight = idx === current.correctIndex;

              let style =
                'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800';
              if (!roundChecked && isSelected) {
                style = 'border-[#2B88FF] bg-[#2B88FF]/10 text-slate-900 font-medium';
              } else if (roundChecked && isRight) {
                style = 'border-[#28C76F] bg-[#28C76F]/10 text-slate-900 font-medium';
              } else if (roundChecked && isSelected && !isRight) {
                style = 'border-red-300 bg-red-50 text-red-800';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={roundChecked}
                  onClick={() => setRoundPick(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${style}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      !roundChecked && isSelected
                        ? 'bg-[#2B88FF] text-white'
                        : roundChecked && isRight
                          ? 'bg-[#28C76F] text-white'
                          : roundChecked && isSelected && !isRight
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {OPTION_LABELS[idx] ?? idx + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed pt-0.5 flex-1">
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {roundChecked && (
            <div className="space-y-3">
              <div
                className={`p-4 rounded-xl border text-sm flex items-start gap-2.5 ${
                  isCorrect
                    ? 'border-[#28C76F]/40 bg-[#28C76F]/10 text-slate-900'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-[#28C76F] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                )}
                <span>
                  {isCorrect
                    ? autoRemoveOnCorrect
                      ? 'Chính xác! Câu hỏi này đã được tự động gỡ khỏi danh sách câu làm sai.'
                      : 'Chính xác! Đã đánh dấu hoàn thành ôn tập cho câu hỏi này.'
                    : `Chưa chính xác. Đáp án đúng là: ${current.correctText}`}
                </span>
              </div>

              {current.explanation && (
                <div className="p-3.5 rounded-xl bg-[#2B88FF]/5 border border-[#2B88FF]/20 text-sm text-slate-700">
                  <span className="font-semibold text-[#2B88FF]">Giải thích: </span>
                  {current.explanation}
                </div>
              )}
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            {!roundChecked ? (
              <button
                type="button"
                disabled={roundPick === null}
                onClick={handleRoundCheck}
                className="px-5 py-2.5 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
              >
                Kiểm tra đáp án
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRoundNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B88FF] hover:bg-[#1E74E6] text-white text-sm font-semibold cursor-pointer"
              >
                {roundIndex + 1 >= roundQueue.length ? 'Xem tổng kết' : 'Câu tiếp theo'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div>
            <p className="text-xs font-semibold text-[#FF7A2F] mb-1.5">
              Tự động tổng hợp từ quá trình làm bài · Đồng bộ bền vững
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Ôn tập lại câu làm sai
            </h1>
            <p className="text-sm text-slate-600 mt-2 max-w-2xl">
              Lưu lại đầy đủ câu hỏi, các lựa chọn, đáp án bạn từng chọn, đáp án đúng, giải thích và thời điểm làm sai để bạn chủ động làm lại từng câu hoặc ôn theo lượt.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {remainingCount > 0 && (
              <>
                <button
                  type="button"
                  onClick={startRound}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Làm lại theo lượt ({remainingCount} câu)
                </button>

                {!confirmClearAll ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClearAll(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-700 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Xóa toàn bộ
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200">
                    <span className="text-xs font-medium text-red-700">Xác nhận xóa hết?</span>
                    <button
                      type="button"
                      onClick={handleClearAll}
                      className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Xóa hết
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClearAll(false)}
                      className="px-2 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Auto-remove toggle & stats */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <RefreshCw className="w-4 h-4 text-[#FF7A2F]" />
            <span>
              Hiện có <strong className="tabular-nums text-slate-900">{remainingCount}</strong> câu cần ôn tập lại
            </span>
          </div>

          <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={autoRemoveOnCorrect}
              onChange={(e) => setAutoRemoveOnCorrect(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#28C76F] focus:ring-[#28C76F] cursor-pointer"
            />
            <span>Tự động gỡ câu khỏi danh sách khi trả lời đúng lại</span>
          </label>
        </div>
      </section>

      {/* Empty State */}
      {records.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#28C76F]/10 text-[#28C76F] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Tuyệt vời! Bạn chưa có câu làm sai nào cần ôn lại
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-lg mx-auto">
              Trong quá trình luyện tập ở mục Kiến thức, Bộ đề LIT201 hoặc Chuyên đề, bất kỳ câu nào bạn trả lời sai sẽ tự động được lưu tại đây.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToTopics}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B88FF] hover:bg-[#1E74E6] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Luyện tập ngay trong mục Kiến thức
          </button>
        </div>
      ) : (
        /* Wrong Questions List */
        <div className="space-y-4">
          {records.map((rec, idx) => {
            const isPracticing = activeCardId === rec.id;
            const fb = cardFeedback[rec.id];
            const isMastered = Boolean(masteredIds[rec.id]);
            const isRevealed = Boolean(revealedIds[rec.id]) || Boolean(fb?.checked);
            const pickedIdx = cardSelectedIdx[rec.id];

            return (
              <div
                key={rec.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
              >
                {/* Metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="font-bold text-slate-800 tabular-nums">
                      Câu #{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#2B88FF]">{rec.sourceLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDateTime(rec.wrongAtIso)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isMastered && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28C76F]">
                        <CheckCircle2 className="w-4 h-4" />
                        Đã ôn đúng
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeleteOne(rec.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      title="Xóa câu này khỏi danh sách"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Xóa
                    </button>
                  </div>
                </div>

                {/* Question text */}
                <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                  {rec.question}
                </h2>

                {/* Previous wrong answer summary */}
                <div className="p-3 rounded-xl bg-red-50/70 border border-red-200/80 text-xs sm:text-sm text-red-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>
                    <strong className="font-semibold">Đáp án bạn đã chọn trước đó:</strong>{' '}
                    {rec.selectedText}
                  </span>
                </div>

                {/* Action buttons when not actively practicing inline */}
                {!isPracticing ? (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCardId(rec.id);
                        setCardFeedback((prev) => {
                          const next = { ...prev };
                          delete next[rec.id];
                          return next;
                        });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Làm lại câu này
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({ ...prev, [rec.id]: !prev[rec.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2B88FF]/10 hover:bg-[#2B88FF]/20 text-[#2B88FF] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {revealedIds[rec.id] ? 'Ẩn đáp án & giải thích' : 'Xem đáp án & giải thích'}
                    </button>
                  </div>
                ) : (
                  /* Inline Interactive Practice */
                  <div className="space-y-3 pt-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {rec.options.map((opt, oIdx) => {
                        const isSelected = pickedIdx === oIdx;
                        const isRightOption = oIdx === rec.correctIndex;

                        let style =
                          'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-800';
                        if (!fb?.checked && isSelected) {
                          style = 'border-[#2B88FF] bg-[#2B88FF]/10 text-slate-900 font-medium';
                        } else if (fb?.checked && isRightOption) {
                          style = 'border-[#28C76F] bg-[#28C76F]/10 text-slate-900 font-medium';
                        } else if (fb?.checked && isSelected && !isRightOption) {
                          style = 'border-red-300 bg-red-50 text-red-800';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={Boolean(fb?.checked)}
                            onClick={() =>
                              setCardSelectedIdx((prev) => ({ ...prev, [rec.id]: oIdx }))
                            }
                            className={`text-left p-3.5 rounded-xl border text-sm transition-colors flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${style}`}
                          >
                            <span
                              className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                                !fb?.checked && isSelected
                                  ? 'bg-[#2B88FF] text-white'
                                  : fb?.checked && isRightOption
                                    ? 'bg-[#28C76F] text-white'
                                    : fb?.checked && isSelected && !isRightOption
                                      ? 'bg-red-600 text-white'
                                      : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {OPTION_LABELS[oIdx] ?? oIdx + 1}
                            </span>
                            <span className="flex-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {!fb?.checked ? (
                        <button
                          type="button"
                          disabled={pickedIdx === undefined}
                          onClick={() => handleCardCheck(rec)}
                          className="px-4 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer disabled:cursor-not-allowed"
                        >
                          Kiểm tra đáp án
                        </button>
                      ) : (
                        <>
                          {!fb.correct && (
                            <button
                              type="button"
                              onClick={() => {
                                setCardFeedback((prev) => {
                                  const next = { ...prev };
                                  delete next[rec.id];
                                  return next;
                                });
                                setCardSelectedIdx((prev) => {
                                  const next = { ...prev };
                                  delete next[rec.id];
                                  return next;
                                });
                              }}
                              className="px-4 py-2 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-xs font-semibold cursor-pointer"
                            >
                              Thử lại câu này
                            </button>
                          )}
                          {fb.correct && autoRemoveOnCorrect && (
                            <button
                              type="button"
                              onClick={() => handleDismissMasteredCard(rec.id)}
                              className="px-4 py-2 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] text-white text-xs font-semibold cursor-pointer"
                            >
                              Ẩn câu đã hoàn thành khỏi danh sách
                            </button>
                          )}
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => setActiveCardId(null)}
                        className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        Đóng
                      </button>
                    </div>
                  </div>
                )}

                {/* Inline feedback & explanation */}
                {fb?.checked && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 ${
                      fb.correct
                        ? 'border-[#28C76F]/40 bg-[#28C76F]/10 text-slate-900'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {fb.correct ? (
                      <CheckCircle2 className="w-4 h-4 text-[#28C76F] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {fb.correct
                        ? autoRemoveOnCorrect
                          ? 'Chính xác! Câu này đã được tự động gỡ khỏi danh sách lưu trữ.'
                          : 'Chính xác! Bạn đã ôn xong câu này.'
                        : `Chưa chính xác. Đáp án đúng là: ${rec.correctText}`}
                    </span>
                  </div>
                )}

                {isRevealed && (
                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-[#28C76F]/10 border border-[#28C76F]/30 text-xs sm:text-sm text-slate-900">
                      <span className="font-semibold text-[#198754]">Đáp án đúng: </span>
                      {rec.correctText}
                    </div>
                    {rec.explanation && (
                      <div className="p-3.5 rounded-xl bg-[#2B88FF]/5 border border-[#2B88FF]/20 text-xs sm:text-sm text-slate-700">
                        <span className="font-semibold text-[#2B88FF]">Giải thích: </span>
                        {rec.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
