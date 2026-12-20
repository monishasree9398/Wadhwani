import React, { useState, useMemo } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import StudentOpportunityCard from '../../components/StudentOpportunityCard';
import { useApp } from '../../context/AppContext';
import {
  STUDENT_BRANCHES,
  WORK_MODES,
  EMPLOYMENT_TYPES,
  filterOpportunities,
} from '../../data/studentSkillsData';

export default function StudentOpportunities() {
  const { studentProfile, appliedOpportunityIds, applyToOpportunity } = useApp();
  const [search, setSearch] = useState('');
  const [branch, setBranch] = useState('All');
  const [workMode, setWorkMode] = useState('All');
  const [employmentType, setEmploymentType] = useState('All');

  const filtered = useMemo(
    () => filterOpportunities({ branch, workMode, employmentType, search }),
    [branch, workMode, employmentType, search]
  );

  const handleApply = (job) => {
    applyToOpportunity(job.id, job.title);
  };

  const resetFilters = () => {
    setSearch('');
    setBranch('All');
    setWorkMode('All');
    setEmploymentType('All');
  };

  return (
    <PortalLayout
      portal="student"
      title="Opportunities"
      subtitle={
        studentProfile
          ? `${studentProfile.fullName} · ${studentProfile.college} · ${studentProfile.branch}`
          : 'Bengaluru internships and entry-level roles'
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Clean Filters Bar */}
        <section className="card-surface p-4 sm:p-5 space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="relative lg:col-span-5">
              <Search className="h-4 w-4 text-[#758195] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, company, area, or skill..."
                className="w-full rounded-lg border border-[#CBD3DF] bg-white pl-9 pr-3 py-2 text-sm text-[#0B1B30] focus:border-[#142B4A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:col-span-7">
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                aria-label="Engineering branch"
                className="rounded-lg border border-[#CBD3DF] bg-white px-3 py-2 text-xs font-semibold text-[#0B1B30] focus:border-[#142B4A] focus:outline-none cursor-pointer"
              >
                <option value="All">All Branches</option>
                {STUDENT_BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>

              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                aria-label="Work mode"
                className="rounded-lg border border-[#CBD3DF] bg-white px-3 py-2 text-xs font-semibold text-[#0B1B30] focus:border-[#142B4A] focus:outline-none cursor-pointer"
              >
                <option value="All">All Modes</option>
                {WORK_MODES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>

              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value)}
                aria-label="Employment type"
                className="rounded-lg border border-[#CBD3DF] bg-white px-3 py-2 text-xs font-semibold text-[#0B1B30] focus:border-[#142B4A] focus:outline-none cursor-pointer"
              >
                <option value="All">All Types</option>
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-[#EFF2F6] flex items-center justify-between text-xs text-[#758195]">
            <span>
              {filtered.length} Bengaluru {filtered.length === 1 ? 'opening' : 'openings'} ·{' '}
              {appliedOpportunityIds.length} applied
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#142B4A] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </section>

        {/* Job Cards */}
        {filtered.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-sm font-semibold text-[#0B1B30]">No openings match your filters.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filtered.map((job) => (
              <StudentOpportunityCard
                key={job.id}
                job={job}
                isApplied={appliedOpportunityIds.includes(job.id)}
                onApply={handleApply}
              />
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
