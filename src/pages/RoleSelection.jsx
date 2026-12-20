import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Building2, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import BrandMark from '../components/BrandMark';
import DemoNoticeBanner from '../components/DemoNoticeBanner';
import { useApp } from '../context/AppContext';
import { APP_CONFIG } from '../config/appConfig';

export default function RoleSelection() {
  const navigate = useNavigate();
  const { setActiveRole } = useApp();

  const handleEnter = (role) => {
    setActiveRole(role);
    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col">
      <header className="bg-white border-b border-[#E2E6EC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/">
            <BrandMark showTag />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#536073] hover:text-[#0B1B30]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Landing Page
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-12">
        <div className="max-w-4xl w-full">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full border border-[#CBD3DF] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#142B4A]">
              Simulated Demo Entry · No Login Required
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              Choose a portal to explore {APP_CONFIG.name}
            </h1>
            <p className="mt-2.5 text-sm text-[#536073]">
              Jump straight into either side of the Bengaluru engineering talent platform with one click. You can switch between portals anytime from the sidebar.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Card */}
            <div className="card-surface p-7 flex flex-col hover:border-[#142B4A] transition-colors">
              <div className="h-11 w-11 rounded-md bg-[#142B4A] text-[#F2C94C] flex items-center justify-center">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#0B1B30]">Student Portal</h2>
              <p className="mt-1.5 text-xs text-[#758195]">
                Demo Profile: <span className="font-medium text-[#202938]">Arjun Nair</span> · Mechanical Engg. · RV College of Engineering
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#536073] flex-1">
                {[
                  'Explore Mechanical & Civil practical assessments',
                  'Inspect CAD-style technical drawings & task briefs',
                  'View sample technical correctness results & feedback',
                  'Browse & apply to Bengaluru internship opportunities',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#142B4A] mt-0.5 shrink-0" />
                    <span className="text-xs sm:text-sm">{pt}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleEnter('student')}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
              >
                Continue as Student
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Company Card */}
            <div className="card-surface p-7 flex flex-col hover:border-[#142B4A] transition-colors">
              <div className="h-11 w-11 rounded-md bg-[#FDF6DC] border border-[#EAD68A] text-[#5B4506] flex items-center justify-center">
                <Building2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[#0B1B30]">Company Portal</h2>
              <p className="mt-1.5 text-xs text-[#758195]">
                Demo Company: <span className="font-medium text-[#202938]">Kaveri Precision Systems</span> · Peenya, Bengaluru
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#536073] flex-1">
                {[
                  'Create hiring requirements & define required skills',
                  'Discover candidates with transparent match explanations',
                  'Inspect assessment drawings & compare candidates',
                  'Shortlist talent and save hiring team notes',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9B7A0B] mt-0.5 shrink-0" />
                    <span className="text-xs sm:text-sm">{pt}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleEnter('company')}
                className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#142B4A] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
              >
                Continue as Company
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8">
            <DemoNoticeBanner />
          </div>
        </div>
      </main>
    </div>
  );
}
