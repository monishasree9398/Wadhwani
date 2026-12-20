import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import SkillIcon from '../../components/SkillIcon';
import { DifficultyBadge, ScorePill } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { SKILLS_BY_BRANCH, STUDENT_BRANCHES } from '../../data/studentSkillsData';

export default function StudentAssessments() {
  const { studentProfile, studentFilters, completedSkillTests } = useApp();
  const [branch, setBranch] = useState(studentProfile?.branch || studentFilters.branch);
  const [status, setStatus] = useState('All');

  const skills = useMemo(() => SKILLS_BY_BRANCH[branch] || [], [branch]);

  const completedCount = skills.filter((s) => completedSkillTests[s.id]).length;
  const pendingCount = skills.length - completedCount;

  const filtered = useMemo(() => {
    return skills.filter((s) => {
      const done = Boolean(completedSkillTests[s.id]);
      if (status === 'Completed') return done;
      if (status === 'Pending') return !done;
      return true;
    });
  }, [skills, status, completedSkillTests]);

  return (
    <PortalLayout
      portal="student"
      title="My Assessments"
      subtitle={
        studentProfile
          ? `${studentProfile.fullName} · ${studentProfile.college} · ${studentProfile.branch}`
          : 'Completed and pending skill assessments'
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Summary Strip */}
        <section className="grid grid-cols-3 gap-4">
          <div className="card-surface p-4 sm:p-5">
            <p className="text-xs text-[#758195]">Total</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#0B1B30] tabular-nums">
              {skills.length}
            </p>
          </div>
          <div className="card-surface p-4 sm:p-5">
            <p className="text-xs text-[#758195]">Completed</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#1A5A3A] tabular-nums">
              {completedCount}
            </p>
          </div>
          <div className="card-surface p-4 sm:p-5">
            <p className="text-xs text-[#758195]">Pending</p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#142B4A] tabular-nums">
              {pendingCount}
            </p>
          </div>
        </section>

        {/* Clean Controls */}
        <section className="card-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Completed', 'Pending'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatus(tab)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  status === tab
                    ? 'bg-[#142B4A] text-white'
                    : 'bg-[#F7F8FA] text-[#536073] hover:text-[#0B1B30] border border-[#E2E6EC]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            aria-label="Engineering branch"
            className="rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1B30] focus:border-[#142B4A] focus:outline-none cursor-pointer"
          >
            {STUDENT_BRANCHES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </section>

        {/* List */}
        {filtered.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-sm font-semibold text-[#0B1B30]">
              No {status.toLowerCase()} assessments yet.
            </p>
            <Link
              to="/student"
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
            >
              Explore Skills
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((skill) => {
              const result = completedSkillTests[skill.id];
              return (
                <article
                  key={skill.id}
                  className="card-surface card-surface-hover p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-10 w-10 rounded-lg bg-[#F0F4F8] text-[#142B4A] border border-[#DCE4EE] flex items-center justify-center shrink-0">
                      <SkillIcon name={skill.icon} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#0B1B30] truncate">
                          {skill.name}
                        </h3>
                        <DifficultyBadge difficulty={skill.difficulty} />
                        {result ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1A5A3A]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Completed
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#758195]">
                            <Clock className="h-3 w-3" />
                            Pending
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#758195] mt-0.5">
                        {skill.topics.length} topics · {skill.duration}
                        {result ? ` · Demo score on ${result.date}` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {result && <ScorePill score={result.score} />}
                    <Link
                      to={`/student/explore/${skill.id}/test`}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                        result
                          ? 'border border-[#CBD3DF] bg-white text-[#142B4A] hover:bg-[#F7F8FA]'
                          : 'bg-[#142B4A] text-white hover:bg-[#0B1B30]'
                      }`}
                    >
                      {result ? 'Retake' : 'Take Test'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
