import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Minus,
  X,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, MatchTierBadge, ScorePill } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { evaluateCandidateMatch } from '../../data/mockData';

export default function CandidateComparison() {
  const {
    candidates,
    compareIds,
    toggleCompareCandidate,
    setCompareIds,
    activeRequirement,
    isShortlisted,
    toggleShortlist,
  } = useApp();

  const comparedCandidates = compareIds
    .map((id) => candidates.find((c) => c.id === id))
    .filter(Boolean);

  const reqSkills = activeRequirement?.requiredSkills || [];

  const handleQuickAdd = (id) => {
    if (!id) return;
    toggleCompareCandidate(id);
  };

  return (
    <PortalLayout
      portal="company"
      title="Compare Candidates"
      subtitle="Compare candidates on selected requirements & technical correctness"
      actions={
        <Link
          to="/company/candidates"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Find Candidates
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* Active Requirement Context + Add Dropdown */}
        <section className="card-surface p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#758195]">
              Comparing Against Active Requirement
            </p>
            <p className="text-sm font-semibold text-[#0B1B30] mt-0.5">
              {activeRequirement?.title || 'None selected'}
            </p>
            {activeRequirement && (
              <p className="text-xs text-[#536073] mt-0.5">
                {activeRequirement.branch} · Minimum technical correctness: {activeRequirement.minScore}%
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {comparedCandidates.length < 3 && (
              <select
                value=""
                onChange={(e) => handleQuickAdd(e.target.value)}
                aria-label="Add candidate to comparison"
                className="rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#202938]"
              >
                <option value="">+ Add candidate to compare</option>
                {candidates
                  .filter((c) => !compareIds.includes(c.id))
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.branch.split(' ')[0]} · {c.averageScore}%)
                    </option>
                  ))}
              </select>
            )}
            {comparedCandidates.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#536073] hover:text-[#0B1B30] cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
        </section>

        {comparedCandidates.length < 2 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-sm font-semibold text-[#0B1B30]">
              Select at least 2 candidates to compare side-by-side
            </p>
            <p className="mt-1 text-xs text-[#758195]">
              Use the dropdown above or click &ldquo;Compare&rdquo; on any candidate card in Find Candidates.
            </p>
            <Link
              to="/company/candidates"
              className="mt-4 inline-flex items-center rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
            >
              Browse Candidates
            </Link>
          </div>
        ) : (
          <section className="card-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#E2E6EC] bg-[#F7F8FA]">
                    <th className="py-4 px-5 w-56 text-xs font-semibold uppercase tracking-wider text-[#536073] align-top">
                      Criterion
                    </th>
                    {comparedCandidates.map((cand) => {
                      const short = isShortlisted(cand.id);
                      return (
                        <th key={cand.id} className="py-4 px-5 align-top border-l border-[#E2E6EC]">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <div className="h-9 w-9 rounded-md bg-[#142B4A] text-[#F2C94C] text-xs font-bold flex items-center justify-center shrink-0">
                                {cand.initials}
                              </div>
                              <div>
                                <Link
                                  to={`/company/candidates/${cand.id}`}
                                  className="text-sm font-semibold text-[#0B1B30] hover:underline"
                                >
                                  {cand.name}
                                </Link>
                                <p className="text-[11px] font-normal text-[#758195]">
                                  {cand.college}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleCompareCandidate(cand.id)}
                              className="text-[#94A3B8] hover:text-[#0B1B30] cursor-pointer"
                              aria-label={`Remove ${cand.name} from comparison`}
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => toggleShortlist(cand.id, activeRequirement?.id)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                                short
                                  ? 'border-[#EAD68A] bg-[#FDF6DC] text-[#5B4506]'
                                  : 'border-[#142B4A] bg-[#142B4A] text-white hover:bg-[#0B1B30]'
                              }`}
                            >
                              {short ? (
                                <>
                                  <BookmarkCheck className="h-3 w-3 text-[#9B7A0B]" />
                                  Shortlisted
                                </>
                              ) : (
                                <>
                                  <Bookmark className="h-3 w-3" />
                                  Shortlist
                                </>
                              )}
                            </button>
                            <Link
                              to={`/company/candidates/${cand.id}`}
                              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
                            >
                              Full Evidence
                            </Link>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFF2F6] text-xs">
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-[#536073]">Branch</td>
                    {comparedCandidates.map((cand) => (
                      <td key={cand.id} className="py-3.5 px-5 border-l border-[#EFF2F6]">
                        <BranchBadge branch={cand.branch} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-[#536073]">Academic Year &amp; CGPA</td>
                    {comparedCandidates.map((cand) => (
                      <td key={cand.id} className="py-3.5 px-5 border-l border-[#EFF2F6] text-[#202938]">
                        {cand.year} · <span className="font-mono">{cand.cgpa}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-[#536073]">Match Status</td>
                    {comparedCandidates.map((cand) => {
                      const m = evaluateCandidateMatch(cand, activeRequirement);
                      return (
                        <td key={cand.id} className="py-3.5 px-5 border-l border-[#EFF2F6]">
                          <MatchTierBadge tier={m.tier} />
                          <p className="mt-1 text-[11px] text-[#758195] leading-snug">{m.reason}</p>
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="bg-[#FAFBFD]">
                    <td className="py-3.5 px-5 font-semibold text-[#0B1B30]">
                      Overall Technical Correctness
                    </td>
                    {comparedCandidates.map((cand) => (
                      <td key={cand.id} className="py-3.5 px-5 border-l border-[#EFF2F6]">
                        <ScorePill score={cand.averageScore} />
                        <span className="ml-2 text-[11px] text-[#758195]">
                          ({cand.completedAssessments.length} verified)
                        </span>
                      </td>
                    ))}
                  </tr>

                  {/* Required skills comparison rows */}
                  {reqSkills.map((skillName) => (
                    <tr key={skillName}>
                      <td className="py-3 px-5 font-medium text-[#202938]">
                        {skillName}
                        <span className="block text-[10px] text-[#758195]">Required skill</span>
                      </td>
                      {comparedCandidates.map((cand) => {
                        const found = cand.skills.find((s) => s.name === skillName);
                        return (
                          <td key={cand.id} className="py-3 px-5 border-l border-[#EFF2F6]">
                            {found ? (
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-3.5 w-3.5 text-[#1A5A3A]" />
                                <span className="font-mono font-semibold text-[#0B1B30]">
                                  {found.score}%
                                </span>
                                <span className="text-[11px] text-[#758195]">{found.level}</span>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                                <Minus className="h-3.5 w-3.5" />
                                Not yet assessed
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  <tr>
                    <td className="py-3.5 px-5 font-semibold text-[#536073]">Availability</td>
                    {comparedCandidates.map((cand) => (
                      <td key={cand.id} className="py-3.5 px-5 border-l border-[#EFF2F6] text-[#536073]">
                        {cand.availability}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </PortalLayout>
  );
}
