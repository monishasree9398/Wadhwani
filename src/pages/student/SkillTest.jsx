import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  AlertCircle,
  Briefcase,
  Award,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import { GenericEngineeringDiagram } from '../../components/TechnicalDiagrams';
import { DifficultyBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { getSkillById } from '../../data/studentSkillsData';

export default function SkillTest() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const { recordSkillTestResult } = useApp();

  const skill = getSkillById(skillId);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  if (!skill) {
    return (
      <PortalLayout portal="student" title="Assessment Not Found">
        <div className="card-surface p-10 text-center">
          <AlertCircle className="h-8 w-8 text-[#758195] mx-auto" />
          <p className="mt-3 text-sm font-semibold text-[#0B1B30]">Skill assessment not found.</p>
          <Link
            to="/student"
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Explore Skills
          </Link>
        </div>
      </PortalLayout>
    );
  }

  const questions = skill.sampleQuestions;
  const currentQ = questions[step];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = submitted
    ? 100
    : Math.round(((step + 1) / questions.length) * 100);

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmit = () => {
    const correct = questions.reduce(
      (acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc),
      0
    );
    // Keep result clearly illustrative, anchored closely to correctness
    const demoScore =
      answeredCount === 0
        ? skill.sampleScore
        : Math.max(68, Math.min(96, Math.round(66 + (correct / questions.length) * 28)));

    setScore(demoScore);
    setSubmitted(true);
    recordSkillTestResult(skill.id, {
      score: demoScore,
      correctCount: correct,
      totalCount: questions.length,
    });
  };

  return (
    <PortalLayout
      portal="student"
      title={`${skill.name} Assessment`}
      subtitle={`${skill.branch} · Illustrative demo assessment`}
      actions={
        <Link
          to={`/student/explore/${skill.id}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Skill
        </Link>
      }
    >
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        {/* Progress Header */}
        <section className="card-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#FDF6DC] border border-[#EAD68A] px-2 py-0.5 text-[11px] font-semibold text-[#5B4506]">
                Demo Preview
              </span>
              <DifficultyBadge difficulty={skill.difficulty} />
              <span className="inline-flex items-center gap-1 text-xs text-[#536073]">
                <Clock className="h-3.5 w-3.5" />
                {skill.duration}
              </span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#0B1B30] tabular-nums">
              {submitted ? 'Completed' : `Question ${step + 1} of ${questions.length}`}
            </span>
          </div>

          <div className="h-2 w-full rounded-full bg-[#EFF2F6] overflow-hidden">
            <div
              className="h-full bg-[#142B4A] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </section>

        {!submitted ? (
          <>
            {/* Brief Instructions + Static Technical Diagram */}
            <section className="card-surface p-5 sm:p-6 space-y-4">
              <p className="text-xs text-[#536073]">
                Review the static reference diagram and answer the illustrative sample questions below. No real CAD editor or automated grading runs in this prototype.
              </p>
              <GenericEngineeringDiagram type={skill.diagramType} />
            </section>

            {/* Interactive Sample Question */}
            <section className="card-surface p-6 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#758195]">
                  Sample Question {step + 1}
                </p>
                <h2 className="mt-1.5 text-base sm:text-lg font-semibold text-[#0B1B30]">
                  {currentQ.prompt}
                </h2>
              </div>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const selected = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, idx)}
                      className={`w-full text-left rounded-lg border px-4 py-3 text-sm transition-colors flex items-center gap-3 cursor-pointer ${
                        selected
                          ? 'border-[#142B4A] bg-[#F0F4F8] text-[#0B1B30] font-semibold'
                          : 'border-[#E2E6EC] bg-white text-[#202938] hover:border-[#94A6BE]'
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full border flex items-center justify-center text-[11px] font-mono shrink-0 ${
                          selected
                            ? 'border-[#142B4A] bg-[#142B4A] text-[#F2C94C]'
                            : 'border-[#CBD3DF] text-[#758195]'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#EFF2F6] flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>

                {step < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#F2C94C]" />
                    Submit Assessment
                  </button>
                )}
              </div>
            </section>
          </>
        ) : (
          /* Simulated Result State */
          <section className="space-y-6 animate-fade-in">
            <div className="rounded-xl bg-[#0B1B30] text-white border border-[#142B4A] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded border border-[#2C6B4B] bg-[#133A29] px-2.5 py-0.5 text-[11px] font-semibold text-[#9EE2BD]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified (Demo)
                  </span>
                  <span className="text-[11px] text-[#F2C94C] font-medium">
                    Illustrative Demo Result
                  </span>
                </div>
                <h2 className="mt-3 text-2xl font-bold">{skill.name}</h2>
                <p className="mt-1 text-xs text-[#B5C3D6]">
                  All scores and verification badges are simulated sample data.
                </p>
              </div>

              <div className="rounded-lg border border-[#2B4B75] bg-[#142B4A] px-7 py-4 text-center shrink-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F2C94C]">
                  Technical Correctness
                </p>
                <p className="mt-1 font-mono text-4xl font-bold tabular-nums">
                  {score}
                  <span className="text-lg text-[#9FB0C7]">%</span>
                </p>
              </div>
            </div>

            <div className="card-surface p-6 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1B30]">Sample Review Summary</h3>
              <div className="space-y-2">
                {questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.answerIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-lg border px-4 py-3 flex items-start justify-between gap-3 ${
                        isCorrect
                          ? 'border-[#C6DFD2] bg-[#EFF8F3]'
                          : 'border-[#E2E6EC] bg-[#F7F8FA]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#0B1B30]">
                          Q{idx + 1}. {q.prompt}
                        </p>
                        <p className="mt-1 text-[11px] text-[#536073]">
                          Expected: <span className="font-medium text-[#0B1B30]">{q.options[q.answerIndex]}</span>
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-semibold shrink-0 ${
                          isCorrect ? 'text-[#1A5A3A]' : 'text-[#758195]'
                        }`}
                      >
                        {isCorrect ? 'Correct' : 'Reviewed'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/student/skills')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD3DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-[#F7F8FA] cursor-pointer"
              >
                <Award className="h-4 w-4" />
                Go to My Skills
              </button>
              <button
                type="button"
                onClick={() => navigate(`/student/explore/${skill.id}#opportunities`)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#142B4A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
              >
                <Briefcase className="h-4 w-4 text-[#F2C94C]" />
                View Matching Jobs
              </button>
            </div>
          </section>
        )}
      </div>
    </PortalLayout>
  );
}
