import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Layers, Play, RefreshCw, Trophy } from 'lucide-react';
import { TOPICS } from '../data/topics';
import { DECKS, getQuestionsByDeck, getQuestionsByTopic, TOTAL_QUESTION_COUNT } from '../data/questions';

interface TopicsLibraryProps {
  wrongQuestionCount: number;
  onStartTopic: (topicId: string) => void;
  onStartDeck: (deckId: string) => void;
  onStartArena: () => void;
  onStartWrongReview: () => void;
}

export const TopicsLibrary: React.FC<TopicsLibraryProps> = ({
  wrongQuestionCount,
  onStartTopic,
  onStartDeck,
  onStartArena,
  onStartWrongReview,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(TOPICS[0].id);

  return (
    <div className="space-y-8">
      {/* Header & Arena Callout */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-[#2B88FF] mb-1.5">
            Kho kiến thức & Ngân hàng {TOTAL_QUESTION_COUNT} câu hỏi
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            4 Chuyên đề Trọng tâm & 8 Bộ đề LIT201
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            Mỗi chuyên đề cung cấp phần tóm tắt kiến thức cốt lõi, hệ thống từ khóa trọng tâm và bộ 50 câu hỏi luyện tập có giải thích chi tiết từng đáp án, cùng 8 bộ đề chuẩn hóa.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {wrongQuestionCount > 0 && (
            <button
              type="button"
              onClick={onStartWrongReview}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF7A2F]/10 hover:bg-[#FF7A2F]/20 text-[#FF7A2F] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Ôn tập {wrongQuestionCount} câu sai
            </button>
          )}
          <button
            type="button"
            onClick={onStartArena}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            Thi thử 50 câu ngẫu nhiên
          </button>
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TOPICS.map((topic) => {
          const questions = getQuestionsByTopic(topic.id);
          const isExpanded = expandedId === topic.id;

          const buttonColor =
            topic.accentColor === 'orange'
              ? 'bg-[#FF7A2F] hover:bg-[#EA671D]'
              : topic.accentColor === 'blue'
                ? 'bg-[#2B88FF] hover:bg-[#1E74E6]'
                : 'bg-[#28C76F] hover:bg-[#22AE60]';

          return (
            <div
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">{topic.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.genre}</span>
                  </div>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    {questions.length} câu
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-slate-900 leading-snug mb-1.5">
                  {topic.title}
                </h2>
                <p className="text-xs text-slate-500 mb-4">{topic.authorOrSource}</p>

                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {topic.summary}
                </p>

                {/* Expandable Keywords Section */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B88FF] hover:text-[#1E74E6] mb-3 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  {isExpanded ? 'Ẩn từ khóa trọng tâm' : 'Xem từ khóa trọng tâm'}
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-4">
                    <p className="text-xs font-semibold text-slate-700 mb-1.5">
                      Từ khóa cần ghi nhớ:
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {topic.keywords.join(' · ')}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Có giải thích đáp án & gợi ý
                </span>
                <button
                  type="button"
                  onClick={() => onStartTopic(topic.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${buttonColor}`}
                >
                  <Play className="w-3.5 h-3.5" />
                  Luyện chuyên đề
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 8 Practice Decks Section */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#FF7A2F] mb-1">
            Ngân hàng đề luyện tập tổng hợp
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            8 Bộ đề Ôn luyện LIT201 (30 câu / bộ đề)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Luyện tập trọn vẹn từ Bộ đề 01 đến Bộ đề 08 với hệ thống trộn phương án và giải thích chi tiết.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DECKS.map((deck, idx) => {
            const deckQuestions = getQuestionsByDeck(deck.id);
            const btnStyle =
              idx % 3 === 0
                ? 'bg-[#FF7A2F] hover:bg-[#EA671D]'
                : idx % 3 === 1
                  ? 'bg-[#2B88FF] hover:bg-[#1E74E6]'
                  : 'bg-[#28C76F] hover:bg-[#22AE60]';

            return (
              <div
                key={deck.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                      <Layers className="w-3.5 h-3.5 text-[#2B88FF]" />
                      Đề {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono font-semibold text-slate-700 tabular-nums">
                      {deckQuestions.length} câu
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">
                    {deck.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Tổng hợp kiến thức 4 chuyên đề trọng tâm
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartDeck(deck.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-semibold transition-colors cursor-pointer ${btnStyle}`}
                >
                  <Play className="w-3.5 h-3.5" />
                  Luyện bộ đề
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
