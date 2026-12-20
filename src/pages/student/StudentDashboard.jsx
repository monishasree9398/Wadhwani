import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ClipboardCheck,
  Award,
  CheckCircle2,
  BookmarkCheck,
  GraduationCap,
  MapPin,
  FileText,
  Briefcase,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, ScorePill, VerifiedBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { OPPORTUNITIES, STUDENT_ACTIVITY } from '../../data/mockData';

export default function StudentDashboard() {
  const { currentStudent, assessments, shortlisted, appliedOpportunityIds } = useApp();

  const completedCount = currentStudent.completedAssessments.length;
  const availableCount = assessments.filter(
    (a) => !currentStudent.completedAssessments.some((c) => c.assessmentId === a.id)
  ).length;
  const isStudentShortlisted = shortlisted.some((s) => s.candidateId === currentStudent.id);

  const relevantOpportunities = OPPORTUNITIES.filter(
    (o) => o.branch === currentStudent.branch
  ).slice(0, 3);

  return (
    <PortalLayout
      portal="student"
      title={`Welcome back, ${currentStudent.name.split(' ')[0]}`}
      subtitle={`${currentStudent.branch} · ${currentStudent.college}`}
      actions={
        <Link
          to="/student/assessments"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors"
        >
          <ClipboardCheck className="h-3.5 w-3.5" />
          Browse Assessments
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* Profile Summary Card */}
        <section className="card-surface p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-14 w-14 rounded-md bg-[#142B4A] text-[#F2C94C] text-lg font-bold flex items-center justify-center shrink-0 border border-[#0B1B30]">
              {currentStudent.initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold text-[#0B1B30]">{currentStudent.name}</h2>
                <BranchBadge branch={currentStudent.branch} />
                <VerifiedBadge label="Profile Active (Demo)" />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#536073]">
                <span className="inline-flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5 text-[#758195]" />
                  {currentStudent.college}
                </span>
                <span>{currentStudent.year}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#758195]" />
                  {currentStudent.location}
                </span>
              </div>
            </div>
          </div>

          <Link
            to="/student/profile"
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] transition-colors shrink-0"
          >
            View Engineering Record
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Overall Technical Correctness</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {currentStudent.averageScore}%
              </span>
              <span className="text-[11px] text-[#758195]">avg across {completedCount}</span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-[#EFF2F6] overflow-hidden">
              <div
                className="h-full bg-[#142B4A] rounded-full"
                style={{ width: `${currentStudent.averageScore}%` }}
              />
            </div>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Completed Assessments</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {completedCount}
              </span>
              <span className="text-[11px] text-[#1A5A3A] font-medium inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Verified
              </span>
            </div>
            <p className="mt-3 text-[11px] text-[#758195]">
              Automated + expert review completed
            </p>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Available Assessments</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {availableCount}
              </span>
              <span className="text-[11px] text-[#758195]">Mech &amp; Civil catalogue</span>
            </div>
            <Link
              to="/student/assessments"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#142B4A] hover:underline"
            >
              Explore challenges <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Company Shortlist Status</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                {isStudentShortlisted ? 1 : 0}
              </span>
              <span className="text-[11px] text-[#9B7A0B] font-medium">
                {isStudentShortlisted ? 'Active shortlist' : 'Not yet listed'}
              </span>
            </div>
            <p className="mt-3 text-[11px] text-[#758195]">
              {isStudentShortlisted
                ? 'Kaveri Precision Systems (Demo)'
                : 'Complete assessments to match'}
            </p>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Verified Skills Visualisation */}
          <div className="lg:col-span-7 space-y-6">
            <section className="card-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#142B4A]" />
                    Verified Skill Scores (Technical Correctness)
                  </h3>
                  <p className="text-xs text-[#758195] mt-0.5">
                    Evidence of competence in specific assessed engineering skills
                  </p>
                </div>
                <Link
                  to="/student/skills"
                  className="text-xs font-semibold text-[#142B4A] hover:underline shrink-0"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-3.5">
                {currentStudent.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-medium text-[#202938] truncate">{skill.name}</span>
                        <span className="text-[10px] text-[#758195] border border-[#E2E6EC] rounded px-1.5 py-0.5 bg-[#F7F8FA] shrink-0">
                          {skill.level}
                        </span>
                      </div>
                      <span className="font-mono font-semibold text-[#0B1B30] tabular-nums ml-2">
                        {skill.score}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-sm bg-[#EFF2F6] overflow-hidden">
                      <div
                        className="h-full bg-[#142B4A] rounded-sm transition-all duration-300"
                        style={{ width: `${skill.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Completed Assessments */}
            <section className="card-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#142B4A]" />
                  Completed Assessments &amp; Work Samples
                </h3>
                <Link
                  to="/student/assessments"
                  className="text-xs font-semibold text-[#142B4A] hover:underline"
                >
                  Catalogue
                </Link>
              </div>

              <div className="divide-y divide-[#EFF2F6]">
                {currentStudent.completedAssessments.map((item) => (
                  <div
                    key={item.assessmentId}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[11px] font-semibold text-[#536073]">
                          {item.code}
                        </span>
                        <Link
                          to={`/student/assessments/${item.assessmentId}`}
                          className="text-sm font-semibold text-[#0B1B30] hover:underline"
                        >
                          {item.title}
                        </Link>
                        <VerifiedBadge label="Verified" />
                      </div>
                      <p className="text-xs text-[#758195] mt-0.5">
                        {item.date} · {item.evaluationMethod}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <ScorePill score={item.score} />
                      <Link
                        to={`/student/assessments/${item.assessmentId}/result`}
                        className="rounded-md border border-[#CBD3DF] px-2.5 py-1 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
                      >
                        View Result
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Notifications, Activity, Opportunities */}
          <div className="lg:col-span-5 space-y-6">
            {/* Shortlist Notice */}
            {isStudentShortlisted && (
              <section className="rounded-lg border border-[#EAD68A] bg-[#FCF9EC] p-5">
                <div className="flex items-start gap-3">
                  <BookmarkCheck className="h-5 w-5 text-[#9B7A0B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#6B5004]">
                      Company Shortlist Notification (Demo)
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B1B30]">
                      Kaveri Precision Systems shortlisted your profile
                    </p>
                    <p className="mt-1 text-xs text-[#5A490D] leading-relaxed">
                      Role: Mechanical Design Intern — Rotating Equipment (Peenya, Bengaluru). Switch to the Company Portal to inspect this match from the recruiter's perspective.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Relevant Opportunities */}
            <section className="card-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#142B4A]" />
                  Relevant Bengaluru Opportunities
                </h3>
                <Link
                  to="/student/opportunities"
                  className="text-xs font-semibold text-[#142B4A] hover:underline"
                >
                  All Roles
                </Link>
              </div>
              <div className="space-y-3">
                {relevantOpportunities.map((opp) => {
                  const applied = appliedOpportunityIds.includes(opp.id);
                  return (
                    <div
                      key={opp.id}
                      className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#0B1B30]">{opp.role}</p>
                          <p className="text-xs text-[#536073]">{opp.company}</p>
                        </div>
                        {applied && (
                          <span className="rounded bg-[#EFF8F3] border border-[#B7DBC8] px-1.5 py-0.5 text-[10px] font-medium text-[#1A5A3A]">
                            Applied
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-[#758195]">
                        <span>{opp.location}</span>
                        <span className="font-mono font-medium text-[#142B4A]">{opp.stipend}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Activity */}
            <section className="card-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-4">Recent Activity</h3>
              <ol className="space-y-3.5 border-l border-[#E2E6EC] pl-4 ml-1">
                {STUDENT_ACTIVITY.map((act) => (
                  <li key={act.id} className="relative">
                    <span
                      className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
                        act.type === 'shortlist' ? 'bg-[#F2C94C]' : 'bg-[#142B4A]'
                      }`}
                    />
                    <p className="text-[11px] font-mono text-[#758195]">{act.date}</p>
                    <p className="text-xs font-semibold text-[#0B1B30] mt-0.5">{act.title}</p>
                    <p className="text-xs text-[#536073] mt-0.5 leading-relaxed">{act.detail}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
