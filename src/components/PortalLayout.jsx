import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  LayoutGrid,
  ClipboardCheck,
  ClipboardPlus,
  Award,
  Briefcase,
  User,
  FilePlus2,
  Users,
  BookmarkCheck,
  Building2,
  Menu,
  X,
  ArrowLeftRight,
  RotateCcw,
  Home,
} from 'lucide-react';
import BrandMark from './BrandMark';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../config/appConfig';

const STUDENT_NAV = [
  { to: '/student', label: 'Explore Skills', icon: LayoutGrid, end: true },
  { to: '/student/assessments', label: 'My Assessments', icon: ClipboardCheck },
  { to: '/student/skills', label: 'My Skills', icon: Award },
  { to: '/student/opportunities', label: 'Opportunities', icon: Briefcase },
  { to: '/student/profile', label: 'My Profile', icon: User },
];

const COMPANY_NAV = [
  { to: '/company', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/company/requirements', label: 'Hiring Requirements', icon: FilePlus2 },
  { to: '/company/assessments', label: 'Create Assessment', icon: ClipboardPlus },
  { to: '/company/candidates', label: 'Find Candidates', icon: Users },
  { to: '/company/shortlisted', label: 'Shortlisted', icon: BookmarkCheck },
  { to: '/company/profile', label: 'Company Profile', icon: Building2 },
];

export default function PortalLayout({ portal, title, subtitle, actions, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { setActiveRole, shortlisted, currentStudent, studentProfile, resetDemoData } = useApp();
  const navigate = useNavigate();

  const isStudent = portal === 'student';
  const navItems = isStudent ? STUDENT_NAV : COMPANY_NAV;
  const displayStudentName = studentProfile?.fullName || currentStudent.name;
  const displayStudentCollege = studentProfile?.college || currentStudent.college;
  const displayStudentBranch = studentProfile?.branch || currentStudent.branch;

  const handleSwitchPortal = () => {
    const target = isStudent ? 'company' : 'student';
    setActiveRole(target);
    navigate(`/${target}`);
  };

  return (
    <div className="min-h-screen flex bg-[#F7F8FA] text-[#202938]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#0B1B30]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0B1B30] text-white flex flex-col border-r border-[#182F4F] transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#182F4F]">
          <Link to="/" onClick={() => setSidebarOpen(false)} className="focus:outline-none">
            <BrandMark light showTag />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#9FB0C7] hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active Portal Pill */}
        <div className="px-4 pt-4 pb-2">
          <div className="rounded-md border border-[#1E3A5F] bg-[#11243E] px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-[#F2C94C]">
                {isStudent ? 'Student Portal' : 'Company Portal'}
              </span>
              <span className="rounded bg-[#1E3A5F] px-1.5 py-0.5 font-mono text-[10px] text-[#DCE4EE]">
                DEMO
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-white truncate">
              {isStudent ? displayStudentName : 'Kaveri Precision Systems'}
            </p>
            <p className="text-[11px] text-[#94A6BE] truncate">
              {isStudent ? displayStudentCollege : 'Bengaluru · Hiring Team'}
            </p>
            {isStudent && (
              <p className="mt-0.5 text-[10px] font-medium text-[#CBD6E4] truncate">
                {displayStudentBranch}
              </p>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto" aria-label="Portal Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const showBadge = !isStudent && item.to === '/company/shortlisted' && shortlisted.length > 0;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1A355A] text-white border-l-2 border-[#F2C94C] pl-[10px]'
                      : 'text-[#B5C3D6] hover:bg-[#142B4A] hover:text-white border-l-2 border-transparent pl-[10px]'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {showBadge && (
                  <span className="rounded bg-[#F2C94C] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0B1B30] tabular-nums">
                    {shortlisted.length}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Switcher & Utility */}
        <div className="p-3 border-t border-[#182F4F] space-y-2">
          <button
            type="button"
            onClick={handleSwitchPortal}
            className="w-full flex items-center justify-center gap-2 rounded-md border border-[#2B4B75] bg-[#142B4A] px-3 py-2 text-xs font-medium text-white hover:bg-[#1E3E68] transition-colors cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-[#F2C94C]" />
            Switch to {isStudent ? 'Company Portal' : 'Student Portal'}
          </button>

          <div className="flex items-center justify-between px-1 pt-1">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] text-[#94A6BE] hover:text-white transition-colors"
            >
              <Home className="h-3 w-3" />
              Landing Page
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1 text-[11px] text-[#94A6BE] hover:text-[#F2C94C] transition-colors cursor-pointer"
              title="Reset local demo data"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-[#E2E6EC] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-md border border-[#E2E6EC] p-2 text-[#142B4A] hover:bg-[#F7F8FA]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-[#0B1B30] truncate leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-[#758195] truncate hidden sm:block">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {actions}
            <Link
              to="/role-select"
              className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA] transition-colors"
            >
              Switch Role
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1380px] w-full mx-auto">
          {children}
        </main>

        {/* Minimal Footer */}
        <footer className="border-t border-[#E2E6EC] bg-white px-4 sm:px-6 lg:px-8 py-3">
          <div className="max-w-[1380px] mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-[#758195]">
            <span>
              {APP_CONFIG.name} · {APP_CONFIG.version} · {APP_CONFIG.market}
            </span>
            <span>All profiles, scores, and verification statuses are illustrative sample data.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
