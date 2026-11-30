import React, { useEffect, useMemo, useState } from 'react';
import { Award, BarChart3, Clock, History } from 'lucide-react';
import {
  auth,
  collection,
  db,
  handleFirestoreError,
  onSnapshot,
  OperationType,
  query,
  where,
} from '../lib/firebase';
import type { QuizAttempt, UserProfile } from '../types';

interface StudentHistoryProps {
  user: UserProfile;
}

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

export const StudentHistory: React.FC<StudentHistoryProps> = ({ user }) => {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fbUser = auth.currentUser;
    if (!fbUser) {
      setLoading(false);
      return;
    }

    const normalizedStudentEmail = user.email.toLowerCase();
    const authEmail = (fbUser.email || '').toLowerCase();

    // Query by verified email when it matches Firebase Auth email (cross-device sync),
    // otherwise fall back cleanly to uid constraint permitted by firestore.rules
    const q =
      fbUser.emailVerified && normalizedStudentEmail === authEmail
        ? query(
            collection(db, 'quizAttempts'),
            where('email', '==', normalizedStudentEmail)
          )
        : query(collection(db, 'quizAttempts'), where('uid', '==', fbUser.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: QuizAttempt[] = snapshot.docs.map((d) => {
          const data = d.data() as Omit<QuizAttempt, 'id'>;
          return { id: d.id, ...data };
        });
        list.sort((a, b) =>
          (b.completedAtIso || '').localeCompare(a.completedAtIso || '')
        );
        setAttempts(list);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        handleFirestoreError(error, OperationType.LIST, 'quizAttempts');
      }
    );

    return () => unsubscribe();
  }, [user.email, user.uid]);

  const stats = useMemo(() => {
    const totalAttempts = attempts.length;
    if (totalAttempts === 0) {
      return { totalAttempts: 0, avgScore: 0, maxScore: 0 };
    }
    const sum = attempts.reduce((acc, item) => acc + (item.score || 0), 0);
    const maxScore = Math.max(...attempts.map((item) => item.score || 0));
    return {
      totalAttempts,
      avgScore: Math.round((sum / totalAttempts) * 10) / 10,
      maxScore: Math.round(maxScore * 10) / 10,
    };
  }, [attempts]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Lịch sử làm bài cá nhân
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Dữ liệu được đồng bộ trực tuyến cho tài khoản {user.email}.
        </p>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Tổng số lượt làm</span>
            <div className="w-9 h-9 rounded-xl bg-[#2B88FF]/10 text-[#2B88FF] flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {stats.totalAttempts}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Điểm trung bình</span>
            <div className="w-9 h-9 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {stats.avgScore.toFixed(1)} / 10
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">Điểm cao nhất</span>
            <div className="w-9 h-9 rounded-xl bg-[#28C76F]/10 text-[#28C76F] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {stats.maxScore.toFixed(1)} / 10
          </p>
        </div>
      </div>

      {/* Attempts Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-base">
            Chi tiết các lượt đã làm
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {attempts.length} bản ghi
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Đang tải lịch sử làm bài từ Firestore...
          </div>
        ) : attempts.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Bạn chưa hoàn thành bài luyện tập hay bài thi thử nào. Hãy bắt đầu một phần kiến thức hoặc vào Đấu trường 50 câu!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4">Tên bài / Kiến thức</th>
                  <th className="py-3.5 px-4">Ngày giờ làm bài</th>
                  <th className="py-3.5 px-4">Thời gian</th>
                  <th className="py-3.5 px-4 text-center">Đúng / Sai</th>
                  <th className="py-3.5 px-4 text-right">Điểm (Hệ 10)</th>
                  <th className="py-3.5 px-4 text-right">Chính xác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {attempts.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      {item.examTitle}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDateTime(item.completedAtIso)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {item.duration}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center tabular-nums whitespace-nowrap">
                      <span className="font-semibold text-[#28C76F]">
                        {item.correctCount}
                      </span>
                      <span className="text-slate-400 mx-1">/</span>
                      <span className="font-semibold text-red-600">
                        {item.wrongCount}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#FF7A2F] tabular-nums">
                      {item.score.toFixed(1)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#2B88FF] tabular-nums">
                      {item.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
