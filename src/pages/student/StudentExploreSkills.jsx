import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import StudentFiltersBar from '../../components/StudentFiltersBar';
import SkillIcon from '../../components/SkillIcon';
import { useApp } from '../../context/AppContext';
import { SKILLS_BY_BRANCH, filterOpportunities } from '../../data/studentSkillsData';

export default function StudentExploreSkills() {
  const navigate = useNavigate();
  const {
    studentProfile,
    studentFilters,
    updateStudentFilters,
    completedSkillTests,
  } = useApp();

  const { branch, workMode, employmentType } = studentFilters;
  const skills = SKILLS_BY_BRANCH[branch] || [];

  const handleSelectSkill = (skillId) => {
    navigate(`/student/explore/${skillId}`);
  };

  return (
    <PortalLayout
      portal="student"
      title="Explore Skills"
      subtitle={
        studentProfile
          ? `${studentProfile.fullName} · ${studentProfile.college} · ${studentProfile.branch}`
          : branch
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Hero Header */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              Explore the skills that industry demands.
            </h2>
            <p className="mt-1.5 text-sm text-[#536073]">
              Choose a technical skill, understand what companies expect, demonstrate your knowledge and discover opportunities that require it.
            </p>
          </div>
        </section>

        {/* Three Prominent Filter Dropdowns */}
        <section className="card-surface p-4 sm:p-5">
          <StudentFiltersBar
            branch={branch}
            workMode={workMode}
            employmentType={employmentType}
            onBranchChange={(next) => updateStudentFilters({ branch: next })}
            onWorkModeChange={(next) => updateStudentFilters({ workMode: next })}
            onEmploymentTypeChange={(next) => updateStudentFilters({ employmentType: next })}
          />
        </section>

        {/* Exactly 9 Skill Cards — Clean 3×3 Grid */}
        <section>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {skills.map((skill) => {
              const completed = completedSkillTests[skill.id];
              const matchCount = filterOpportunities({
                branch,
                skillId: skill.id,
                workMode,
                employmentType,
              }).length;

              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => handleSelectSkill(skill.id)}
                  className="group text-left card-surface p-5 flex flex-col h-full cursor-pointer transition-all duration-150 hover:border-[#142B4A] hover:shadow-[0_8px_22px_rgba(11,27,48,0.08)] hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#142B4A]/20"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="h-11 w-11 rounded-lg bg-[#F0F4F8] text-[#142B4A] border border-[#DCE4EE] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#142B4A] group-hover:text-[#F2C94C] group-hover:border-[#142B4A]">
                      <SkillIcon name={skill.icon} className="h-5 w-5" />
                    </div>

                    {completed && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#B7DBC8] bg-[#EFF8F3] px-2 py-0.5 text-[11px] font-semibold text-[#1A5A3A]">
                        <CheckCircle2 className="h-3 w-3" />
                        {completed.score}%
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#0B1B30] group-hover:text-[#142B4A]">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#536073] leading-relaxed flex-1">
                    {skill.tagline}
                  </p>

                  <div className="mt-5 pt-3 border-t border-[#EFF2F6] flex items-center justify-between text-xs">
                    <span className="text-[#758195]">
                      {matchCount} {matchCount === 1 ? 'role' : 'roles'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#142B4A] group-hover:translate-x-0.5 transition-transform">
                      Explore
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
