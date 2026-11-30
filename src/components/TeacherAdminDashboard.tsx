import React, { useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  BarChart3,
  ChevronDown,
  ChevronUp,
  Download,
  FileSpreadsheet,
  Search,
  Shield,
  Users,
  ClipboardList,
} from 'lucide-react';
import {
  auth,
  collection,
  db,
  handleFirestoreError,
  onSnapshot,
  OperationType,
  query,
} from '../lib/firebase';
import type { QuizAttempt, UserProfile } from '../types';

interface TeacherAdminDashboardProps {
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

export const TeacherAdminDashboard: React.FC<TeacherAdminDashboardProps> = ({ user }) => {
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [permissionWarning, setPermissionWarning] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('ALL');
  const [teacherFilter, setTeacherFilter] = useState('ALL');
  const [examFilter, setExamFilter] = useState('ALL');
  const [scoreFilter, setScoreFilter] = useState('ALL');
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (user.role !== 'teacher' || !auth.currentUser) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'quizAttempts'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows: QuizAttempt[] = snapshot.docs.map((d) => {
          const data = d.data() as Omit<QuizAttempt, 'id'>;
          return { id: d.id, ...data };
        });
        rows.sort((a, b) =>
          (b.completedAtIso || '').localeCompare(a.completedAtIso || '')
        );
        setAttempts(rows);
        setPermissionWarning('');
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          setPermissionWarning(
            'Tài khoản Google hiện tại chưa khớp quyền Giảng viên trên Firestore Rules (yêu cầu email đã xác thực thuộc miền @fpt.edu.vn / quản trị viên).'
          );
          return;
        }
        handleFirestoreError(error, OperationType.LIST, 'quizAttempts');
      }
    );

    return () => unsubscribe();
  }, [user.role]);

  // Unique dropdown values
  const filterOptions = useMemo(() => {
    const classes = Array.from(new Set(attempts.map((a) => a.className).filter(Boolean))).sort();
    const teachers = Array.from(
      new Set(attempts.map((a) => a.teacherName).filter(Boolean))
    ).sort();
    const exams = Array.from(new Set(attempts.map((a) => a.examTitle).filter(Boolean))).sort();
    return { classes, teachers, exams };
  }, [attempts]);

  // Total attempts per student email
  const attemptCountByEmail = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of attempts) {
      const key = (a.email || '').toLowerCase();
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [attempts]);

  // Filtered records
  const filteredAttempts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return attempts.filter((a) => {
      if (q) {
        const matchName = (a.fullName || '').toLowerCase().includes(q);
        const matchEmail = (a.email || '').toLowerCase().includes(q);
        if (!matchName && !matchEmail) return false;
      }
      if (classFilter !== 'ALL' && a.className !== classFilter) return false;
      if (teacherFilter !== 'ALL' && a.teacherName !== teacherFilter) return false;
      if (examFilter !== 'ALL' && a.examTitle !== examFilter) return false;
      if (scoreFilter === 'EXCELLENT' && a.score < 8.5) return false;
      if (scoreFilter === 'GOOD' && (a.score < 7.0 || a.score >= 8.5)) return false;
      if (scoreFilter === 'AVERAGE' && (a.score < 5.0 || a.score >= 7.0)) return false;
      if (scoreFilter === 'BELOW' && a.score >= 5.0) return false;
      return true;
    });
  }, [attempts, searchTerm, classFilter, teacherFilter, examFilter, scoreFilter]);

  const overviewStats = useMemo(() => {
    const uniqueStudents = new Set(attempts.map((a) => (a.email || '').toLowerCase())).size;
    const totalSubmissions = attempts.length;
    const avgCourseScore =
      totalSubmissions > 0
        ? Math.round(
            (attempts.reduce((sum, a) => sum + (a.score || 0), 0) / totalSubmissions) * 10
          ) / 10
        : 0;
    return { uniqueStudents, totalSubmissions, avgCourseScore };
  }, [attempts]);

  const handleExportXlsx = () => {
    const rows = filteredAttempts.map((a, idx) => ({
      STT: idx + 1,
      'Tên sinh viên': a.fullName,
      Email: a.email,
      Lớp: a.className,
      'Giáo viên hướng dẫn': a.teacherName,
      'Kiến thức / Bài thi': a.examTitle,
      'Ngày giờ làm bài': formatDateTime(a.completedAtIso),
      'Thời gian hoàn thành': a.duration,
      'Số câu đúng': a.correctCount,
      'Số câu sai': a.wrongCount,
      'Điểm (Hệ 10)': a.score,
      'Tỷ lệ chính xác (%)': a.accuracy,
      'Tổng số lượt của SV': attemptCountByEmail[(a.email || '').toLowerCase()] || 1,
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [
      { wch: 6 },
      { wch: 22 },
      { wch: 28 },
      { wch: 12 },
      { wch: 22 },
      { wch: 36 },
      { wch: 20 },
      { wch: 18 },
      { wch: 12 },
      { wch: 12 },
      { wch: 14 },
      { wch: 18 },
      { wch: 18 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'BangDiemVanHoc');
    const dateStamp = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `Bang_Diem_Dau_Truong_Van_Hoc_${dateStamp}.xlsx`);
  };

  const handleExportCsv = () => {
    const headers = [
      'STT',
      'Tên sinh viên',
      'Email',
      'Lớp',
      'Giáo viên hướng dẫn',
      'Kiến thức / Bài thi',
      'Ngày giờ làm bài',
      'Thời gian hoàn thành',
      'Số câu đúng',
      'Số câu sai',
      'Điểm (Hệ 10)',
      'Tỷ lệ chính xác (%)',
      'Tổng số lượt của SV',
    ];

    const escapeCsv = (value: string | number) => {
      const str = String(value ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };

    const lines = [
      headers.map(escapeCsv).join(','),
      ...filteredAttempts.map((a, idx) =>
        [
          idx + 1,
          a.fullName,
          a.email,
          a.className,
          a.teacherName,
          a.examTitle,
          formatDateTime(a.completedAtIso),
          a.duration,
          a.correctCount,
          a.wrongCount,
          a.score,
          a.accuracy,
          attemptCountByEmail[(a.email || '').toLowerCase()] || 1,
        ]
          .map(escapeCsv)
          .join(',')
      ),
    ];

    // UTF-8 BOM prevents Vietnamese font corruption in Excel
    const csvContent = '\uFEFF' + lines.join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Bang_Diem_Dau_Truong_Van_Hoc_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Export Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Quản lý & Bảng điểm Giảng viên
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Theo dõi kết quả học tập trực tuyến đồng bộ từ mọi thiết bị của sinh viên.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredAttempts.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#2B88FF]" />
            📥 Xuất file CSV (UTF-8)
          </button>

          <button
            type="button"
            onClick={handleExportXlsx}
            disabled={filteredAttempts.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#28C76F] hover:bg-[#22AE60] disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            📥 Xuất file Excel (.xlsx)
          </button>
        </div>
      </div>

      {permissionWarning && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm">
          {permissionWarning}
        </div>
      )}

      {/* 3 Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Tổng số sinh viên tham gia
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#2B88FF]/10 text-[#2B88FF] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {overviewStats.uniqueStudents}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Tổng số lượt làm bài
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#FF7A2F]/10 text-[#FF7A2F] flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {overviewStats.totalSubmissions}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Điểm trung bình toàn khóa
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#28C76F]/10 text-[#28C76F] flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900 tabular-nums">
            {overviewStats.avgCourseScore.toFixed(1)} / 10
          </p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative lg:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm tên hoặc email SV..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2B88FF]"
            />
          </div>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            aria-label="Lọc theo lớp"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#2B88FF]"
          >
            <option value="ALL">Tất cả các lớp</option>
            {filterOptions.classes.map((c) => (
              <option key={c} value={c}>
                Lớp: {c}
              </option>
            ))}
          </select>

          <select
            value={teacherFilter}
            onChange={(e) => setTeacherFilter(e.target.value)}
            aria-label="Lọc theo giáo viên hướng dẫn"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#2B88FF]"
          >
            <option value="ALL">Tất cả GV hướng dẫn</option>
            {filterOptions.teachers.map((t) => (
              <option key={t} value={t}>
                GVHD: {t}
              </option>
            ))}
          </select>

          <select
            value={examFilter}
            onChange={(e) => setExamFilter(e.target.value)}
            aria-label="Lọc theo kiến thức"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#2B88FF]"
          >
            <option value="ALL">Tất cả kiến thức / bài thi</option>
            {filterOptions.exams.map((ex) => (
              <option key={ex} value={ex}>
                {ex}
              </option>
            ))}
          </select>

          <select
            value={scoreFilter}
            onChange={(e) => setScoreFilter(e.target.value)}
            aria-label="Lọc theo khoảng điểm"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#2B88FF]"
          >
            <option value="ALL">Tất cả khoảng điểm</option>
            <option value="EXCELLENT">Xuất sắc (8.5 – 10)</option>
            <option value="GOOD">Khá (7.0 – 8.4)</option>
            <option value="AVERAGE">Trung bình (5.0 – 6.9)</option>
            <option value="BELOW">Cần cải thiện (&lt; 5.0)</option>
          </select>
        </div>
      </div>

      {/* Detailed Attempts Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-bold text-slate-900 text-base">
            Bảng điểm chi tiết toàn bộ lượt làm bài
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            Hiển thị {filteredAttempts.length} / {attempts.length} lượt
          </span>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Đang đồng bộ bảng điểm từ Firebase Firestore...
          </div>
        ) : filteredAttempts.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Chưa có dữ liệu làm bài phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 whitespace-nowrap">
                  <th className="py-3.5 px-4">Sinh viên</th>
                  <th className="py-3.5 px-4">Lớp</th>
                  <th className="py-3.5 px-4">GV hướng dẫn</th>
                  <th className="py-3.5 px-4">Kiến thức / Bài thi</th>
                  <th className="py-3.5 px-4">Ngày giờ làm</th>
                  <th className="py-3.5 px-4">Thời gian</th>
                  <th className="py-3.5 px-4 text-center">Đúng / Sai</th>
                  <th className="py-3.5 px-4 text-right">Điểm</th>
                  <th className="py-3.5 px-4 text-right">Chính xác</th>
                  <th className="py-3.5 px-4 text-right">Tổng lượt SV</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredAttempts.map((item) => {
                  const totalByStudent =
                    attemptCountByEmail[(item.email || '').toLowerCase()] || 1;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900 whitespace-nowrap">
                          {item.fullName}
                        </p>
                        <p className="text-xs text-slate-500">{item.email}</p>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                        {item.className}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                        {item.teacherName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-800 max-w-[240px]">
                        <span className="line-clamp-2">{item.examTitle}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">
                        {formatDateTime(item.completedAtIso)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 tabular-nums whitespace-nowrap">
                        {item.duration}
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
                      <td className="py-3.5 px-4 text-right font-semibold text-slate-700 tabular-nums">
                        {totalByStudent}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Firebase Setup & Security Rules Guide for Teacher */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <button
          type="button"
          onClick={() => setShowGuide((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-2.5 font-bold text-slate-900 text-sm">
            <Shield className="w-4 h-4 text-[#2B88FF]" />
            Hướng dẫn cấu hình Firebase Firestore, Authentication & Bảo mật (Dành cho Giảng viên)
          </span>
          {showGuide ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {showGuide && (
          <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-sm text-slate-700 space-y-4 leading-relaxed">
            <div>
              <h3 className="font-bold text-slate-900 mb-1">
                1. Bật Firebase Authentication
              </h3>
              <p>
                Truy cập <strong>Firebase Console &rarr; Authentication &rarr; Sign-in method</strong>. Đảm bảo đã bật phương thức <strong>Google</strong> (đã cấu hình sẵn cho miền ứng dụng). Nếu giảng viên muốn bổ sung đăng nhập Email/Password trực tiếp trên Firebase, chọn bật thêm <em>Email/Password</em>.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">
                2. Kiểm tra Cloud Firestore Database
              </h3>
              <p>
                Trong <strong>Firebase Console &rarr; Firestore Database</strong>, dữ liệu được tổ chức thành các bộ sưu tập: <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">users</code> (hồ sơ và tiến độ xu, chuỗi ngày học, câu sai) và <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">quizAttempts</code> (bảng điểm chi tiết từng lượt thi).
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">
                3. Quy tắc bảo mật (Firestore Security Rules) & Mật khẩu quản trị
              </h3>
              <p>
                Hệ thống đã triển khai tệp <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">firestore.rules</code> kiểm soát chặt chẽ: sinh viên chỉ đọc và ghi dữ liệu của chính mình, mọi bản ghi điểm sau khi nộp bài đều bất biến (không cho phép sửa điểm). Chỉ tài khoản Giảng viên đã xác thực email hợp lệ mới được đọc toàn bộ bảng điểm. Nên thiết lập biến môi trường <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">ADMIN_PASSCODE</code> trong phần cấu hình Secrets trước khi chia sẻ rộng rãi.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
