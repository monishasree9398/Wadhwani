import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BranchBadge, DifficultyBadge, ScorePill } from './StatusBadge';

export default function AssessmentCard({ assessment }) {
  const isCompleted = assessment.status === 'Completed' && Boolean(assessment.sampleSubmission);

  return (
    <article className="card-surface card-surface-hover flex flex-col h-full overflow-hidden">
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] font-semibold text-[#536073] bg-[#F7F8FA] border border-[#E2E6EC] rounded px-1.5 py-0.5">
              {assessment.code}
            </span>
            <BranchBadge branch={assessment.branch} />
            <DifficultyBadge difficulty={assessment.difficulty} />
          </div>
          {isCompleted && (
            <ScorePill score={assessment.sampleSubmission.technicalCorrectnessScore} />
          )}
        </div>

        <h3 className="mt-3.5 text-[15px] font-semibold text-[#0B1B30] leading-snug">
          {assessment.title}
        </h3>
        <p className="mt-1.5 text-sm text-[#536073] leading-relaxed line-clamp-2">
          {assessment.shortDescription}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {assessment.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded bg-[#F7F8FA] border border-[#E2E6EC] px-2 py-0.5 text-[11px] text-[#536073]"
            >
              {skill}
            </span>
          ))}
          {assessment.skills.length > 3 && (
            <span className="rounded bg-[#F7F8FA] border border-[#E2E6EC] px-2 py-0.5 text-[11px] text-[#758195]">
              +{assessment.skills.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#EFF2F6] text-xs text-[#758195]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {assessment.duration}
            </span>
            <span>{assessment.type}</span>
          </div>

          {isCompleted ? (
            <span className="inline-flex items-center gap-1 text-[#1A5A3A] font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </span>
          ) : (
            <span className="text-[#758195]">Available</span>
          )}
        </div>
      </div>

      <div className="px-5 py-3 bg-[#F7F8FA] border-t border-[#E2E6EC] flex items-center justify-between gap-2">
        <Link
          to={`/student/assessments/${assessment.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:text-[#0B1B30]"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {isCompleted && (
          <Link
            to={`/student/assessments/${assessment.id}/result`}
            className="text-xs font-medium text-[#536073] hover:text-[#142B4A] underline underline-offset-2"
          >
            Sample Result
          </Link>
        )}
      </div>
    </article>
  );
}
