import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  GraduationCap,
  MapPin,
  ArrowRight,
  GitCompare,
  Check,
} from 'lucide-react';
import { BranchBadge, MatchTierBadge, ScorePill, VerifiedBadge } from './StatusBadge';

export default function CandidateCard({
  candidate,
  match,
  isShortlisted,
  isCompared,
  onToggleShortlist,
  onToggleCompare,
}) {
  return (
    <article className="card-surface card-surface-hover p-5 flex flex-col gap-4">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="h-11 w-11 shrink-0 rounded-md bg-[#142B4A] text-[#F2C94C] font-semibold text-sm flex items-center justify-center border border-[#0B1B30]">
            {candidate.initials}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                to={`/company/candidates/${candidate.id}`}
                className="text-base font-semibold text-[#0B1B30] hover:text-[#1E3E68] transition-colors"
              >
                {candidate.name}
              </Link>
              <BranchBadge branch={candidate.branch} />
              <MatchTierBadge tier={match.tier} />
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#536073]">
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5 text-[#758195]" />
                {candidate.college}
              </span>
              <span>· {candidate.year}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#758195]" />
                {candidate.location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 lg:flex-col lg:items-end lg:gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#758195] font-medium">
              {match.matchedSkills.length > 0 ? 'Matched Skills Avg' : 'Overall Avg'}
            </span>
            <ScorePill score={match.relevantScore} />
          </div>
          <VerifiedBadge label={`${candidate.completedAssessments.length} verified`} />
        </div>
      </div>

      {/* Match explanation */}
      <div className="rounded-md border border-[#E6EAF0] bg-[#F7F8FA] px-3.5 py-2.5 text-xs text-[#202938]">
        <span className="font-semibold text-[#142B4A]">Match evidence: </span>
        {match.reason}
      </div>

      {/* Skills row */}
      <div className="flex flex-wrap gap-1.5">
        {candidate.skills.map((skill) => {
          const isRequired = match.matchedSkills.some((m) => m.name === skill.name);
          return (
            <span
              key={skill.name}
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-[11px] ${
                isRequired
                  ? 'border-[#142B4A] bg-[#EFF3F8] text-[#0B1B30] font-medium'
                  : 'border-[#E2E6EC] bg-white text-[#536073]'
              }`}
            >
              {isRequired && <Check className="h-3 w-3 text-[#142B4A]" />}
              {skill.name}
              <span className="font-mono text-[10px] text-[#536073]">{skill.score}%</span>
            </span>
          );
        })}
      </div>

      {/* Actions */}
      <div className="pt-3 border-t border-[#EFF2F6] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleCompare(candidate.id)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isCompared
                ? 'border-[#142B4A] bg-[#142B4A] text-white'
                : 'border-[#CBD3DF] bg-white text-[#202938] hover:bg-[#F7F8FA]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            {isCompared ? 'Added to Compare' : 'Compare'}
          </button>

          <button
            type="button"
            onClick={() => onToggleShortlist(candidate.id)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isShortlisted
                ? 'border-[#EAD68A] bg-[#FDF6DC] text-[#5B4506]'
                : 'border-[#CBD3DF] bg-white text-[#202938] hover:bg-[#F7F8FA]'
            }`}
          >
            {isShortlisted ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5 text-[#9B7A0B]" />
                Shortlisted
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                Shortlist
              </>
            )}
          </button>
        </div>

        <Link
          to={`/company/candidates/${candidate.id}`}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors"
        >
          Review Evidence
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
