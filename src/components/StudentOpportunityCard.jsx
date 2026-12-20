import React from 'react';
import { MapPin, Clock, Building2, CheckCircle2, ArrowRight, GraduationCap } from 'lucide-react';

export default function StudentOpportunityCard({ job, isApplied, onApply }) {
  return (
    <article className="card-surface card-surface-hover p-5 flex flex-col gap-3.5">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center rounded border border-[#CBD3DF] bg-[#F0F4F8] px-2 py-0.5 text-[11px] font-medium text-[#142B4A]">
              {job.workMode}
            </span>
            <span className="inline-flex items-center rounded border border-[#EAD68A] bg-[#FDF6DC] px-2 py-0.5 text-[11px] font-medium text-[#5B4506]">
              {job.employmentType}
            </span>
            <span className="text-[11px] font-mono text-[#536073]">{job.duration}</span>
          </div>

          <h3 className="text-base font-semibold text-[#0B1B30]">{job.title}</h3>
          <p className="mt-0.5 text-sm text-[#536073] inline-flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-[#758195] shrink-0" />
            <span>{job.company}</span>
          </p>
        </div>

        <button
          type="button"
          disabled={isApplied}
          onClick={() => onApply(job)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors shrink-0 ${
            isApplied
              ? 'border border-[#B7DBC8] bg-[#EFF8F3] text-[#1A5A3A] cursor-default'
              : 'bg-[#142B4A] text-white hover:bg-[#0B1B30] cursor-pointer'
          }`}
        >
          {isApplied ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Applied
            </>
          ) : (
            <>
              Apply
              <ArrowRight className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Required Skills */}
      <div className="flex flex-wrap gap-1.5">
        {job.requiredSkills.map((skill) => (
          <span
            key={skill}
            className="rounded border border-[#E2E6EC] bg-[#F7F8FA] px-2 py-0.5 text-xs text-[#202938]"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Meta Footer */}
      <div className="pt-3 border-t border-[#EFF2F6] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#536073]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-[#758195]" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#758195]" />
          {job.duration}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <GraduationCap className="h-3.5 w-3.5 text-[#758195]" />
          {job.eligibility}
        </span>
      </div>
    </article>
  );
}
