import React, { useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Briefcase,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import StudentFiltersBar from '../../components/StudentFiltersBar';
import StudentOpportunityCard from '../../components/StudentOpportunityCard';
import SkillIcon from '../../components/SkillIcon';
import { DifficultyBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import {
  getSkillById,
  SKILLS_BY_BRANCH,
  filterOpportunities,
} from '../../data/studentSkillsData';

export default function SkillDetail() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    studentProfile,
    studentFilters,
    updateStudentFilters,
    appliedOpportunityIds,
    applyToOpportunity,
    completedSkillTests,
  } = useApp();

  const skill = getSkillById(skillId);

  useEffect(() => {
    if (skill && studentFilters.branch !== skill.branch) {
      updateStudentFilters({ branch: skill.branch });
    }
  }, [skill, studentFilters.branch, updateStudentFilters]);

  useEffect(() => {
    if (location.hash === '#opportunities') {
      const el = document.getElementById('opportunities');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }
    }
  }, [location.hash, skillId]);

  if (!skill) {
    return (
      <PortalLayout portal="student" title="Skill Not Found">
        <div className="card-surface p-10 text-center">
          <p className="text-sm font-semibold text-[#0B1B30]">Skill not found.</p>
          <Link
            to="/student"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Explore Skills
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const branchSkills = SKILLS_BY_BRANCH[skill.branch] || [];
  const testResult = completedSkillTests[skill.id];

  const matchingJobs = filterOpportunities({
    branch: skill.branch,
    skillId: skill.id,
    workMode: studentFilters.workMode,
    employmentType: studentFilters.employmentType,
  });

  const handleBranchChange = (nextBranch) => {
    updateStudentFilters({ branch: nextBranch });
    if (nextBranch !== skill.branch) {
      navigate('/student');
    }
  };

  const handleApply = (job) => {
    applyToOpportunity(job.id, job.title);
  };

  return (
    <PortalLayout
      portal="student"
      title={skill.name}
      subtitle={
        studentProfile
          ? `${studentProfile.fullName} · ${studentProfile.college} · ${skill.branch}`
          : skill.branch
      }
      actions={
        <Link
          to="/student"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Skills
        </Link>
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Filters Bar (keeps branch, work mode, employment type always accessible) */}
        <section className="card-surface p-4 sm:p-5 space-y-4">
          <StudentFiltersBar
            branch={skill.branch}
            workMode={studentFilters.workMode}
            employmentType={studentFilters.employmentType}
            onBranchChange={handleBranchChange}
            onWorkModeChange={(next) => updateStudentFilters({ workMode: next })}
            onEmploymentTypeChange={(next) => updateStudentFilters({ employmentType: next })}
          />

          {/* Compact Skill Switcher Pills */}
          <div className="pt-3 border-t border-[#EFF2F6] flex flex-wrap gap-1.5">
            {branchSkills.map((item) => {
              const active = item.id === skill.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/student/explore/${item.id}`)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#142B4A] text-white'
                      : 'bg-[#F7F8FA] text-[#536073] border border-[#E2E6EC] hover:border-[#94A6BE] hover:text-[#0B1B30]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Skill Overview & Meta */}
        <section className="card-surface p-6 sm:p-7">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="h-12 w-12 rounded-lg bg-[#142B4A] text-[#F2C94C] flex items-center justify-center shrink-0">
                <SkillIcon name={skill.icon} className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0B1B30]">{skill.name}</h2>
                  <DifficultyBadge difficulty={skill.difficulty} />
                  {testResult && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#B7DBC8] bg-[#EFF8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#1A5A3A]">
                      <CheckCircle2 className="h-3 w-3" />
                      Completed · {testResult.score}%
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-[#536073] leading-relaxed">
                  {skill.description}
                </p>
              </div>
            </div>
          </div>

          {/* Crisp Metadata Strip */}
          <div className="mt-6 pt-5 border-t border-[#EFF2F6] grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#758195] shrink-0" />
              <div>
                <p className="text-[11px] text-[#758195]">Topics</p>
                <p className="text-sm font-semibold text-[#0B1B30] tabular-nums">
                  {skill.topics.length} topics
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#758195] shrink-0" />
              <div>
                <p className="text-[11px] text-[#758195]">Duration</p>
                <p className="text-sm font-semibold text-[#0B1B30]">{skill.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-4 w-4 text-[#758195] shrink-0" />
              <div>
                <p className="text-[11px] text-[#758195]">Difficulty</p>
                <p className="text-sm font-semibold text-[#0B1B30]">{skill.difficulty}</p>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] text-[#758195] mb-1">Skills evaluated</p>
              <div className="flex flex-wrap gap-1">
                {skill.evaluatedSkills.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#DCE2EA] bg-[#F7F8FA] px-1.5 py-0.5 text-[10px] font-medium text-[#142B4A]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Be Tested On + Take Test CTA */}
        <section className="card-surface p-6 sm:p-7 space-y-6">
          <div>
            <h3 className="text-base font-bold text-[#0B1B30]">What you&apos;ll be tested on</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {skill.topics.map((topic, idx) => (
                <div
                  key={topic}
                  className="rounded-lg border border-[#E2E6EC] bg-[#F7F8FA] px-4 py-3 flex items-center gap-3"
                >
                  <span className="h-6 w-6 rounded-full bg-[#142B4A] text-[#F2C94C] font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-medium text-[#202938]">{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prominent Take Test Bar */}
          <div className="pt-5 border-t border-[#EFF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs text-[#536073]">
              <ClipboardCheck className="h-4 w-4 text-[#142B4A] shrink-0" />
              <span>
                {testResult
                  ? `Last demo score: ${testResult.score}% (${testResult.date})`
                  : 'Visual demo assessment · Instant illustrative score'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate(`/student/explore/${skill.id}/test`)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B4A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              Take Test
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Opportunities Immediately Below Take Test */}
        <section id="opportunities" className="space-y-4 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-[#0B1B30] inline-flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-[#142B4A]" />
                Opportunities that match this skill
              </h3>
              <p className="text-xs text-[#758195] mt-0.5">
                {matchingJobs.length} Bengaluru {matchingJobs.length === 1 ? 'opening' : 'openings'} matching {skill.name}
                {studentFilters.workMode !== 'All' ? ` · ${studentFilters.workMode}` : ''}
                {studentFilters.employmentType !== 'All' ? ` · ${studentFilters.employmentType}` : ''}
              </p>
            </div>
            <Link
              to="/student/opportunities"
              className="text-xs font-semibold text-[#142B4A] hover:underline shrink-0"
            >
              View all opportunities →
            </Link>
          </div>

          {matchingJobs.length === 0 ? (
            <div className="card-surface p-8 text-center">
              <p className="text-sm font-semibold text-[#0B1B30]">
                No roles match this exact filter combination.
              </p>
              <p className="mt-1 text-xs text-[#758195]">
                Try switching Work Mode or Employment Type to see more openings for {skill.name}.
              </p>
              <button
                type="button"
                onClick={() => updateStudentFilters({ workMode: 'All', employmentType: 'All' })}
                className="mt-4 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
              >
                Clear Mode &amp; Type Filters
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {matchingJobs.map((job) => (
                <StudentOpportunityCard
                  key={job.id}
                  job={job}
                  isApplied={appliedOpportunityIds.includes(job.id)}
                  onApply={handleApply}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </PortalLayout>
  );
}
