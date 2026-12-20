import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Save, ArrowRight, BookmarkCheck, GraduationCap } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, ScorePill, VerifiedBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';

function ShortlistNoteEditor({ candidateId, initialNote, onSave }) {
  const [draft, setDraft] = useState(initialNote || '');
  const dirty = draft !== (initialNote || '');

  return (
    <div className="mt-3 pt-3 border-t border-[#EFF2F6]">
      <label
        htmlFor={`note-${candidateId}`}
        className="block text-[11px] font-semibold text-[#536073] mb-1.5"
      >
        Hiring Team Notes
      </label>
      <div className="flex flex-col sm:flex-row gap-2">
        <textarea
          id={`note-${candidateId}`}
          rows={2}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Record technical observations or interview questions..."
          className="flex-1 rounded-md border border-[#CBD3DF] bg-[#F7F8FA] px-3 py-2 text-xs text-[#202938] focus:bg-white focus:border-[#142B4A] focus:outline-none"
        />
        <button
          type="button"
          disabled={!dirty}
          onClick={() => onSave(candidateId, draft)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold shrink-0 self-end transition-colors ${
            dirty
              ? 'bg-[#142B4A] text-white hover:bg-[#0B1B30] cursor-pointer'
              : 'bg-[#EFF2F6] text-[#98A2B3] cursor-default'
          }`}
        >
          <Save className="h-3.5 w-3.5" />
          Save Note
        </button>
      </div>
    </div>
  );
}

export default function Shortlisted() {
  const {
    shortlisted,
    candidates,
    hiringRequirements,
    updateShortlistNote,
    removeFromShortlist,
  } = useApp();

  return (
    <PortalLayout
      portal="company"
      title="Shortlisted Candidates"
      subtitle="Review saved candidates, attach technical notes, and manage hiring progress"
      actions={
        <Link
          to="/company/candidates"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30]"
        >
          Add More Candidates
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {shortlisted.length === 0 ? (
          <div className="card-surface p-12 text-center">
            <BookmarkCheck className="h-9 w-9 text-[#94A3B8] mx-auto" />
            <h2 className="mt-3 text-base font-semibold text-[#0B1B30]">
              Your shortlist is currently empty
            </h2>
            <p className="mt-1 text-xs text-[#758195] max-w-md mx-auto">
              Browse verified Mechanical and Civil Engineering students on the Find Candidates page and shortlist candidates whose demonstrated skills match your role.
            </p>
            <Link
              to="/company/candidates"
              className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
            >
              Find Candidates
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {shortlisted.map((entry) => {
              const cand = candidates.find((c) => c.id === entry.candidateId);
              if (!cand) return null;
              const req = hiringRequirements.find((r) => r.id === entry.requirementId);

              return (
                <article key={entry.candidateId} className="card-surface p-5">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="h-11 w-11 rounded-md bg-[#142B4A] text-[#F2C94C] font-semibold text-sm flex items-center justify-center shrink-0">
                        {cand.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            to={`/company/candidates/${cand.id}`}
                            className="text-base font-semibold text-[#0B1B30] hover:underline"
                          >
                            {cand.name}
                          </Link>
                          <BranchBadge branch={cand.branch} />
                          <VerifiedBadge label="Shortlisted" />
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#536073]">
                          <span className="inline-flex items-center gap-1">
                            <GraduationCap className="h-3.5 w-3.5 text-[#758195]" />
                            {cand.college}
                          </span>
                          <span>· {cand.year}</span>
                          <span>· Added {entry.addedDate}</span>
                        </div>
                        {req && (
                          <p className="mt-1.5 text-[11px] font-medium text-[#142B4A]">
                            Shortlisted for: <span className="font-semibold">{req.title}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <div className="flex items-center gap-1.5 mr-1">
                        <span className="text-[11px] text-[#758195]">Avg Score</span>
                        <ScorePill score={cand.averageScore} />
                      </div>
                      <Link
                        to={`/company/candidates/${cand.id}`}
                        className="inline-flex items-center gap-1 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA]"
                      >
                        Review Evidence
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromShortlist(cand.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#F2C6C6] bg-[#FEF3F2] px-3 py-1.5 text-xs font-semibold text-[#B42318] hover:bg-[#FEE4E2] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  </div>

                  <ShortlistNoteEditor
                    candidateId={cand.id}
                    initialNote={entry.note}
                    onSave={updateShortlistNote}
                  />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
