import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FilePlus2,
  ClipboardPlus,
  Users,
  BookmarkCheck,
  ArrowRight,
  GitCompare,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, MatchTierBadge, ScorePill } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { evaluateCandidateMatch } from '../../data/mockData';

export default function CompanyDashboard() {
  const navigate = useNavigate();
  const {
    candidates,
    hiringRequirements,
    activeRequirement,
    setActiveRequirementId,
    shortlisted,
    compareIds,
  } = useApp();

  const matches = candidates
    .map((c) => ({ candidate: c, match: evaluateCandidateMatch(c, activeRequirement) }))
    .filter((item) => item.match.meetsBranch)
    .sort((a, b) => b.match.relevantScore - a.match.relevantScore);

  const strongMatchesCount = matches.filter((m) => m.match.tier === 'Strong Match').length;

  const openRequirementMatches = (id) => {
    setActiveRequirementId(id);
    navigate('/company/candidates');
  };

  return (
    <PortalLayout
      portal="company"
      title="Company Hiring Dashboard"
      subtitle="Kaveri Precision Systems (Demo) · Bengaluru Engineering Recruitment"
      actions={
        <div className="flex items-center gap-2">
          <Link
            to="/company/assessments"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] transition-colors"
          >
            <ClipboardPlus className="h-3.5 w-3.5" />
            Create Assessment
          </Link>
          <Link
            to="/company/requirements"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            New Requirement
          </Link>
        </div>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* KPI Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Active Hiring Requirements</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
              {hiringRequirements.length}
            </p>
            <Link
              to="/company/requirements"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#142B4A] hover:underline"
            >
              Manage requirements <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Verified Candidate Pool</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
              {candidates.length}
            </p>
            <p className="mt-3 text-[11px] text-[#758195]">
              Mechanical &amp; Civil · Bengaluru
            </p>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Strong Matches (Active Role)</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
              {strongMatchesCount}
            </p>
            <p className="mt-3 text-[11px] text-[#1A5A3A] font-medium inline-flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Meets all required skills
            </p>
          </div>

          <div className="card-surface p-5">
            <p className="text-xs font-medium text-[#758195]">Shortlisted Candidates</p>
            <p className="mt-2 font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
              {shortlisted.length}
            </p>
            <Link
              to="/company/shortlisted"
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#142B4A] hover:underline"
            >
              Open shortlist <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Top Matched Candidates for Active Requirement */}
          <div className="lg:col-span-7 space-y-6">
            <section className="card-surface overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#142B4A]" />
                    Matching Candidates
                  </h2>
                  <p className="text-xs text-[#758195] mt-0.5">
                    Active role:{' '}
                    <span className="font-medium text-[#202938]">
                      {activeRequirement?.title || 'All Roles'}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {compareIds.length >= 2 && (
                    <Link
                      to="/company/compare"
                      className="inline-flex items-center gap-1 rounded-md border border-[#CBD3DF] bg-white px-2.5 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
                    >
                      <GitCompare className="h-3.5 w-3.5" />
                      Compare ({compareIds.length})
                    </Link>
                  )}
                  <Link
                    to="/company/candidates"
                    className="inline-flex items-center gap-1 rounded-md bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B1B30]"
                  >
                    Find Candidates
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-[#EFF2F6]">
                {matches.slice(0, 4).map(({ candidate, match }) => (
                  <div
                    key={candidate.id}
                    className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAFBFC]"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="h-10 w-10 rounded-md bg-[#142B4A] text-[#F2C94C] font-semibold text-xs flex items-center justify-center shrink-0">
                        {candidate.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            to={`/company/candidates/${candidate.id}`}
                            className="text-sm font-semibold text-[#0B1B30] hover:underline"
                          >
                            {candidate.name}
                          </Link>
                          <MatchTierBadge tier={match.tier} />
                        </div>
                        <p className="text-xs text-[#758195] mt-0.5 truncate">
                          {candidate.college} · {match.matchedSkills.length}/
                          {activeRequirement?.requiredSkills?.length || 0} required skills
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <ScorePill score={match.relevantScore} />
                      <Link
                        to={`/company/candidates/${candidate.id}`}
                        className="rounded-md border border-[#CBD3DF] px-2.5 py-1 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
                      >
                        Review
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Active Requirements + Shortlist Preview */}
          <div className="lg:col-span-5 space-y-6">
            <section className="card-surface p-5">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h2 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#142B4A]" />
                  Hiring Requirements
                </h2>
                <Link
                  to="/company/requirements"
                  className="text-xs font-semibold text-[#142B4A] hover:underline"
                >
                  Create New
                </Link>
              </div>
              <div className="space-y-3">
                {hiringRequirements.map((req) => {
                  const isActive = activeRequirement?.id === req.id;
                  return (
                    <div
                      key={req.id}
                      className={`rounded-md border p-3.5 transition-colors ${
                        isActive
                          ? 'border-[#142B4A] bg-[#F4F7FB]'
                          : 'border-[#E2E6EC] bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <BranchBadge branch={req.branch} />
                            {isActive && (
                              <span className="rounded bg-[#142B4A] px-1.5 py-0.5 text-[10px] font-semibold text-[#F2C94C]">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-[#0B1B30]">{req.title}</p>
                          <p className="text-[11px] text-[#758195] mt-0.5">
                            {req.openings} opening(s) · Min {req.minScore}% · {req.requiredSkills.length} skills
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => openRequirementMatches(req.id)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#142B4A] hover:underline cursor-pointer"
                      >
                        View matching candidates
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="card-surface p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                  <BookmarkCheck className="h-4 w-4 text-[#9B7A0B]" />
                  Recent Shortlist ({shortlisted.length})
                </h2>
                <Link
                  to="/company/shortlisted"
                  className="text-xs font-semibold text-[#142B4A] hover:underline"
                >
                  Manage
                </Link>
              </div>
              {shortlisted.length === 0 ? (
                <p className="text-xs text-[#758195]">
                  No candidates shortlisted yet. Review evidence on the Find Candidates page.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {shortlisted.slice(0, 3).map((entry) => {
                    const cand = candidates.find((c) => c.id === entry.candidateId);
                    if (!cand) return null;
                    return (
                      <Link
                        key={entry.candidateId}
                        to={`/company/candidates/${cand.id}`}
                        className="flex items-center justify-between gap-2 rounded-md border border-[#E2E6EC] bg-[#FCF9EC] px-3 py-2.5 hover:border-[#EAD68A]"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0B1B30] truncate">{cand.name}</p>
                          <p className="text-[11px] text-[#5A490D] truncate">{cand.college}</p>
                        </div>
                        <ScorePill score={cand.averageScore} />
                      </Link>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
