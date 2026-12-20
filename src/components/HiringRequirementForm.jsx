import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { SKILL_CATALOG } from '../data/mockData';

export default function HiringRequirementForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    branch: 'Mechanical Engineering',
    requiredSkills: ['Shaft & Coupling Design', 'CAD & Component Design'],
    proficiencyLevel: 'Intermediate',
    openings: 2,
    location: APP_CONFIG.bengaluruLocations[1],
    employmentType: 'Internship',
    duration: '6 months',
    minScore: 80,
  });

  const [errors, setErrors] = useState({});

  const availableSkills = SKILL_CATALOG[form.branch] || [];

  const handleBranchChange = (branch) => {
    const defaults = SKILL_CATALOG[branch].slice(0, 2);
    setForm((prev) => ({
      ...prev,
      branch,
      requiredSkills: defaults,
    }));
    setErrors((prev) => ({ ...prev, requiredSkills: null }));
  };

  const toggleSkill = (skill) => {
    setForm((prev) => {
      const exists = prev.requiredSkills.includes(skill);
      const next = exists
        ? prev.requiredSkills.filter((s) => s !== skill)
        : [...prev.requiredSkills, skill];
      return { ...prev, requiredSkills: next };
    });
    setErrors((prev) => ({ ...prev, requiredSkills: null }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Please enter a job or internship title.';
    if (!form.description.trim() || form.description.trim().length < 20) {
      nextErrors.description = 'Provide a brief role description (at least 20 characters).';
    }
    if (form.requiredSkills.length === 0) {
      nextErrors.requiredSkills = 'Select at least one required technical skill.';
    }
    if (Number(form.openings) < 1) {
      nextErrors.openings = 'Openings must be at least 1.';
    }
    if (form.minScore !== '' && (Number(form.minScore) < 0 || Number(form.minScore) > 100)) {
      nextErrors.minScore = 'Enter a score between 0 and 100.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      openings: Number(form.openings),
      minScore: form.minScore === '' ? 0 : Number(form.minScore),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-title">
            Job or Internship Title *
          </label>
          <input
            id="req-title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Mechanical Design Intern — Pump Systems"
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-sm text-[#202938] placeholder:text-[#98A2B3] focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-[#B42318] inline-flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.title}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-desc">
            Role Description *
          </label>
          <textarea
            id="req-desc"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the practical engineering tasks the intern or graduate will work on..."
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-sm text-[#202938] placeholder:text-[#98A2B3] focus:border-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#142B4A]/10"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-[#B42318] inline-flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.description}
            </p>
          )}
        </div>

        {/* Branch selector */}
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
                  className={`rounded-md border px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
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

        {/* Required skills multi-select */}
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#202938]">
              Required Technical Skills * ({form.requiredSkills.length} selected)
            </span>
            <span className="text-[11px] text-[#758195]">Click to toggle</span>
          </div>
          <div className="flex flex-wrap gap-2 p-3 rounded-md border border-[#E2E6EC] bg-[#F7F8FA]">
            {availableSkills.map((skill) => {
              const selected = form.requiredSkills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#142B4A] bg-[#142B4A] text-white'
                      : 'border-[#CBD3DF] bg-white text-[#202938] hover:border-[#142B4A]'
                  }`}
                >
                  {selected && <Check className="h-3 w-3 text-[#F2C94C]" />}
                  {skill}
                </button>
              );
            })}
          </div>
          {errors.requiredSkills && (
            <p className="mt-1 text-xs text-[#B42318] inline-flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.requiredSkills}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-level">
            Desired Proficiency Level
          </label>
          <select
            id="req-level"
            value={form.proficiencyLevel}
            onChange={(e) => setForm({ ...form, proficiencyLevel: e.target.value })}
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
          >
            {APP_CONFIG.proficiencyLevels.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-score">
            Minimum Technical Correctness Score (%)
          </label>
          <input
            id="req-score"
            type="number"
            min="0"
            max="100"
            value={form.minScore}
            onChange={(e) => setForm({ ...form, minScore: e.target.value })}
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm font-mono text-[#202938] focus:border-[#142B4A] focus:outline-none"
          />
          {errors.minScore && (
            <p className="mt-1 text-xs text-[#B42318]">{errors.minScore}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-type">
            Employment Type
          </label>
          <select
            id="req-type"
            value={form.employmentType}
            onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
          >
            <option value="Internship">Internship</option>
            <option value="Graduate Engineer Trainee">Graduate Engineer Trainee</option>
            <option value="Full-time Entry Level">Full-time Entry Level</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-duration">
            Duration
          </label>
          <input
            id="req-duration"
            type="text"
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="e.g., 6 months or Full-time"
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-location">
            Location
          </label>
          <select
            id="req-location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm text-[#202938] focus:border-[#142B4A] focus:outline-none"
          >
            {APP_CONFIG.bengaluruLocations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#202938] mb-1.5" htmlFor="req-openings">
            Number of Openings *
          </label>
          <input
            id="req-openings"
            type="number"
            min="1"
            max="50"
            value={form.openings}
            onChange={(e) => setForm({ ...form, openings: e.target.value })}
            className="w-full rounded-md border border-[#CBD3DF] bg-white px-3 py-2 text-sm font-mono text-[#202938] focus:border-[#142B4A] focus:outline-none"
          />
          {errors.openings && (
            <p className="mt-1 text-xs text-[#B42318]">{errors.openings}</p>
          )}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E2E6EC] flex flex-wrap items-center justify-end gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-semibold text-[#202938] hover:bg-[#F7F8FA] cursor-pointer"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="rounded-md bg-[#142B4A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
        >
          Save Hiring Requirement
        </button>
      </div>
    </form>
  );
}
