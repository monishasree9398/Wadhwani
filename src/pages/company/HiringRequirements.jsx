import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, MapPin, Users, ArrowRight, CheckCircle2, X } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import HiringRequirementForm from '../../components/HiringRequirementForm';
import { BranchBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { evaluateCandidateMatch } from '../../data/mockData';

export default function HiringRequirements() {
  const navigate = useNavigate();
  const {
    hiringRequirements,
    activeRequirementId,
    setActiveRequirementId,
    addHiringRequirement,
    candidates,
  } = useApp();

  const [showForm, setShowForm] = useState(true);
  const [createdBanner, setCreatedBanner] = useState(null);

  const handleCreate = (reqData) => {
    const created = addHiringRequirement(reqData);
    setCreatedBanner(created);
    setShowForm(false);
  };

  const handleDiscoverForReq = (reqId) => {
    setActiveRequirementId(reqId);
    navigate('/company/candidates');
  };

  return (
    <PortalLayout
      portal="company"
      title="Hiring Requirements"
      subtitle="Define branch, required skills, and minimum score"
      actions={
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setCreatedBanner(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
        >
          {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {showForm ? 'Close Form' : 'Create Requirement'}
        </button>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* Success banner after creating requirement */}
        {createdBanner && (
          <div className="rounded-lg border border-[#B7DBC8] bg-[#EFF8F3] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#1A5A3A] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#0B1B30]">
                  Hiring requirement created: {createdBanner.title}
                </p>
                <p className="text-xs text-[#1A5A3A] mt-0.5">
                  Set as your active role for candidate matching ({createdBanner.branch} · {createdBanner.requiredSkills.length} required skills · min {createdBanner.minScore}%).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleDiscoverForReq(createdBanner.id)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] shrink-0 cursor-pointer"
            >
              Find Matching Candidates
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Create Hiring Requirement Form */}
        {showForm && (
          <section className="card-surface p-5 sm:p-6">
            <div className="mb-5 pb-4 border-b border-[#EFF2F6]">
              <h2 className="text-base font-semibold text-[#0B1B30]">
                Create Hiring Requirement &amp; Define Skills
              </h2>
              <p className="text-xs text-[#758195] mt-1">
                Candidate matching explanations on the Find Candidates page update directly from these selected requirements.
              </p>
            </div>
            <HiringRequirementForm
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </section>
        )}

        {/* Existing Requirements List */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-[#0B1B30]">
            Active Hiring Requirements ({hiringRequirements.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {hiringRequirements.map((req) => {
              const isActive = req.id === activeRequirementId;
              const matchCount = candidates.filter((c) => {
                const m = evaluateCandidateMatch(c, req);
                return m.meetsBranch && (m.tier === 'Strong Match' || m.tier === 'Good Match');
              }).length;

              return (
                <article
                  key={req.id}
                  className={`card-surface p-5 flex flex-col gap-3.5 ${
                    isActive ? 'border-[#142B4A] ring-1 ring-[#142B4A]/10' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <BranchBadge branch={req.branch} />
                      <span className="text-[11px] font-medium text-[#536073] border border-[#E2E6EC] rounded px-2 py-0.5 bg-[#F7F8FA]">
                        {req.employmentType} · {req.duration}
                      </span>
                      {isActive && (
                        <span className="rounded bg-[#142B4A] px-2 py-0.5 text-[10px] font-semibold text-[#F2C94C]">
                          ACTIVE FOR MATCHING
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#758195]">{req.createdDate}</span>
                  </div>

                  <div>
                    <h4 className="text-base font-semibold text-[#0B1B30]">{req.title}</h4>
                    <p className="mt-1 text-xs text-[#536073] leading-relaxed">{req.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {req.requiredSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[#CBD3DF] bg-[#F0F4F8] px-2 py-0.5 text-[11px] font-medium text-[#142B4A]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-3 border-t border-[#EFF2F6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#536073]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#758195]" />
                        {req.location}
                      </span>
                      <span className="font-mono text-[#0B1B30]">
                        Min {req.minScore}% · {req.proficiencyLevel}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#142B4A]">
                      <Users className="h-3.5 w-3.5" />
                      {matchCount} matching
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] text-[#758195]">
                      {req.openings} opening{req.openings === 1 ? '' : 's'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDiscoverForReq(req.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
                    >
                      Discover Candidates
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
