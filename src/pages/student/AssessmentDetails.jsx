import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Cpu,
  UserCheck,
  FileText,
  AlertCircle,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, DifficultyBadge } from '../../components/StatusBadge';
import { GenericEngineeringDiagram } from '../../components/TechnicalDiagrams';
import { useApp } from '../../context/AppContext';

export default function AssessmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assessments, showToast } = useApp();

  const assessment = assessments.find((a) => a.id === id);

  if (!assessment) {
    return (
      <PortalLayout portal="student" title="Assessment Not Found">
        <div className="card-surface p-10 text-center">
          <AlertCircle className="h-8 w-8 text-[#758195] mx-auto" />
          <p className="mt-3 text-sm font-semibold text-[#0B1B30]">
            The requested assessment could not be found.
          </p>
          <Link
            to="/student/assessments"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Assessments
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const handleSimulatedStart = () => {
    showToast('Opened static sample submission & technical correctness evaluation.');
    navigate(`/student/assessments/${assessment.id}/result`);
  };

  return (
    <PortalLayout
      portal="student"
      title={`${assessment.code} · ${assessment.title}`}
      subtitle={`${assessment.branch} · ${assessment.type}`}
      actions={
        <Link
          to="/student/assessments"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Catalogue
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {/* Header Banner */}
        <section className="card-surface p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold bg-[#F7F8FA] border border-[#E2E6EC] rounded px-2 py-0.5 text-[#142B4A]">
                  {assessment.code}
                </span>
                <BranchBadge branch={assessment.branch} />
                <DifficultyBadge difficulty={assessment.difficulty} />
                <span className="inline-flex items-center gap-1 text-xs text-[#536073]">
                  <Clock className="h-3.5 w-3.5" />
                  {assessment.duration}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-[#0B1B30]">{assessment.title}</h2>
              <p className="mt-2 text-sm text-[#536073] leading-relaxed">{assessment.brief}</p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSimulatedStart}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#142B4A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
              >
                {assessment.sampleSubmission ? 'View Sample Submission & Result' : 'Start Assessment (Preview Result)'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <span className="text-[11px] text-[#758195] text-center">
                Static preview · No CAD simulator
              </span>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Technical Drawing Preview */}
          <div className="lg:col-span-8 space-y-6">
            <section className="card-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#0B1B30]">
                    Static Technical Drawing &amp; Reference Diagram
                  </h3>
                  <p className="text-xs text-[#758195]">
                    Illustrative engineering sheet provided as the task reference (read-only prototype preview)
                  </p>
                </div>
                <span className="font-mono text-[10px] font-semibold border border-[#CBD3DF] bg-[#F7F8FA] rounded px-2 py-0.5 text-[#142B4A]">
                  READ-ONLY
                </span>
              </div>
              <GenericEngineeringDiagram type={assessment.diagramType} />
            </section>

            {/* Evaluation Criteria */}
            <section className="card-surface p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-1">
                Evaluation Model &amp; Criteria
              </h3>
              <p className="text-xs text-[#758195] mb-4">
                Technical correctness is the sole scoring dimension. Submissions pass through two illustrative review stages.
              </p>

              <div className="space-y-3">
                {assessment.evaluationCriteria.map((c, idx) => {
                  const isAuto = c.stage === 'Automated Checks';
                  return (
                    <div
                      key={idx}
                      className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] p-4 flex items-start gap-3"
                    >
                      <div
                        className={`h-8 w-8 rounded-md flex items-center justify-center shrink-0 ${
                          isAuto
                            ? 'bg-[#142B4A] text-[#F2C94C]'
                            : 'bg-[#FDF6DC] border border-[#EAD68A] text-[#5B4506]'
                        }`}
                      >
                        {isAuto ? <Cpu className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#536073]">
                          {c.stage}
                        </p>
                        <p className="text-sm font-semibold text-[#0B1B30] mt-0.5">{c.item}</p>
                        <p className="text-xs text-[#536073] mt-1 leading-relaxed">{c.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Constraints, Format, Skills */}
          <div className="lg:col-span-4 space-y-6">
            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">
                Engineering Requirements &amp; Constraints
              </h3>
              <ul className="space-y-2.5 text-xs text-[#536073]">
                {assessment.constraints.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#142B4A] mt-0.5 shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#142B4A]" />
                Expected Submission Format
              </h3>
              <ul className="space-y-2 text-xs text-[#536073]">
                {assessment.submissionFormat.map((fmt, idx) => (
                  <li key={idx} className="rounded border border-[#E2E6EC] bg-[#F7F8FA] px-3 py-2">
                    {fmt}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">Skills Evaluated</h3>
              <div className="flex flex-wrap gap-1.5">
                {assessment.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-[#CBD3DF] bg-[#F0F4F8] px-2.5 py-1 text-xs font-medium text-[#142B4A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
