import React, { useState } from 'react';
import { Plus, X, Clock, CheckCircle2, ClipboardPlus } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { BranchBadge, DifficultyBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { APP_CONFIG } from '../../config/appConfig';
import { SKILL_CATALOG } from '../../data/mockData';

export default function CompanyAssessments() {
  const { companyAssessments = [], addCompanyAssessment } = useApp();

  const [showForm, setShowForm] = useState(true);
  const [createdItem, setCreatedItem] = useState(null);
  const [topicInput, setTopicInput] = useState('');
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    title: '',
    branch: 'Mechanical Engineering',
    skills: ['CAD & Component Design'],
    difficulty: 'Intermediate',
    duration: '45 min',
    minScore: 80,
    topics: ['2D drafting.', 'Dimensions and tolerances.'],
    instructions: '',
  });

  const availableSkills = SKILL_CATALOG[form.branch] || [];

  const handleBranchChange = (branch) => {
    setForm((prev) => ({
      ...prev,
      branch,
      skills: [SKILL_CATALOG[branch][0]],
    }));
    setErrors((prev) => ({ ...prev, skills: '' }));
  };

  const toggleSkill = (skill) => {
    setForm((prev) => {
      const exists = prev.skills.includes(skill);
      const next = exists
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill];
      return { ...prev, skills: next };
    });
    setErrors((prev) => ({ ...prev, skills: '' }));
  };

  const handleAddTopic = () => {
    const trimmed = topicInput.trim();
    if (!trimmed) return;
    if (form.topics.includes(trimmed)) {
      setTopicInput('');
      return;
    }
    setForm((prev) => ({ ...prev, topics: [...prev.topics, trimmed] }));
    setTopicInput('');
    setErrors((prev) => ({ ...prev, topics: '' }));
  };

  const handleRemoveTopic = (topic) => {
    setForm((prev) => ({
      ...prev,
      topics: prev.topics.filter((t) => t !== topic),
    }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Enter an assessment title.';
    if (form.skills.length === 0) next.skills = 'Select at least one skill.';
    if (form.topics.length === 0) next.topics = 'Add at least one test topic.';
    if (form.minScore === '' || Number(form.minScore) < 0 || Number(form.minScore) > 100) {
      next.minScore = 'Enter a score between 0 and 100.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const created = addCompanyAssessment({
      title: form.title.trim(),
      branch: form.branch,
      skills: form.skills,
      difficulty: form.difficulty,
      duration: form.duration.trim() || '45 min',
      minScore: Number(form.minScore),
      topics: form.topics,
      instructions: form.instructions.trim(),
    });
    setCreatedItem(created);
    setShowForm(false);
    setForm({
      title: '',
      branch: form.branch,
      skills: [SKILL_CATALOG[form.branch][0]],
      difficulty: 'Intermediate',
      duration: '45 min',
      minScore: 80,
      topics: [],
      instructions: '',
    });
    setTopicInput('');
  };

  return (
    <PortalLayout
      portal="company"
      title="Create Assessment"
      subtitle="Define practical skills, topics, and passing score"
      actions={
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setCreatedItem(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
        >
          {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {showForm ? 'Close Form' : 'New Assessment'}
        </button>
      }
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        {createdItem && (
          <div className="rounded-lg border border-[#B7DBC8] bg-[#EFF8F3] p-4 flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#1A5A3A] shrink-0" />
            <div className="text-xs">
              <p className="font-semibold text-[#0B1B30]">
                Assessment published: {createdItem.title}
              </p>
              <p className="text-[#1A5A3A] mt-0.5">
                {createdItem.branch} · {createdItem.duration} · Min {createdItem.minScore}%
              </p>
            </div>
          </div>
        )}

        {/* Create Assessment Form */}
        {showForm && (
          <section className="card-surface p-5 sm:p-6">
            <div className="mb-5 pb-4 border-b border-[#EFF2F6]">
              <h2 className="text-base font-semibold text-[#0B1B30]">
                New Skill Assessment
              </h2>
              <p className="text-xs text-[#758195] mt-0.5">
                Saved locally as a visual demo assessment.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-title">
                    Assessment Title *
                  </label>
                  <input
                    id="asm-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      setForm({ ...form, title: e.target.value });
                      if (errors.title) setErrors({ ...errors, title: '' });
                    }}
                    placeholder="e.g., CAD Assembly & GD&T Check"
                    className="w-full rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-sm text-[#202938] placeholder:text-[#98A2B3] focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10"
                  />
                  {errors.title && <p className="mt-1 text-xs text-[#B42318]">{errors.title}</p>}
                </div>

                {/* Branch */}
                <div className="md:col-span-2">
                  <span className="block text-xs font-semibold text-[#202938] mb-1.5">
                    Engineering Branch *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {APP_CONFIG.disciplines.map((branch) => {
                      const selected = form.branch === branch;
                      return (
                        <button
                          key={branch}
                          type="button"
                          onClick={() => handleBranchChange(branch)}
                          className={`rounded-md border px-4 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#142B4A] bg-[#142B4A] text-white'
                              : 'border-[#CBD3DF] bg-white text-[#202938] hover:bg-[#F7F8FA]'
                          }`}
                        >
                          {branch}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Skills */}
                <div className="md:col-span-2">
                  <span className="block text-xs font-semibold text-[#202938] mb-1.5">
                    Skills Evaluated * ({form.skills.length} selected)
                  </span>
                  <div className="flex flex-wrap gap-2 p-3 rounded-md border border-[#E2E6EC] bg-[#F7F8FA]">
                    {availableSkills.map((skill) => {
                      const selected = form.skills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`rounded border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                            selected
                              ? 'border-[#142B4A] bg-[#142B4A] text-white'
                              : 'border-[#CBD3DF] bg-white text-[#202938] hover:border-[#142B4A]'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                  {errors.skills && <p className="mt-1 text-xs text-[#B42318]">{errors.skills}</p>}
                </div>

                {/* Difficulty */}
                <div>
                  <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-diff">
                    Difficulty
                  </label>
                  <select
                    id="asm-diff"
                    value={form.difficulty}
                    onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                    className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
                  >
                    <option value="Foundational">Foundational</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Applied">Applied</option>
                  </select>
                </div>

                {/* Duration & Min Score */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-dur">
                      Duration
                    </label>
                    <input
                      id="asm-dur"
                      type="text"
                      value={form.duration}
                      onChange={(e) => setForm({ ...form, duration: e.target.value })}
                      placeholder="45 min"
                      className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-min">
                      Min Score (%)
                    </label>
                    <input
                      id="asm-min"
                      type="number"
                      min="0"
                      max="100"
                      value={form.minScore}
                      onChange={(e) => setForm({ ...form, minScore: e.target.value })}
                      className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm font-mono text-[#202938] focus:border-[#142B4A] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Test Topics */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-topic">
                    Test Topics *
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="asm-topic"
                      type="text"
                      value={topicInput}
                      onChange={(e) => setTopicInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddTopic();
                        }
                      }}
                      placeholder="e.g., Assembly design"
                      className="flex-1 rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] placeholder:text-[#98A2B3] focus:border-[#142B4A] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTopic}
                      className="rounded-md border border-[#CBD3DF] bg-[#F7F8FA] px-4 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#EFF2F6] cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                  {form.topics.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {form.topics.map((topic) => (
                        <span
                          key={topic}
                          className="inline-flex items-center gap-1.5 rounded border border-[#CBD3DF] bg-[#F0F4F8] px-2.5 py-1 text-xs text-[#142B4A]"
                        >
                          {topic}
                          <button
                            type="button"
                            onClick={() => handleRemoveTopic(topic)}
                            className="text-[#536073] hover:text-[#0B1B30] cursor-pointer"
                            aria-label={`Remove ${topic}`}
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  {errors.topics && <p className="mt-1 text-xs text-[#B42318]">{errors.topics}</p>}
                </div>

                {/* Instructions */}
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="asm-inst">
                    Instructions <span className="text-[#758195] font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="asm-inst"
                    rows={2}
                    value={form.instructions}
                    onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                    placeholder="Brief task instructions for candidates..."
                    className="w-full rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-sm text-[#202938] placeholder:text-[#98A2B3] focus:border-[#142B4A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E6EC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-semibold text-[#202938] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
                >
                  <ClipboardPlus className="h-3.5 w-3.5 text-[#F2C94C]" />
                  Publish Assessment
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Created Assessments List */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-[#0B1B30]">
            Your Assessments ({companyAssessments.length})
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {companyAssessments.map((item) => (
              <article key={item.id} className="card-surface p-5 flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <BranchBadge branch={item.branch} />
                    <DifficultyBadge difficulty={item.difficulty} />
                    <span className="rounded border border-[#C6DFD2] bg-[#EFF8F3] px-2 py-0.5 text-[10px] font-semibold text-[#1A5A3A]">
                      {item.status} (Demo)
                    </span>
                  </div>
                  <span className="text-[11px] text-[#758195]">{item.createdDate}</span>
                </div>

                <div>
                  <h4 className="text-base font-semibold text-[#0B1B30]">{item.title}</h4>
                  {item.instructions && (
                    <p className="mt-1 text-xs text-[#536073]">{item.instructions}</p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-[#E2E6EC] bg-[#F7F8FA] px-2 py-0.5 text-[11px] text-[#202938]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#EFF2F6] flex items-center justify-between text-xs text-[#536073]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#758195]" />
                    {item.duration}
                  </span>
                  <span className="font-mono font-semibold text-[#0B1B30]">
                    Min {item.minScore}%
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PortalLayout>
  );
}
