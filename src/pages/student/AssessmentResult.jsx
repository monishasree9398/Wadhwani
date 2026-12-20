import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  UserCheck,
  FileText,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, VerifiedBadge } from '../../components/StatusBadge';
import { GenericEngineeringDiagram } from '../../components/TechnicalDiagrams';
import { useApp } from '../../context/AppContext';
import { APP_CONFIG } from '../../config/appConfig';

export default function AssessmentResult() {
  const { id } = useParams();
  const { assessments } = useApp();

  const assessment = assessments.find((a) => a.id === id);

  if (!assessment) {
    return (
      <PortalLayout portal="student" title="Result Not Found">
        <div className="card-surface p-10 text-center">
          <p className="text-sm font-semibold text-[#0B1B30]">Assessment result not found.</p>
          <Link
            to="/student/assessments"
            className="mt-4 inline-flex items-center rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Assessments
          </Link>
        </div>
      </PortalLayout>
    );
  }

  // Fallback illustrative sample submission if a user previews an uncompleted assessment
  const result = assessment.sampleSubmission || {
    submittedDate: '18 Dec 2026 (Sample Preview)',
    fileName: `${assessment.code}_Illustrative_Submission.pdf`,
    drawingFile: `${assessment.code}-Sheet1.pdf (static preview)`,
    technicalCorrectnessScore: 86,
    evaluationStatus: 'Evaluated (Sample)',
    verificationStatus: 'Verified (Demo)',
    automatedCheckSummary: '8 / 9 constraint checks passed',
    expertReviewerNote:
      'Illustrative feedback preview: Primary calculations satisfy specified design loads and Indian Standard references. One minor tolerance/annotation clarification flagged for review.',
    keyOutputs: [
      { label: 'Primary Governing Check', value: 'Within permissible limit', status: 'pass' },
      { label: 'Standard Code Compliance', value: 'IS / ISO reference matched', status: 'pass' },
      { label: 'Drawing Annotation Completeness', value: 'Minor callout omitted', status: 'flag' },
    ],
  };

  return (
    <PortalLayout
      portal="student"
      title={`Assessment Result · ${assessment.code}`}
      subtitle={`${assessment.title} — Sample evaluation preview`}
      actions={
        <Link
          to={`/student/assessments/${assessment.id}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#142B4A] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Brief
        </Link>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner />

        {/* Score Header — ONLY Technical Correctness */}
        <section className="card-surface p-6 bg-[#0B1B30] text-white border-[#142B4A]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#1E3A5F] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#F2C94C]">
                  {assessment.code}
                </span>
                <BranchBadge branch={assessment.branch} />
                <span className="inline-flex items-center gap-1 rounded border border-[#2C6B4B] bg-[#133A29] px-2 py-0.5 text-[11px] font-medium text-[#9EE2BD]">
                  <ShieldCheck className="h-3 w-3" />
                  {result.verificationStatus}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold">{assessment.title}</h2>
              <p className="mt-1 text-xs text-[#B5C3D6]">
                Submitted: {result.submittedDate} · Status: {result.evaluationStatus}
              </p>
              <p className="mt-3 text-xs text-[#9FB0C7] max-w-xl leading-relaxed">
                {APP_CONFIG.scoringPolicy.note}
              </p>
            </div>

            <div className="shrink-0 rounded-lg border border-[#2B4B75] bg-[#142B4A] px-6 py-4 text-center min-w-[200px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F2C94C]">
                Technical Correctness
              </p>
              <p className="mt-1 font-mono text-4xl font-bold tabular-nums">
                {result.technicalCorrectnessScore}
                <span className="text-lg text-[#9FB0C7]">/100</span>
              </p>
              <p className="mt-1 text-[10px] text-[#B5C3D6]">Sole scoring dimension (demo)</p>
            </div>
          </div>
        </section>

        {/* Evaluation Workflow Visual */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card-surface p-4 flex items-start gap-3">
            <div className="h-9 w-9 rounded-md bg-[#F0F4F8] text-[#142B4A] flex items-center justify-center shrink-0">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1B30]">Stage 1 · Automated Checks</p>
              <p className="text-xs text-[#1A5A3A] font-medium mt-0.5">{result.automatedCheckSummary}</p>
              <p className="text-[11px] text-[#758195] mt-1">Constraint &amp; formula envelope check</p>
            </div>
          </div>
          <div className="card-surface p-4 flex items-start gap-3">
            <div className="h-9 w-9 rounded-md bg-[#FDF6DC] border border-[#EAD68A] text-[#5B4506] flex items-center justify-center shrink-0">
              <UserCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1B30]">Stage 2 · Expert Review</p>
              <p className="text-xs text-[#1A5A3A] font-medium mt-0.5">Completed (Illustrative)</p>
              <p className="text-[11px] text-[#758195] mt-1">Practising engineer drawing audit</p>
            </div>
          </div>
          <div className="card-surface p-4 flex items-start gap-3">
            <div className="h-9 w-9 rounded-md bg-[#142B4A] text-[#F2C94C] flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#0B1B30]">Stage 3 · Recorded Score</p>
              <p className="text-xs font-mono font-semibold text-[#0B1B30] mt-0.5">
                {result.technicalCorrectnessScore}% Technical Correctness
              </p>
              <p className="text-[11px] text-[#758195] mt-1">Linked to student skill profile</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Submitted Work Preview */}
          <div className="lg:col-span-7 card-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1B30] flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#142B4A]" />
                  Submitted Work Sample Preview
                </h3>
                <p className="font-mono text-[11px] text-[#758195] mt-0.5">
                  {result.fileName} · {result.drawingFile}
                </p>
              </div>
              <VerifiedBadge label="Sample Submission" />
            </div>
            <GenericEngineeringDiagram type={assessment.diagramType} />
          </div>

          {/* Checks & Evaluator Feedback */}
          <div className="lg:col-span-5 space-y-6">
            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">
                Automated Verification Checks
              </h3>
              <div className="space-y-2.5">
                {result.keyOutputs.map((out) => (
                  <div
                    key={out.label}
                    className={`rounded-md border px-3 py-2.5 flex items-start justify-between gap-3 ${
                      out.status === 'pass'
                        ? 'border-[#E2E6EC] bg-[#F7F8FA]'
                        : 'border-[#EAD68A] bg-[#FCF9EC]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {out.status === 'pass' ? (
                        <CheckCircle2 className="h-4 w-4 text-[#1A5A3A] mt-0.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-[#9B7A0B] mt-0.5 shrink-0" />
                      )}
                      <div>
                        <p className="text-xs font-medium text-[#202938]">{out.label}</p>
                        <p className="font-mono text-[11px] text-[#536073] mt-0.5">{out.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card-surface p-5">
              <h3 className="text-sm font-semibold text-[#0B1B30] mb-2">
                Evaluator Feedback (Illustrative)
              </h3>
              <p className="text-xs text-[#536073] leading-relaxed">{result.expertReviewerNote}</p>
              <div className="mt-4 pt-3 border-t border-[#EFF2F6] flex flex-wrap gap-2">
                <Link
                  to="/student/skills"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30]"
                >
                  Open My Skills Profile
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
