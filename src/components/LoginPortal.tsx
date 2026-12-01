import React, { useEffect, useState } from 'react';
import { BookOpen, Lock, LogIn, Mail, ShieldCheck, User, Users, GraduationCap, AlertCircle } from 'lucide-react';
import {
  auth,
  db,
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  signInWithGoogleHint,
  signOutFirebase,
  OperationType,
  handleFirestoreError,
} from '../lib/firebase';
import type { UserProfile } from '../types';

interface LoginPortalProps {
  onLoginSuccess: (profile: UserProfile, teacherToken?: string) => void;
}

function isTeacherEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return /@fpt\.(edu\.vn|[a-z0-9.-]+)$/i.test(normalized) || normalized.includes('@fpt.');
}

function isTeacherGoogleAccount(email: string | null | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  return normalized === 'congtytnhhtrangsweet@gmail.com' || isTeacherEmail(normalized);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function extractReadableError(err: unknown): { code: string; message: string } {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  let message = err instanceof Error ? err.message : String(err || '');
  if (message.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(message) as { error?: string };
      if (parsed && typeof parsed.error === 'string') {
        message = parsed.error;
      }
    } catch {
      // keep raw message
    }
  }
  return { code, message };
}

type BackendAuthMode = 'checking' | 'express' | 'static';

