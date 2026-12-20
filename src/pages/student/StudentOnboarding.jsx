import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';
import BrandMark from '../../components/BrandMark';
import { useApp } from '../../context/AppContext';
import {
  STUDENT_BRANCHES,
  STUDY_YEARS,
  GRADUATION_YEARS,
  DEMO_STUDENT_PROFILE,
} from '../../data/studentSkillsData';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  college: '',
  branch: '',
  year: '',
  graduationYear: '',
  city: '',
  phone: '',
};

export default function StudentOnboarding() {
  const navigate = useNavigate();
  const { studentProfile, completeStudentOnboarding } = useApp();

  const [form, setForm] = useState(() => ({
    ...EMPTY_FORM,
    ...(studentProfile || {}),
  }));
  const [errors, setErrors] = useState({});

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const handlePrefillDemo = () => {
    setForm({ ...DEMO_STUDENT_PROFILE });
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Required';
    if (!form.email.trim()) {
      next.email = 'Required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email';
    }
    if (!form.college.trim()) next.college = 'Required';
    if (!form.branch) next.branch = 'Select a branch';
    if (!form.year) next.year = 'Select current year';
    if (!form.graduationYear) next.graduationYear = 'Select graduation year';
    if (!form.city.trim()) next.city = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    completeStudentOnboarding({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      college: form.college.trim(),
      branch: form.branch,
      year: form.year,
      graduationYear: form.graduationYear,
      city: form.city.trim(),
      phone: form.phone.trim(),
    });
    navigate('/student');
  };

  const inputClass = (key) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1B30] placeholder:text-[#98A2B3] transition-colors focus:outline-none focus:ring-2 ${
      errors[key]
        ? 'border-[#C94A4A] focus:border-[#C94A4A] focus:ring-[#C94A4A]/15'
        : 'border-[#CBD3DF] focus:border-[#142B4A] focus:ring-[#142B4A]/10 hover:border-[#94A6BE]'
    }`;

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      {/* Minimal Header */}
      <header className="bg-white border-b border-[#E2E6EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/">
            <BrandMark showTag />
          </Link>
          <Link
            to="/role-select"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#536073] hover:text-[#0B1B30] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Switch Portal
          </Link>
        </div>
      </header>

      {/* Centered Clean Form */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-10">
        <div className="w-full max-w-2xl animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-block rounded-full border border-[#EAD68A] bg-[#FDF6DC] px-2.5 py-0.5 text-[11px] font-semibold text-[#5B4506]">
                Student Onboarding
              </span>
              <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
                Let&apos;s build your engineering profile.
              </h1>
              <p className="mt-1.5 text-sm text-[#536073]">
                Tell us about your academic background so we can connect you with relevant engineering assessments and opportunities.
              </p>
            </div>
            <button
              type="button"
              onClick={handlePrefillDemo}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4A92A]" />
              Use demo details
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="card-surface p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Full name <span className="text-[#C94A4A]">*</span>
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="e.g. Arjun Nair"
                  className={inputClass('fullName')}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Email address <span className="text-[#C94A4A]">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@college.edu"
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.email}</p>
                )}
              </div>

              {/* College / University */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  College / University <span className="text-[#C94A4A]">*</span>
                </label>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => updateField('college', e.target.value)}
                  placeholder="e.g. RV College of Engineering"
                  className={inputClass('college')}
                />
                {errors.college && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.college}</p>
                )}
              </div>

              {/* Engineering Branch */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Engineering branch <span className="text-[#C94A4A]">*</span>
                </label>
                <select
                  value={form.branch}
                  onChange={(e) => updateField('branch', e.target.value)}
                  className={inputClass('branch')}
                >
                  <option value="">Select branch</option>
                  {STUDENT_BRANCHES.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
                {errors.branch && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.branch}</p>
                )}
              </div>

              {/* Current Year of Study */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Current year of study <span className="text-[#C94A4A]">*</span>
                </label>
                <select
                  value={form.year}
                  onChange={(e) => updateField('year', e.target.value)}
                  className={inputClass('year')}
                >
                  <option value="">Select year</option>
                  {STUDY_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                {errors.year && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.year}</p>
                )}
              </div>

              {/* Expected Graduation Year */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Expected graduation year <span className="text-[#C94A4A]">*</span>
                </label>
                <select
                  value={form.graduationYear}
                  onChange={(e) => updateField('graduationYear', e.target.value)}
                  className={inputClass('graduationYear')}
                >
                  <option value="">Select year</option>
                  {GRADUATION_YEARS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                {errors.graduationYear && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.graduationYear}</p>
                )}
              </div>

              {/* City / Location */}
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  City / Location <span className="text-[#C94A4A]">*</span>
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="e.g. Bengaluru"
                  className={inputClass('city')}
                />
                {errors.city && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.city}</p>
                )}
              </div>

              {/* Phone (Optional) */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#202938] mb-1.5">
                  Phone number <span className="text-[#758195] font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98450 00000"
                  className={inputClass('phone')}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-[11px] text-[#758195]">
                Saved locally for this demo session. Editable anytime in My Profile.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142B4A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer shrink-0"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
