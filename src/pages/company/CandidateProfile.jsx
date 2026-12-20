import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  GitCompare,
  GraduationCap,
  MapPin,
  Calendar,
  Save,
  Check,
  FolderOpen,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, MatchTierBadge, ScorePill, VerifiedBadge } from '../../components/StatusBadge';
import { GenericEngineeringDiagram } from '../../components/TechnicalDiagrams';
import { useApp } from '../../context/AppContext';
import { evaluateCandidateMatch } from '../../data/mockData';
import { APP_CONFIG } from '../../config/appConfig';

export default function CandidateProfile() {
  const { id } = useParams();
  const {
    candidates,
    activeRequirement,
    isShortlisted,
    toggleShortlist,
    shortlisted,
    updateShortlistNote,
    compareIds,
    toggleCompareCandidate,
  } = useApp();

  const candidate = candidates.find((c) => c.id === id);
  const shortlistEntry = shortlisted.find((s) => s.candidateId === id);
  const [note, setNote] = useState(shortlistEntry?.note || '');

  useEffect(() => {
    setNote(shortlistEntry?.note || '');
  }, [shortlistEntry]);

  if (!candidate) {
    return (
      <PortalLayout portal="company" title="Candidate Not Found">
        <div className="card-surface p-10 text-center">
          <p className="text-sm font-semibold text-[#0B1B30]">Candidate profile not found.</p>
          <Link
            to="/company/candidates"
            className="mt-4 inline-flex items-center rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Candidates
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const match = evaluateCandidateMatch(candidate, activeRequirement);
  const currentlyShortlisted = isShortlisted(candidate.id);
  const currentlyCompared = compareIds.includes(candidate.id);

  return (
    <PortalLayout
      portal="company"
      title={candidate.name}
      subtitle={`${candidate.branch} · ${candidate.college}`}
      actions={
        <Link
          to="/company/candidates"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Search
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* Candidate Overview Card */}
        <section className="card-surface p-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-md bg-[#142B4A] text-[#F2C94C] text-lg font-bold flex items-center justify-center shrink-0">
                {candidate.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-[#0B1B30]">{candidate.name}</h2>
                  <BranchBadge branch={candidate.branch} />
                  <MatchTierBadge tier={match.tier} />
                  <VerifiedBadge label="Demo Verified" />
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#536073]">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="h-3.5 w-3.5 text-[#758195]" />
                    {candidate.college}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#758195]" />
                    {candidate.year} (CGPA {candidate.cgpa})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#758195]" />
                    {candidate.location}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#536073] max-w-2xl leading-relaxed">
                  {candidate.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0 min-w-[210px]">
              <div className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-4 py-3 text-center">
                <p className="text-[11px] font-medium text-[#758195]">
                  Avg. Technical Correctness
                </p>
                <p className="font-mono text-3xl font-bold text-[#0B1B30] tabular-nums">
                  {candidate.averageScore}%
                </p>
                <p className="text-[10px] text-[#758195] mt-0.5">
                  Across {candidate.completedAssessments.length} assessment(s)
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleShortlist(candidate.id, activeRequirement?.id)}
                className={`w-full inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  currentlyShortlisted
                    ? 'border border-[#EAD68A] bg-[#FDF6DC] text-[#5B4506]'
                    : 'bg-[#142B4A] text-white hover:bg-[#0B1B30]'
                }`}
              >
                {currentlyShortlisted ? (
                  <>
                    <BookmarkCheck className="h-3.5 w-3.5 text-[#9B7A0B]" />
                    Shortlisted (Click to Remove)
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5" />
                    Shortlist Candidate
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleCompareCandidate(candidate.id)}
                className={`w-full inline-flex items-center justify-center gap-1.5 rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  currentlyCompared
                    ? 'border-[#142B4A] bg-[#EFF3F8] text-[#142B4A]'
                    : 'border-[#CBD3DF] bg-white text-[#202938] hover:bg-[#F7F8FA]'
                }`}
              >
                <GitCompare className="h-3.5 w-3.5" />
                {currentlyCompared ? 'In Comparison Tray' : 'Add to Comparison'}
              </button>
            </div>
          </div>

          {activeRequirement && (
            <div className="mt-5 pt-4 border-t border-[#EFF2F6] rounded-md bg-[#F7F8FA] p-3.5 text-xs text-[#202938]">
              <span className="font-semibold text-[#142B4A]">
                Match vs. {activeRequirement.title}:{' '}
              </span>
              {match.reason}
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Verified Assessments & Work Samples */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0B1B30]">
                Assessment Evidence &amp; Submitted Drawings
              </h3>
              <span className="text-[11px] text-[#758195]">
                Sole metric: {APP_CONFIG.scoringPolicy.dimension}
              </span>
            </div>

            {candidate.completedAssessments.map((item) => (
              <article key={item.assessmentId} className="card-surface p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#536073] bg-[#F7F8FA] border border-[#E2E6EC] rounded px-1.5 py-0.5">
                        {item.code}
                      </span>
                      <h4 className="text-base font-semibold text-[#0B1B30]">{item.title}</h4>
                      <VerifiedBadge label={item.status} />
                    </div>
                    <p className="text-xs text-[#758195] mt-1">
                      Completed {item.date} · {item.evaluationMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#758195]">Tech. Correctness</span>
                    <ScorePill score={item.score} />
                  </div>
                </div>

                <GenericEngineeringDiagram type={item.diagramType} />

                <div className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] p-3.5 text-xs text-[#536073] leading-relaxed">
                  <span className="font-semibold text-[#0B1B30]">Evaluator feedback: </span>
                  {item.feedback}
                </div>
              </article>
            ))}
          </div>

          {/* Right Sidebar: Skills, Recruiter Notes, Projects */}
          <div className="lg:col-span-4 space-y-6">
            {/* Recruiter Notes (visible when shortlisted) */}
            {currentlyShortlisted && (
              <section className="rounded-lg border border-[#EAD68A] bg-[#FCF9EC] p-5 space-y-3">
                <h3 className="text-sm font-semibold text-[#5B4506]">Hiring Team Notes</h3>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add interview focus areas or observations..."
                  className="w-full rounded-md border border-[#E2CF88] bg-white px-3 py-2 text-xs text-[#202938] focus:border-[#142B4A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => updateShortlistNote(candidate.id, note)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Note
                </button>
              </section>
            )}

            {/* Verified Skills */}
            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">
                Verified Technical Skills
              </h3>
              <div className="space-y-2.5">
                {candidate.skills.map((skill) => {
                  const required = match.matchedSkills.some((m) => m.name === skill.name);
                  return (
                    <div
                      key={skill.name}
                      className={`flex items-center justify-between gap-2 rounded border px-3 py-2 ${
                        required
                          ? 'border-[#142B4A] bg-[#EFF3F8]'
                          : 'border-[#E2E6EC] bg-[#F7F8FA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#0B1B30] flex items-center gap-1 truncate">
                          {required && <Check className="h-3 w-3 text-[#142B4A] shrink-0" />}
                          {skill.name}
                        </p>
                        <p className="text-[10px] text-[#758195]">{skill.level}</p>
                      </div>
                      <ScorePill score={skill.score} />
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Projects */}
            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3 flex items-center gap-2">
                <FolderOpen className="h-4 w-4 text-[#142B4A]" />
                Academic Projects
              </h3>
              <div className="space-y-3">
                {candidate.projects.map((p) => (
                  <div key={p.title} className="rounded-md border border-[#E2E6EC] p-3">
                    <p className="text-xs font-semibold text-[#0B1B30]">{p.title}</p>
                    <p className="text-[11px] text-[#758195] mt-0.5">{p.context}</p>
                    <p className="text-xs text-[#536073] mt-1.5 leading-relaxed">{p.summary}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
