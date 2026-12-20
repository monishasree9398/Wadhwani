import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Award } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import SkillIcon from '../../components/SkillIcon';
import { ScorePill, VerifiedBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { INDUSTRY_SKILLS } from '../../data/studentSkillsData';

export default function StudentSkills() {
  const { studentProfile, completedSkillTests } = useApp();

  const verifiedSkills = INDUSTRY_SKILLS.filter((s) => Boolean(completedSkillTests[s.id])).map(
    (s) => ({
      ...s,
      result: completedSkillTests[s.id],
    })
  );

  const avgScore =
    verifiedSkills.length > 0
      ? Math.round(
          verifiedSkills.reduce((acc, item) => acc + item.result.score, 0) /
            verifiedSkills.length
        )
      : null;

  return (
    <PortalLayout
      portal="student"
      title="My Skills"
      subtitle={
        studentProfile
          ? `${studentProfile.fullName} · ${studentProfile.college} · ${studentProfile.branch}`
          : 'Verified skills and demo assessment scores'
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Clean Stats Row */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="card-surface p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#758195]">Verified Skills (Demo)</p>
              <p className="mt-1 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {verifiedSkills.length}
              </p>
            </div>
            <div className="h-11 w-11 rounded-lg bg-[#EFF8F3] border border-[#C6DFD2] text-[#1A5A3A] flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
          </div>

          <div className="card-surface p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#758195]">Average Technical Correctness</p>
              <p className="mt-1 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {avgScore !== null ? `${avgScore}%` : '—'}
              </p>
            </div>
            <div className="h-11 w-11 rounded-lg bg-[#F0F4F8] border border-[#CBD3DF] text-[#142B4A] flex items-center justify-center">
              <Award className="h-5 w-5" />
            </div>
          </div>
        </section>

        {/* Verified Skills Grid / Empty State */}
        {verifiedSkills.length === 0 ? (
          <section className="card-surface p-10 text-center">
            <Award className="h-8 w-8 text-[#94A6BE] mx-auto" />
            <h2 className="mt-3 text-base font-semibold text-[#0B1B30]">
              No verified skills yet
            </h2>
            <p className="mt-1 text-xs text-[#758195] max-w-sm mx-auto">
              Pick a skill and complete the simulated test to record an illustrative technical correctness score.
            </p>
            <Link
              to="/student"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#142B4A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1B30]"
            >
              Explore Skills
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {verifiedSkills.map(({ id, name, branch, icon, result }) => (
              <article key={id} className="card-surface p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#142B4A] text-[#F2C94C] flex items-center justify-center shrink-0">
                    <SkillIcon name={icon} className="h-5 w-5" />
                  </div>
                  <VerifiedBadge label="Verified (Demo)" />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#0B1B30]">{name}</h3>
                  <p className="text-xs text-[#758195] mt-0.5">{branch}</p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[#536073]">Technical Correctness</span>
                    <ScorePill score={result.score} />
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#EFF2F6] overflow-hidden">
                    <div
                      className="h-full bg-[#142B4A] rounded-full"
                      style={{ width: `${result.score}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-[#EFF2F6] flex items-center justify-between text-xs">
                  <span className="text-[#758195]">{result.date}</span>
                  <Link
                    to={`/student/explore/${id}#opportunities`}
                    className="inline-flex items-center gap-1 font-semibold text-[#142B4A] hover:underline"
                  >
                    Matching jobs
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </article>
            ))}
          </section>
        )}

        <p className="text-[11px] text-[#758195] text-center">
          All verification statuses and scores shown above are illustrative demo data.
        </p>
      </div>
    </PortalLayout>
  );
}
