import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Users, Calendar, Globe, CheckCircle2, ArrowRight } from 'lucide-react';
import PortalLayout from '../../components/PortalLayout';
import DemoNoticeBanner from '../../components/DemoNoticeBanner';
import { COMPANY_PROFILE } from '../../data/mockData';
import { useApp } from '../../context/AppContext';

export default function CompanyProfile() {
  const { hiringRequirements, shortlisted } = useApp();

  return (
    <PortalLayout
      portal="company"
      title="Company Profile"
      subtitle={`${COMPANY_PROFILE.name} (${COMPANY_PROFILE.demoLabel})`}
    >
      <div className="space-y-6">
        <DemoNoticeBanner compact />

        <section className="card-surface p-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-md bg-[#0B1B30] text-[#F2C94C] flex items-center justify-center shrink-0">
                <Building2 className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-[#0B1B30]">{COMPANY_PROFILE.name}</h2>
                  <span className="rounded border border-[#EAD68A] bg-[#FDF6DC] px-2 py-0.5 text-[11px] font-medium text-[#5B4506]">
                    {COMPANY_PROFILE.demoLabel}
                  </span>
                </div>
                <p className="text-sm text-[#536073] mt-1">{COMPANY_PROFILE.industry}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#536073]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#758195]" />
                    {COMPANY_PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#758195]" />
                    {COMPANY_PROFILE.size}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#758195]" />
                    Est. {COMPANY_PROFILE.founded}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-[#758195]" />
                    {COMPANY_PROFILE.website}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 shrink-0">
              <div className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-4 py-2.5 text-center">
                <p className="text-[11px] text-[#758195]">Open Roles</p>
                <p className="font-mono text-xl font-bold text-[#0B1B30]">
                  {hiringRequirements.length}
                </p>
              </div>
              <div className="rounded-md border border-[#E2E6EC] bg-[#F7F8FA] px-4 py-2.5 text-center">
                <p className="text-[11px] text-[#758195]">Shortlisted</p>
                <p className="font-mono text-xl font-bold text-[#0B1B30]">{shortlisted.length}</p>
              </div>
            </div>
          </div>

          <p className="mt-5 pt-5 border-t border-[#EFF2F6] text-sm text-[#536073] leading-relaxed max-w-4xl">
            {COMPANY_PROFILE.about}
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="card-surface p-5">
            <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">Engineering Hiring Focus</h3>
            <ul className="space-y-2.5 text-xs text-[#536073]">
              {COMPANY_PROFILE.hiringFocus.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#142B4A] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-4 border-t border-[#EFF2F6]">
              <p className="text-[11px] text-[#758195]">Primary Hiring Contact (Demo)</p>
              <p className="text-sm font-semibold text-[#0B1B30] mt-0.5">
                {COMPANY_PROFILE.recruiterName}
              </p>
              <p className="text-xs text-[#536073]">{COMPANY_PROFILE.recruiterRole}</p>
            </div>
          </section>

          <section className="card-surface p-5 flex flex-col">
            <h3 className="text-sm font-semibold text-[#0B1B30] mb-3">
              Skill-First Screening Process
            </h3>
            <ol className="space-y-3 text-xs text-[#536073] flex-1">
              {COMPANY_PROFILE.standardProcess.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="h-5 w-5 rounded bg-[#142B4A] text-[#F2C94C] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 pt-4 border-t border-[#EFF2F6] flex justify-end">
              <Link
                to="/company/requirements"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:underline"
              >
                Manage Hiring Requirements
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </PortalLayout>
  );
}
