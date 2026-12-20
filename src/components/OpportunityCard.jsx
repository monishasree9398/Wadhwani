import React from 'react';
import { MapPin, Clock, CheckCircle2, Building2, ArrowRight } from 'lucide-react';
import { BranchBadge } from './StatusBadge';

export default function OpportunityCard({ opportunity, isApplied, onApply }) {
  return (
    <article className="card-surface card-surface-hover p-5 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <BranchBadge branch={opportunity.branch} />
            <span className="text-[11px] text-[#758195] font-medium">{opportunity.workMode}</span>
            <span className="text-[11px] text-[#758195]">· Posted {opportunity.postedDate}</span>
          </div>
          <h3 className="mt-2 text-base font-semibold text-[#0B1B30]">{opportunity.role}</h3>
          <p className="mt-0.5 text-sm text-[#536073] inline-flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-[#758195]" />
            {opportunity.company}
            <span className="text-[#CBD3DF]">|</span>
            <span className="text-xs text-[#758195]">{opportunity.sector}</span>
          </p>
        </div>

        <div className="shrink-0 sm:text-right">
          <p className="font-mono text-sm font-semibold text-[#0B1B30]">{opportunity.stipend}</p>
          <p className="text-[11px] text-[#758195] mt-0.5">Min score: {opportunity.minScore}%</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {opportunity.requiredSkills.map((skill) => (
          <span
            key={skill}
            className="rounded border border-[#DCE2EA] bg-[#F7F8FA] px-2 py-0.5 text-xs text-[#202938]"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="pt-3 border-t border-[#EFF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#536073]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#758195]" />
            {opportunity.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#758195]" />
            {opportunity.duration}
          </span>
          <span>{opportunity.eligibility}</span>
        </div>

        <button
          type="button"
          disabled={isApplied}
          onClick={() => onApply(opportunity)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors shrink-0 ${
            isApplied
              ? 'border border-[#B7DBC8] bg-[#EFF8F3] text-[#1A5A3A] cursor-default'
              : 'bg-[#142B4A] text-white hover:bg-[#0B1B30] cursor-pointer'
          }`}
        >
          {isApplied ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Applied (Demo)
            </>
          ) : (
            <>
              Apply with Verified Profile
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
