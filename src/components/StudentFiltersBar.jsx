import React from 'react';
import { ChevronDown } from 'lucide-react';
import { STUDENT_BRANCHES, WORK_MODES, EMPLOYMENT_TYPES } from '../data/studentSkillsData';

/**
 * Three prominent filter dropdowns shared by Explore Skills & Skill Detail:
 * 1. Engineering branch
 * 2. Work mode (Hybrid / Onsite)
 * 3. Employment type (Part-time / Full-time)
 */
export default function StudentFiltersBar({
  branch,
  workMode,
  employmentType,
  onBranchChange,
  onWorkModeChange,
  onEmploymentTypeChange,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {/* Engineering Branch */}
      <label className="block">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#536073] mb-1.5">
          Engineering Branch
        </span>
        <div className="relative">
          <select
            value={branch}
            onChange={(e) => onBranchChange(e.target.value)}
            aria-label="Engineering branch"
            className="w-full appearance-none rounded-lg border border-[#CBD3DF] bg-white pl-3.5 pr-9 py-2.5 text-sm font-semibold text-[#0B1B30] shadow-xs focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10 cursor-pointer transition-colors hover:border-[#94A6BE]"
          >
            {STUDENT_BRANCHES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4 text-[#536073] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </label>

      {/* Work Mode */}
      <label className="block">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#536073] mb-1.5">
          Work Mode
        </span>
        <div className="relative">
          <select
            value={workMode}
            onChange={(e) => onWorkModeChange(e.target.value)}
            aria-label="Work mode"
            className="w-full appearance-none rounded-lg border border-[#CBD3DF] bg-white pl-3.5 pr-9 py-2.5 text-sm font-semibold text-[#0B1B30] shadow-xs focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10 cursor-pointer transition-colors hover:border-[#94A6BE]"
          >
            <option value="All">All Modes</option>
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4 text-[#536073] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </label>

      {/* Employment Type */}
      <label className="block">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#536073] mb-1.5">
          Employment Type
        </span>
        <div className="relative">
          <select
            value={employmentType}
            onChange={(e) => onEmploymentTypeChange(e.target.value)}
            aria-label="Employment type"
            className="w-full appearance-none rounded-lg border border-[#CBD3DF] bg-white pl-3.5 pr-9 py-2.5 text-sm font-semibold text-[#0B1B30] shadow-xs focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10 cursor-pointer transition-colors hover:border-[#94A6BE]"
          >
            <option value="All">All Types</option>
            {EMPLOYMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4 text-[#536073] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
        </div>
      </label>
    </div>
  );
}