export const LoginPortal: React.FC<LoginPortalProps> = ({ onLoginSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [className, setClassName] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [backendMode, setBackendMode] = useState<BackendAuthMode>('checking');
  const [adminConfigured, setAdminConfigured] = useState<boolean>(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const teacherMode = isTeacherEmail(email);

  const probeBackendAuth = async (): Promise<{ mode: 'express' | 'static'; configured: boolean }> => {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch('/api/auth/admin-status', { cache: 'no-store' });
        const contentType = res.headers.get('content-type') || '';
        // Static hosts (e.g. Cloudflare Workers / Firebase Hosting) return HTML or 404/405 for /api/*
        if (res.status === 404 || res.status === 405 || !contentType.includes('application/json')) {
          return { mode: 'static', configured: false };
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as { configured?: boolean };
        return {
          mode: 'express',
          configured: typeof data.configured === 'boolean' ? data.configured : true,
        };
      } catch {
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 600));
        }
      }
    }
    return { mode: 'static', configured: false };
  };

  useEffect(() => {
    let active = true;
    void probeBackendAuth().then((result) => {
      if (!active) return;
      setBackendMode(result.mode);
      setAdminConfigured(result.configured);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmail(normalizedEmail)) {
      setErrorMsg('Vui lòng nhập địa chỉ Email hợp lệ.');
      return;
    }

    let resolvedBackendMode = backendMode;
    let resolvedConfigured = adminConfigured;
    if (teacherMode && resolvedBackendMode === 'checking') {
      const probed = await probeBackendAuth();
      resolvedBackendMode = probed.mode;
      resolvedConfigured = probed.configured;
      setBackendMode(probed.mode);
      setAdminConfigured(probed.configured);
    }

    const useServerPasscode = teacherMode && resolvedBackendMode === 'express';

    if (useServerPasscode) {
      if (!adminPassword) {
        setErrorMsg('Vui lòng nhập mật khẩu quản trị.');
        return;
      }
      if (!resolvedConfigured && adminPassword.length < 6) {
        setErrorMsg('Mật khẩu quản trị lần đầu phải có ít nhất 6 ký tự.');
        return;
      }
      if (!resolvedConfigured && adminPassword !== confirmPassword) {
        setErrorMsg('Xác nhận mật khẩu quản trị chưa trùng khớp.');
        return;
      }
    } else if (!teacherMode) {
      if (!fullName.trim()) {
        setErrorMsg('Vui lòng nhập Tên của bạn.');
        return;
      }
      if (!className.trim()) {
        setErrorMsg('Vui lòng nhập Lớp học.');
        return;
      }
      if (!teacherName.trim()) {
        setErrorMsg('Vui lòng nhập Tên Giáo viên hướng dẫn.');
        return;
      }
    }

    setLoading(true);
    try {
      let teacherToken: string | undefined;

      // 1. When Express backend is active, verify or claim admin password on server first
      if (useServerPasscode) {
        const endpoint = resolvedConfigured ? '/api/auth/verify-teacher' : '/api/auth/claim-admin';
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: normalizedEmail,
            password: adminPassword,
          }),
        });
        const contentType = resp.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          setBackendMode('static');
        } else {
          const data = (await resp.json()) as {
            token?: string;
            error?: string;
            needsSetup?: boolean;
          };
          if (!resp.ok || !data.token) {
            if (data.needsSetup || resp.status === 412) {
              setAdminConfigured(false);
              setErrorMsg(
                'Chưa có mật khẩu quản trị trên máy chủ. Vui lòng nhập và xác nhận lại mật khẩu để thiết lập lần đầu.'
              );
              setLoading(false);
              return;
            }
            if (resp.status === 409) {
              setAdminConfigured(true);
              setErrorMsg('Mật khẩu quản trị đã được thiết lập trước đó. Vui lòng nhập lại để đăng nhập.');
              setLoading(false);
              return;
            }
            setErrorMsg(data.error || 'Xác thực giảng viên thất bại.');
            setLoading(false);
            return;
          }
          teacherToken = data.token;
          setAdminConfigured(true);
        }
      }

      // 2. Authenticate with Firebase Auth (Google Sign-In ensures verified identity for Firestore Rules)
      let fbUser = auth.currentUser;
      if (fbUser && teacherMode && !isTeacherGoogleAccount(fbUser.email)) {
        await signOutFirebase();
        fbUser = null;
      }
      if (!fbUser) {
        fbUser = await signInWithGoogleHint(teacherMode ? undefined : normalizedEmail);
      }

      if (teacherMode && !teacherToken) {
        if (!fbUser.emailVerified || !isTeacherGoogleAccount(fbUser.email)) {
          await signOutFirebase();
          setErrorMsg(
            'Tài khoản Google vừa chọn không thuộc danh sách Giảng viên được cấp quyền (yêu cầu tài khoản @fpt.edu.vn hoặc email quản trị viên đã xác thực).'
          );
          setLoading(false);
          return;
        }
        teacherToken = await fbUser.getIdToken();
      }

      const today = new Date().toISOString().slice(0, 10);
      const userDocRef = doc(db, 'users', fbUser.uid);

      let existingData: Partial<UserProfile> | null = null;
      try {
        const snap = await getDoc(userDocRef);
        if (snap.exists()) {
          existingData = snap.data() as Partial<UserProfile>;
        }
      } catch (err) {
        const { message } = extractReadableError(err);
        if (!message.toLowerCase().includes('offline')) {
          handleFirestoreError(err, OperationType.GET, `users/${fbUser.uid}`);
        }
      }

      const resolvedName = teacherMode
        ? (fullName.trim() || fbUser.displayName || normalizedEmail.split('@')[0])
        : fullName.trim();

      // Calculate streak safely
      let nextStreak = existingData?.streakDays ?? 1;
      const prevDate = existingData?.lastStudyDate;
      if (prevDate && prevDate !== today) {
        const diffDays = Math.round(
          (new Date(today).getTime() - new Date(prevDate).getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 1) {
          nextStreak = (existingData?.streakDays ?? 0) + 1;
        } else if (diffDays > 1) {
          nextStreak = 1;
        }
      } else if (!prevDate) {
        nextStreak = 1;
      }

      const canPersistTeacherRole =
        teacherMode &&
        fbUser.emailVerified &&
        (fbUser.email?.toLowerCase() === 'congtytnhhtrangsweet@gmail.com' ||
          isTeacherEmail(fbUser.email || ''));

      const profileToSave: UserProfile = {
        uid: fbUser.uid,
        fullName: resolvedName.slice(0, 100),
        email: normalizedEmail.slice(0, 150),
        authEmail: (fbUser.email || normalizedEmail).toLowerCase().slice(0, 150),
        className: teacherMode ? 'Giảng viên' : className.trim().slice(0, 50),
        teacherName: teacherMode ? 'Quản trị hệ thống' : teacherName.trim().slice(0, 100),
        role: canPersistTeacherRole ? 'teacher' : 'student',
        coins: typeof existingData?.coins === 'number' ? existingData.coins : 0,
        streakDays: nextStreak,
        lastStudyDate: today,
        conqueredQuestionIds: Array.isArray(existingData?.conqueredQuestionIds)
          ? existingData.conqueredQuestionIds.slice(0, 200)
          : [],
        wrongQuestionIds: Array.isArray(existingData?.wrongQuestionIds)
          ? existingData.wrongQuestionIds.slice(0, 200)
          : [],
      };

      try {
        await setDoc(userDocRef, {
          ...profileToSave,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${fbUser.uid}`);
      }

      // Grant session teacher view when authenticated via server admin token
      const sessionProfile: UserProfile = {
        ...profileToSave,
        role: teacherMode ? 'teacher' : 'student',
      };

      onLoginSuccess(sessionProfile, teacherToken);
    } catch (err) {
      console.error('LoginPortal error:', err);
      const { code, message } = extractReadableError(err);
      const combined = `${code} ${message}`.toLowerCase();

      if (combined.includes('popup-closed-by-user')) {
        setErrorMsg('Cửa sổ xác thực Google đã bị đóng. Vui lòng thử lại để đồng bộ tài khoản.');
      } else if (combined.includes('popup-blocked')) {
        setErrorMsg('Trình duyệt đang chặn cửa sổ bật lên. Vui lòng cho phép popup để xác thực.');
      } else if (combined.includes('cancelled-popup-request')) {
        setErrorMsg('Yêu cầu xác thực Google bị gián đoạn. Vui lòng nhấn đăng nhập lại.');
      } else if (combined.includes('unauthorized-domain')) {
        setErrorMsg(
          `Tên miền hiện tại (${window.location.hostname}) chưa được cấp phép trong Firebase Auth. Vui lòng thêm "${window.location.hostname}" vào Authentication → Settings → Authorized domains trên Firebase Console.`
        );
      } else if (combined.includes('network-request-failed') || combined.includes('offline')) {
        setErrorMsg('Không kết nối được tới máy chủ Firebase. Vui lòng kiểm tra mạng và thử lại.');
      } else if (combined.includes('permission') || combined.includes('permission_denied')) {
        setErrorMsg(
          'Không có quyền lưu hồ sơ trên Firestore với tài khoản Google vừa chọn. Vui lòng chọn đúng tài khoản Google của bạn.'
        );
      } else {
        const detail = code || (message ? message.slice(0, 140) : '');
        setErrorMsg(
          detail
            ? `Lỗi đăng nhập: ${detail}`
            : 'Không thể đăng nhập lúc này. Vui lòng kiểm tra kết nối và thử lại.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Brand & Editorial Intro Column */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-[#FF7A2F] text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-slate-900">
                Đấu Trường Văn Học
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4 text-balance">
              Chinh phục kiến thức – Bứt phá điểm 10
            </h1>

            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Đăng nhập bằng Email để bắt đầu hành trình chinh phục kiến thức.
            </p>

            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[4/3]">
              <img
                src="/assets/aistudio/dau-truong-van-hoc-anh-dong_9b0d4bde.png"
                alt="Minh họa Đấu Trường Văn Học"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
            <span>200 câu hỏi trắc nghiệm chuẩn hóa</span>
            <span aria-hidden="true">·</span>
            <span>4 phần kiến thức · 8 bộ đề LIT201</span>
            <span aria-hidden="true">·</span>
            <span>Đồng bộ trực tuyến đa thiết bị</span>
          </div>
        </div>

        {/* Clean Secure Login Form Column */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {teacherMode ? 'Xác thực Giảng viên' : 'Cổng đăng nhập học tập'}
            </h2>
            <p className="text-sm text-slate-600">
              Đăng nhập bằng Email để bắt đầu hành trình chinh phục kiến thức.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Địa chỉ Email <span className="text-[#FF7A2F]">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ví dụ: minhanh@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                />
              </div>
            </div>

            {!teacherMode && (
              <>
                <div>
                  <label
                    htmlFor="login-fullname"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Tên của bạn <span className="text-[#FF7A2F]">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ví dụ: Minh Anh"
                      maxLength={100}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="login-class"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Lớp <span className="text-[#FF7A2F]">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-class"
                        type="text"
                        required
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="Ví dụ: 10A1"
                        maxLength={50}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="login-teacher"
                      className="block text-sm font-semibold text-slate-700 mb-1.5"
                    >
                      Tên Giáo viên hướng dẫn <span className="text-[#FF7A2F]">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="login-teacher"
                        type="text"
                        required
                        value={teacherName}
                        onChange={(e) => setTeacherName(e.target.value)}
                        placeholder="Ví dụ: Cô Trang"
                        maxLength={100}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            {teacherMode && (
              <>
                <div>
                  <label
                    htmlFor="login-teacher-fullname"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Họ tên Giảng viên
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-teacher-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nhập tên hiển thị (tùy chọn)"
                      maxLength={100}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                    />
                  </div>
                </div>

                {backendMode === 'express' ? (
                  <>
                    <div>
                      <label
                        htmlFor="login-admin-password"
                        className="block text-sm font-semibold text-slate-700 mb-1.5"
                      >
                        {adminConfigured
                          ? 'Mật khẩu quản trị'
                          : 'Thiết lập mật khẩu quản trị lần đầu'}{' '}
                        <span className="text-[#FF7A2F]">*</span>
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="login-admin-password"
                          type="password"
                          required
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder={
                            adminConfigured
                              ? 'Nhập mật khẩu quản trị'
                              : 'Tạo mật khẩu quản trị (tối thiểu 6 ký tự)'
                          }
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                        />
                      </div>
                    </div>

                    {!adminConfigured && (
                      <div>
                        <label
                          htmlFor="login-admin-confirm"
                          className="block text-sm font-semibold text-slate-700 mb-1.5"
                        >
                          Xác nhận mật khẩu quản trị <span className="text-[#FF7A2F]">*</span>
                        </label>
                        <div className="relative">
                          <ShieldCheck className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="login-admin-confirm"
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Nhập lại mật khẩu quản trị"
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B88FF] focus:border-transparent transition"
                          />
                        </div>
                      </div>
                    )}
                  </>
                ) : backendMode === 'static' ? (
                  <div className="p-3.5 rounded-xl bg-[#2B88FF]/10 border border-[#2B88FF]/25 text-xs text-slate-700 leading-relaxed">
                    Xác thực Giảng viên trực tiếp qua tài khoản Google được cấp quyền (<span className="font-semibold">@fpt.edu.vn</span> hoặc email quản trị viên đã đăng ký).
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                    Đang kiểm tra phương thức xác thực máy chủ...
                  </div>
                )}
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF7A2F] hover:bg-[#EA671D] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              {loading
                ? 'Đang xác thực & đồng bộ...'
                : teacherMode
                  ? backendMode === 'static'
                    ? 'Xác thực Google & Đăng nhập Quản trị'
                    : 'Đăng nhập Quản trị'
                  : 'Đăng nhập & Bắt đầu học'}
            </button>
          </form>

          <p className="mt-5 text-xs text-slate-500 text-center leading-relaxed">
            Hệ thống sử dụng xác thực Google kết hợp cơ sở dữ liệu trực tuyến để bảo vệ và đồng bộ tiến trình học tập của bạn trên mọi thiết bị.
          </p>
        </div>
      </div>
    </div>
  );
};
