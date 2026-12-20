import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, GitCompare, RotateCcw, SlidersHorizontal } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import CandidateCard from '../../components/CandidateCard';
import { useApp } from '../../context/AppContext';
import { evaluateCandidateMatch, SKILL_CATALOG } from '../../data/mockData';
import { APP_CONFIG } from '../../config/appConfig';

export default function FindCandidates() {
  const {
    candidates,
    hiringRequirements,
    activeRequirement,
    setActiveRequirementId,
    isShortlisted,
    toggleShortlist,
    compareIds,
    toggleCompareCandidate,
  } = useApp();

  const [search, setSearch] = useState('');
  const [branch, setBranch] = useState('All');
  const [college, setCollege] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [minScore, setMinScore] = useState(0);
  const [completionFilter, setCompletionFilter] = useState('All');

  const allSkills = useMemo(
    () => [
      ...SKILL_CATALOG['Mechanical Engineering'],
      ...SKILL_CATALOG['Civil Engineering'],
    ],
    []
  );

  const enriched = useMemo(() => {
    return candidates
      .map((candidate) => ({
        candidate,
        match: evaluateCandidateMatch(candidate, activeRequirement),
      }))
      .filter(({ candidate }) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          candidate.name.toLowerCase().includes(q) ||
          candidate.college.toLowerCase().includes(q) ||
          candidate.skills.some((s) => s.name.toLowerCase().includes(q));
        const matchesBranch = branch === 'All' || candidate.branch === branch;
        const matchesCollege = college === 'All' || candidate.college === college;
        const matchesSkill =
          skillFilter === 'All' || candidate.skills.some((s) => s.name === skillFilter);
        const matchesLevel =
          levelFilter === 'All' || candidate.skills.some((s) => s.level === levelFilter);
        const matchesScore = candidate.averageScore >= Number(minScore);
        const matchesCompletion =
          completionFilter === 'All' ||
          (completionFilter === '2+' && candidate.completedAssessments.length >= 2) ||
          (completionFilter === '3+' && candidate.completedAssessments.length >= 3);
        return (
          matchesSearch &&
          matchesBranch &&
          matchesCollege &&
          matchesSkill &&
          matchesLevel &&
          matchesScore &&
          matchesCompletion
        );
      })
      .sort((a, b) => {
        // Prioritize branch match & matched skills count, then technical correctness
        if (a.match.meetsBranch !== b.match.meetsBranch) {
          return a.match.meetsBranch ? -1 : 1;
        }
        if (b.match.matchedSkills.length !== a.match.matchedSkills.length) {
          return b.match.matchedSkills.length - a.match.matchedSkills.length;
        }
        return b.match.relevantScore - a.match.relevantScore;
      });
  }, [
    candidates,
    activeRequirement,
    search,
    branch,
    college,
    skillFilter,
    levelFilter,
    minScore,
    completionFilter,
  ]);

  const resetFilters = () => {
    setSearch('');
    setBranch('All');
    setCollege('All');
    setSkillFilter('All');
    setLevelFilter('All');
    setMinScore(0);
    setCompletionFilter('All');
  };

  return (
    <PortalLayout
      portal="company"
      title="Find Matching Candidates"
      subtitle="Transparent, requirement-driven matching based on verified technical correctness"
      actions={
        compareIds.length >= 2 ? (
          <Link
            to="/company/compare"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#F2C94C] px-3.5 py-2 text-xs font-semibold text-[#0B1B30] hover:bg-[#E5BC3E] transition-colors"
          >
            <GitCompare className="h-3.5 w-3.5" />
            Compare ({compareIds.length})
          </Link>
        ) : (
          <Link
            to="/company/compare"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA]"
          >
            <GitCompare className="h-3.5 w-3.5" />
            Compare ({compareIds.length}/3)
          </Link>
        )
      }
    >
      <div className="space-y-5">
        <DemoNoticeBanner compact />

        {/* Active Requirement Switcher Banner */}
        <section className="rounded-lg border border-[#1E3E68] bg-[#0B1B30] text-white p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#F2C94C] flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Matching Against Active Hiring Requirement
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeRequirement?.requiredSkills?.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-[#2B4B75] bg-[#142B4A] px-2 py-0.5 text-[11px] text-[#E6ECF2]"
                  >
                    {s}
                  </span>
                ))}
                {activeRequirement && (
                  <span className="rounded bg-[#1E3E68] px-2 py-0.5 font-mono text-[11px] text-[#F2C94C]">
                    Min Score: {activeRequirement.minScore}%
                  </span>
                )}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-80">
              <label htmlFor="active-req-select" className="sr-only">
                Select hiring requirement
              </label>
              <select
                id="active-req-select"
                value={activeRequirement?.id || ''}
                onChange={(e) => setActiveRequirementId(e.target.value)}
                className="w-full rounded-md border border-[#365782] bg-[#142B4A] px-3 py-2 text-xs font-medium text-white focus:border-[#F2C94C] focus:outline-none"
              >
                {hiringRequirements.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.title} ({r.branch.split(' ')[0]})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Multi-filter Panel */}
        <section className="card-surface p-4 sm:p-5 space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-[#758195] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate name, college, or verified technical skill..."
              className="w-full rounded-md border border-[#CBD3DF] bg-white pl-9 pr-3 py-2 text-sm focus:border-[#142B4A] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              aria-label="Filter by branch"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value="All">All Branches</option>
              {APP_CONFIG.disciplines.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              aria-label="Filter by college"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value="All">All Colleges</option>
              {APP_CONFIG.colleges.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
              aria-label="Filter by technical skill"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value="All">All Skills</option>
              {allSkills.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              aria-label="Filter by proficiency level"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value="All">All Levels</option>
              {APP_CONFIG.proficiencyLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>

            <select
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              aria-label="Minimum score"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value={0}>Any Score</option>
              <option value={75}>≥ 75% Avg Score</option>
              <option value={80}>≥ 80% Avg Score</option>
              <option value={85}>≥ 85% Avg Score</option>
              <option value={90}>≥ 90% Avg Score</option>
            </select>

            <select
              value={completionFilter}
              onChange={(e) => setCompletionFilter(e.target.value)}
              aria-label="Completed assessments"
              className="rounded-md border border-[#CBD3DF] bg-white px-2.5 py-2 text-xs font-medium"
            >
              <option value="All">Any Completed</option>
              <option value="2+">2+ Assessments</option>
              <option value="3+">3+ Assessments</option>
            </select>
          </div>

          <div className="pt-2.5 border-t border-[#EFF2F6] flex flex-wrap items-center justify-between gap-2 text-xs text-[#758195]">
            <span className="inline-flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5" />
              Showing <span className="font-semibold text-[#0B1B30]">{enriched.length}</span> of {candidates.length} candidates · Location: Bengaluru, Karnataka
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#142B4A] font-medium hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          </div>
        </section>

        {/* Candidate List */}
        {enriched.length === 0 ? (
          <div className="card-surface p-10 text-center">
            <p className="text-sm font-semibold text-[#0B1B30]">No candidates match those filters</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {enriched.map(({ candidate, match }) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                match={match}
                isShortlisted={isShortlisted(candidate.id)}
                isCompared={compareIds.includes(candidate.id)}
                onToggleShortlist={(id) => toggleShortlist(id, activeRequirement?.id)}
                onToggleCompare={toggleCompareCandidate}
              />
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
