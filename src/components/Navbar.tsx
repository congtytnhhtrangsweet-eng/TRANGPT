import React, { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import type { AppTab, UserProfile } from '../types';

interface NavbarProps {
  user: UserProfile;
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeTab,
  onSelectTab,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'topics', label: 'Kiến thức' },
    { id: 'special_topics', label: 'Chuyên đề' },
    { id: 'arena', label: 'Đấu trường 30 câu' },
    ...(user.role === 'student'
      ? [{ id: 'history' as AppTab, label: '📜 Lịch sử làm bài' }]
      : []),
    ...(user.role === 'teacher'
      ? [{ id: 'admin' as AppTab, label: '📊 Quản lý & Bảng điểm' }]
      : []),
  ];

  const handleNavClick = (tab: AppTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-2.5 lg:gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-base lg:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-[#FF7A2F] transition-colors cursor-pointer"
        >
          Đấu Trường Văn Học
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-2.5 lg:gap-6 text-xs lg:text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#FF7A2F] text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <span className="text-xs lg:text-sm text-slate-600 truncate max-w-[90px] lg:max-w-[160px]">
            {user.fullName}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Đăng xuất
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FF7A2F]/10 text-[#FF7A2F] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between px-3 py-2">
            <span className="text-xs font-medium text-slate-600 truncate">
              {user.fullName} ({user.className})
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Đăng xuất
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
