import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Mail,
  MapPin,
  Calendar,
  Phone,
  Pencil,
  Save,
  X,
} from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import { BranchBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import {
  STUDENT_BRANCHES,
  STUDY_YEARS,
  GRADUATION_YEARS,
  DEMO_STUDENT_PROFILE,
  getInitials,
} from '../../data/studentSkillsData';

export default function StudentProfile() {
  const { studentProfile, updateStudentProfile, completedSkillTests } = useApp();
  const profile = studentProfile || DEMO_STUDENT_PROFILE;

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(studentProfile || DEMO_STUDENT_PROFILE);
  }, [studentProfile]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName?.trim()) next.fullName = 'Required';
    if (!form.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email';
    }
    if (!form.college?.trim()) next.college = 'Required';
    if (!form.branch) next.branch = 'Required';
    if (!form.year) next.year = 'Required';
    if (!form.graduationYear) next.graduationYear = 'Required';
    if (!form.city?.trim()) next.city = 'Required';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    updateStudentProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      college: form.college.trim(),
      branch: form.branch,
      year: form.year,
      graduationYear: form.graduationYear,
      city: form.city.trim(),
      phone: (form.phone || '').trim(),
    });
    setEditing(false);
  };

  const handleCancel = () => {
    setForm(profile);
    setErrors({});
    setEditing(false);
  };

  const inputClass = (key) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0B1B30] focus:outline-none focus:ring-2 ${
      errors[key]
        ? 'border-[#C94A4A] focus:ring-[#C94A4A]/15'
        : 'border-[#CBD3DF] focus:border-[#142B4A] focus:ring-[#142B4A]/10'
    }`;

  const completedCount = Object.keys(completedSkillTests).length;

  return (
    <PortalLayout
      portal="student"
      title="My Profile"
      subtitle={`${profile.fullName} · ${profile.college} · ${profile.branch}`}
      actions={
        !editing ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Profile
          </button>
        ) : null
      }
    >
      <div className="max-w-3xl space-y-6 animate-fade-in">
        {/* Identity Header */}
        <section className="card-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-lg bg-[#142B4A] text-[#F2C94C] text-lg font-bold flex items-center justify-center shrink-0">
              {getInitials(profile.fullName)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-[#0B1B30]">{profile.fullName}</h2>
                <BranchBadge branch={profile.branch} />
              </div>
              <p className="mt-0.5 text-sm text-[#536073]">{profile.college}</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#E2E6EC] bg-[#F7F8FA] px-4 py-2.5 text-center shrink-0">
            <p className="text-[11px] text-[#758195]">Verified Skills</p>
            <p className="font-mono text-xl font-bold text-[#0B1B30] tabular-nums">
              {completedCount}
            </p>
          </div>
        </section>

        {/* View or Edit Academic Details */}
        {!editing ? (
          <section className="card-surface p-6">
            <h3 className="text-sm font-bold text-[#0B1B30] mb-4">Academic Information</h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-lg border border-[#EFF2F6] bg-[#F7F8FA] p-3.5">
                <dt className="text-[11px] text-[#758195] flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" /> Email
                </dt>
                <dd className="mt-1 font-medium text-[#0B1B30] break-all">{profile.email}</dd>
              </div>

              <div className="rounded-lg border border-[#EFF2F6] bg-[#F7F8FA] p-3.5">
                <dt className="text-[11px] text-[#758195] flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5" /> Branch
                </dt>
                <dd className="mt-1 font-medium text-[#0B1B30]">{profile.branch}</dd>
              </div>

              <div className="rounded-lg border border-[#EFF2F6] bg-[#F7F8FA] p-3.5">
                <dt className="text-[11px] text-[#758195] flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> Study Year &amp; Graduation
                </dt>
                <dd className="mt-1 font-medium text-[#0B1B30]">
                  {profile.year} · Class of {profile.graduationYear}
                </dd>
              </div>

              <div className="rounded-lg border border-[#EFF2F6] bg-[#F7F8FA] p-3.5">
                <dt className="text-[11px] text-[#758195] flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> City / Location
                </dt>
                <dd className="mt-1 font-medium text-[#0B1B30]">{profile.city}</dd>
              </div>

              <div className="rounded-lg border border-[#EFF2F6] bg-[#F7F8FA] p-3.5 sm:col-span-2">
                <dt className="text-[11px] text-[#758195] flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" /> Phone
                </dt>
                <dd className="mt-1 font-medium text-[#0B1B30]">
                  {profile.phone || 'Not provided'}
                </dd>
              </div>
            </dl>
          </section>
        ) : (
          <form onSubmit={handleSave} noValidate className="card-surface p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#0B1B30]">Edit Academic Information</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Full name
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className={inputClass('fullName')}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.email}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  College / University
                </label>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => updateField('college', e.target.value)}
                  className={inputClass('college')}
                />
                {errors.college && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.college}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Engineering branch
                </label>
                <select
                  value={form.branch}
                  onChange={(e) => updateField('branch', e.target.value)}
                  className={inputClass('branch')}
                >
                  {STUDENT_BRANCHES.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Current year of study
                </label>
                <select
                  value={form.year}
                  onChange={(e) => updateField('year', e.target.value)}
                  className={inputClass('year')}
                >
                  {STUDY_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Expected graduation year
                </label>
                <select
                  value={form.graduationYear}
                  onChange={(e) => updateField('graduationYear', e.target.value)}
                  className={inputClass('graduationYear')}
                >
                  {GRADUATION_YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  City / Location
                </label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  className={inputClass('city')}
                />
                {errors.city && (
                  <p className="mt-1 text-[11px] text-[#B42318]">{errors.city}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#202938] mb-1">
                  Phone number <span className="text-[#758195] font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  value={form.phone || ''}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className={inputClass('phone')}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-[#EFF2F6] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD3DF] bg-white px-4 py-2 text-xs font-semibold text-[#536073] hover:bg-[#F7F8FA] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#142B4A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </PortalLayout>
  );
}
