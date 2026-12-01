import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Coins,
  Flame,
  RefreshCw,
  Target,
  Trophy,
  ArrowRight,
  Layers,
} from 'lucide-react';
import {
  DECKS,
  TOTAL_QUESTION_COUNT,
  getQuestionsByDeck,
  getQuestionsByTopic,
} from '../data/questions';
import { TOPICS } from '../data/topics';
import { getMergedWrongRecords } from '../lib/wrongQuestionsStore';
import type { UserProfile } from '../types';

interface HomeDashboardProps {
  user: UserProfile;
  onExploreTopics: () => void;
  onStartTopic: (topicId: string) => void;
  onStartDeck: (deckId: string) => void;
  onStartArena: () => void;
  onStartWrongReview: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  user,
  onExploreTopics,
  onStartTopic,
  onStartDeck,
  onStartArena,
  onStartWrongReview,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const conqueredCount = user.conqueredQuestionIds.length;
  const wrongCount = getMergedWrongRecords(user.uid, user.wrongQuestionIds).length;
  const progressPercent = Math.min(
    100,
    Math.round((conqueredCount / TOTAL_QUESTION_COUNT) * 100)
  );

  return (
    <div className="space-y-8">
      {/* Hero Section: 2 balanced columns */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
                <span>Xin chào, {user.fullName}</span>
                <span aria-hidden="true">·</span>
                {user.role === 'teacher' ? (
                  <span className="text-[#2B88FF] font-semibold">
                    Chế độ Giảng viên (Kiểm tra đề không lưu vào bảng điểm SV)
                  </span>
                ) : (
                  <>
                    <span>Lớp {user.className}</span>
                    <span aria-hidden="true">·</span>
                    <span>GVHD: {user.teacherName}</span>
                  </>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] mb-4 text-balance">
                ĐẤU TRƯỜNG VĂN HỌC
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-[#FF7A2F] mb-3">
                Chinh phục kiến thức – Bứt phá điểm 10
              </p>

              <p className="text-slate-600 text-base leading-relaxed max-w-2xl mb-8">
                Hệ thống luyện tập tương tác với {TOTAL_QUESTION_COUNT} câu hỏi trắc nghiệm chuyên sâu theo từng tác phẩm, chế độ Đấu trường 30 câu bấm giờ thực chiến và tính năng tự động gom câu sai để ôn luyện hiệu quả.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartArena}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trophy className="w-4 h-4" />
                Vào Đấu trường 30 câu
              </button>

              <button
                type="button"
                onClick={onExploreTopics}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2B88FF]/10 hover:bg-[#2B88FF]/20 text-[#2B88FF] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Học theo kiến thức & bộ đề
              </button>
            </div>
          </div>

          {/* Right Column: Literary Banner Frame */}
          <div className="lg:col-span-5">
            <div className="w-full h-full min-h-[240px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center">
              {!imgFailed ? (
                <img
                  src="/assets/aistudio/dau-truong-van-hoc-anh-dong_9b0d4bde.png"
                  alt="Đấu Trường Văn Học"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="p-8 text-center">
                  <Award className="w-16 h-16 text-[#FF7A2F] mx-auto mb-3" />
                  <p className="font-display font-bold text-slate-800 text-lg">
                    Kho Tàng Văn Học Việt Nam
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {TOTAL_QUESTION_COUNT} câu hỏi · 4 phần kiến thức · 8 bộ đề LIT201
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Achievement Stats Cards */}
      <section aria-label="Thống kê thành tích">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Tổng Xu Tri Thức */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-600">Tổng Xu Tri Thức</span>
              <div className="w-10 h-10 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
                <Coins className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 tabular-nums">
              {user.coins.toLocaleString('vi-VN')}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              +10 xu cho mỗi câu trả lời đúng
            </p>
          </div>

          {/* Card 2: Chuỗi Ngày Học */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-600">Chuỗi Ngày Học</span>
              <div className="w-10 h-10 rounded-xl bg-[#28C76F]/10 text-[#28C76F] flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 tabular-nums">
              {user.streakDays} ngày
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Duy trì thói quen luyện đề mỗi ngày
            </p>
          </div>

          {/* Card 3: Số Câu Đã Chinh Phục */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-slate-600">
                Số Câu Đã Chinh Phục
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#2B88FF]/10 text-[#2B88FF] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900 tabular-nums">
              {conqueredCount} / {TOTAL_QUESTION_COUNT}
            </p>
            <div className="mt-3 w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#2B88FF] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Card 4: Câu Cần Ôn Lại */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-600">Câu Cần Ôn Lại</span>
                <div className="w-10 h-10 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
                  <RefreshCw className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-bold text-slate-900 tabular-nums">
                {wrongCount} câu
              </p>
            </div>
            <div className="mt-3">
              {wrongCount > 0 ? (
                <button
                  type="button"
                  onClick={onStartWrongReview}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7A2F] hover:text-[#EA671D] cursor-pointer"
                >
                  Ôn tập câu sai ngay
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <p className="text-xs text-[#28C76F] font-medium">
                  Chưa có câu sai cần ôn lại
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Topics Quick Access */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Lộ trình kiến thức trọng tâm
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chọn phần kiến thức để ôn tập nội dung cốt lõi và làm bộ câu hỏi luyện tập riêng.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreTopics}
            className="text-sm font-semibold text-[#2B88FF] hover:text-[#1E74E6] inline-flex items-center gap-1 cursor-pointer"
          >
            Xem toàn bộ kiến thức
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TOPICS.map((topic) => {
            const qCount = getQuestionsByTopic(topic.id).length;
            const accentBtn =
              topic.accentColor === 'orange'
                ? 'text-[#FF7A2F] hover:bg-[#FF7A2F]/10'
                : topic.accentColor === 'blue'
                  ? 'text-[#2B88FF] hover:bg-[#2B88FF]/10'
                  : 'text-[#28C76F] hover:bg-[#28C76F]/10';

            return (
              <div
                key={topic.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-semibold text-slate-700">{topic.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{qCount} câu hỏi</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg leading-snug mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {topic.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 truncate">
                    {topic.authorOrSource}
                  </span>
                  <button
                    type="button"
                    onClick={() => onStartTopic(topic.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${accentBtn}`}
                  >
                    Luyện tập ngay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8 Practice Decks (Bộ đề 01 – 08 LIT201) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Bộ đề ôn luyện LIT201 (Bộ đề 01 – 08)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Tổng hợp 8 bộ đề chuẩn hóa, mỗi bộ gồm 30 câu hỏi trắc nghiệm bao quát cả 4 phần kiến thức.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreTopics}
            className="text-sm font-semibold text-[#2B88FF] hover:text-[#1E74E6] inline-flex items-center gap-1 cursor-pointer"
          >
            Xem chi tiết kho đề
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DECKS.map((deck, idx) => {
            const count = getQuestionsByDeck(deck.id).length;
            const iconColor =
              idx % 3 === 0
                ? 'bg-[#FF7A2F]/10 text-[#FF7A2F]'
                : idx % 3 === 1
                  ? 'bg-[#2B88FF]/10 text-[#2B88FF]'
                  : 'bg-[#28C76F]/10 text-[#28C76F]';

            return (
              <div
                key={deck.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">
                      {deck.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 tabular-nums">
                      {count} câu hỏi tổng hợp
                    </p>
                  </div>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconColor}`}
                  >
                    <Layers className="w-4 h-4" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartDeck(deck.id)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-50 hover:bg-[#2B88FF]/10 text-slate-800 hover:text-[#2B88FF] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Làm bộ đề này
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
