import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Users,
  Wrench,
  Compass,
  Building2,
  GraduationCap,
  MapPin,
  Cpu,
  UserCheck,
  Layers,
} from 'lucide-react';
import BrandMark from '../components/BrandMark';
import { APP_CONFIG } from '../config/appConfig';
import { useApp } from '../context/AppContext';
import { ShaftCouplingDiagram, StructuralLoadDiagram } from '../components/TechnicalDiagrams';
import { VerifiedBadge, ScorePill, BranchBadge } from '../components/StatusBadge';

export default function LandingPage() {
  const navigate = useNavigate();
  const { setActiveRole } = useApp();

  const enterPortal = (role) => {
    setActiveRole(role);
    navigate(`/${role}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#202938]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="focus:outline-none">
            <BrandMark showTag />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#536073]">
            <a href="#problem" className="whitespace-nowrap hover:text-[#0B1B30] transition-colors">
              Problem
            </a>
            <a href="#solution" className="whitespace-nowrap hover:text-[#0B1B30] transition-colors">
              How It Works
            </a>
            <a href="#disciplines" className="whitespace-nowrap hover:text-[#0B1B30] transition-colors">
              Disciplines
            </a>
            <a href="#students" className="whitespace-nowrap hover:text-[#0B1B30] transition-colors">
              For Students
            </a>
            <a href="#companies" className="whitespace-nowrap hover:text-[#0B1B30] transition-colors">
              For Companies
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/role-select"
              className="hidden sm:inline-flex items-center whitespace-nowrap rounded-md border border-[#CBD3DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-[#F7F8FA] transition-colors"
            >
              Demo Portals
            </Link>
            <button
              type="button"
              onClick={() => enterPortal('company')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#142B4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
            >
              Launch Demo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-white border-b border-[#E2E6EC] overflow-hidden">
        <div className="blueprint-grid absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD3DF] bg-white px-3 py-1 text-[11px] font-semibold text-[#142B4A]">
                <MapPin className="h-3 w-3 text-[#9B7A0B]" />
                Mechanical &amp; Civil Engineering · {APP_CONFIG.market}
              </div>

              <h1 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#0B1B30] leading-[1.12]">
                Hire engineers for what they can do, not what their resumes say.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] text-[#536073] leading-relaxed max-w-xl">
                Engineering talent deserves more than a degree on paper. We help students demonstrate practical engineering skills and help companies discover candidates through credible evidence of what they can actually do.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => enterPortal('student')}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#142B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1B30] transition-colors shadow-sm cursor-pointer"
                >
                  <GraduationCap className="h-4 w-4 text-[#F2C94C]" />
                  I'm a Student
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => enterPortal('company')}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#142B4A] bg-white px-6 py-3 text-sm font-semibold text-[#142B4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
                >
                  <Building2 className="h-4 w-4" />
                  I'm a Company
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E6EC] grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <p className="text-xs font-semibold text-[#0B1B30]">Specific Evidence</p>
                  <p className="text-[11px] text-[#758195] mt-0.5">Skill-by-skill scores</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0B1B30]">Dual Review</p>
                  <p className="text-[11px] text-[#758195] mt-0.5">Automated + Expert</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0B1B30]">One Metric</p>
                  <p className="text-[11px] text-[#758195] mt-0.5">Technical correctness</p>
                </div>
              </div>
            </div>

            {/* Hero Visual Composition: Verified Profile + Company Discovery Bridge */}
            <div className="lg:col-span-6 space-y-4">
              {/* Student Evidence Card */}
              <div className="card-surface p-5 border-[#CBD3DF] shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md bg-[#142B4A] text-[#F2C94C] font-semibold text-sm flex items-center justify-center">
                      AN
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-[#0B1B30]">Arjun Nair</p>
                        <VerifiedBadge label="Verified Sample" />
                      </div>
                      <p className="text-xs text-[#758195]">
                        Mechanical Engg. · 4th Year · RV College of Engineering
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <ScorePill score={88} />
                    <p className="text-[10px] text-[#758195] mt-1">Tech. Correctness</p>
                  </div>
                </div>

                <div className="mt-4">
                  <ShaftCouplingDiagram compact />
                </div>

                <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { name: 'Shaft Coupling', score: '88%' },
                    { name: 'Mfg. Routing', score: '91%' },
                    { name: 'Component CAD', score: '84%' },
                  ].map((s) => (
                    <div
                      key={s.name}
                      className="rounded border border-[#E2E6EC] bg-[#F7F8FA] px-2.5 py-1.5 flex items-center justify-between"
                    >
                      <span className="text-[11px] font-medium text-[#202938] truncate">{s.name}</span>
                      <span className="font-mono text-[11px] font-semibold text-[#142B4A]">{s.score}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Company Discovery Strip */}
              <div className="rounded-lg border border-[#1E3E68] bg-[#0B1B30] p-4 text-white shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#F2C94C]" />
                    <span className="text-xs font-semibold tracking-wide text-[#F2C94C] uppercase">
                      Company Hiring Match
                    </span>
                  </div>
                  <span className="text-[11px] text-[#94A6BE]">Peenya · Mechanical Intern</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded border border-[#244269] bg-[#142B4A] px-3 py-2 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">Kavya Venkatesh</p>
                      <p className="text-[11px] text-[#B5C3D6]">4/4 skills · ME-204 verified</p>
                    </div>
                    <span className="font-mono font-semibold text-[#F2C94C]">91%</span>
                  </div>
                  <div className="rounded border border-[#244269] bg-[#142B4A] px-3 py-2 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">Arjun Nair</p>
                      <p className="text-[11px] text-[#B5C3D6]">4/4 skills · Shortlisted</p>
                    </div>
                    <span className="font-mono font-semibold text-[#F2C94C]">88%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: The Problem */}
      <section id="problem" className="py-18 lg:py-22 bg-[#F7F8FA] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#142B4A]">
              The Problem
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              The gap between engineering education and industry readiness.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#536073] leading-relaxed">
              Academic degrees and course certificates rarely tell hiring teams whether a graduate can size a coupling, read GD&amp;T tolerances, or compute RCC beam loads correctly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Student Side */}
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-center gap-3 pb-4 border-b border-[#EFF2F6]">
                <div className="h-9 w-9 rounded-md bg-[#F0F4F8] border border-[#CBD3DF] flex items-center justify-center text-[#142B4A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0B1B30]">For Engineering Students</h3>
                  <p className="text-xs text-[#758195]">Mechanical &amp; Civil undergraduates</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-[#202938]">
                {[
                  'Students graduate with academic qualifications but limited ways to prove practical competence.',
                  'Meaningful internship opportunities are often difficult to access without prior referrals.',
                  'Certificates do not always demonstrate real engineering ability on shop-floor or site tasks.',
                  'Graduates with nearly identical resumes struggle to stand out during campus screening.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#142B4A]" />
                    <span className="leading-relaxed text-[#536073]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Side */}
            <div className="card-surface p-6 sm:p-7">
              <div className="flex items-center gap-3 pb-4 border-b border-[#EFF2F6]">
                <div className="h-9 w-9 rounded-md bg-[#FDF6DC] border border-[#EAD68A] flex items-center justify-center text-[#5B4506]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[#0B1B30]">For Hiring Companies</h3>
                  <p className="text-xs text-[#758195]">Manufacturing, construction &amp; consultancy teams</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-[#202938]">
                {[
                  'Resumes reveal qualifications, not necessarily practical capabilities.',
                  'Screening fresh graduates without work portfolios is slow and engineering-time heavy.',
                  'Companies lack reliable, comparable evidence of technical skills across colleges.',
                  'Identifying suitable entry-level engineering talent remains difficult.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A92A]" />
                    <span className="leading-relaxed text-[#536073]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Solution */}
      <section id="solution" className="py-18 lg:py-22 bg-white border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#142B4A]">
              Our Solution
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              From qualifications on paper to skills demonstrated in practice.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#536073] leading-relaxed">
              We do not claim a single test proves someone is universally good at engineering. Instead, we generate credible, comparable evidence for specific practical skills.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Demonstrate',
                icon: ClipboardCheck,
                desc: 'Students complete practical, industry-relevant engineering assessments drawn from real Mechanical and Civil workflows.',
              },
              {
                step: '02',
                title: 'Verify',
                icon: FileSearch,
                desc: 'Submissions are evaluated through automated technical constraint checks combined with expert industry review to record a technical correctness score.',
              },
              {
                step: '03',
                title: 'Discover',
                icon: Users,
                desc: 'Companies define hiring requirements, filter candidates by verified skills, inspect work samples, compare profiles, and shortlist talent.',
              },
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="relative card-surface p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-10 w-10 rounded-md bg-[#142B4A] text-[#F2C94C] flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#758195] border border-[#E2E6EC] rounded px-2 py-0.5 bg-[#F7F8FA]">
                      STEP {s.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1B30]">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#536073] leading-relaxed">{s.desc}</p>
                  {idx < 2 && (
                    <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-7 w-7 rounded-full border border-[#CBD3DF] bg-white items-center justify-center text-[#142B4A]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Proposed Evaluation Model Strip */}
          <div className="mt-8 rounded-lg border border-[#CBD3DF] bg-[#F7F8FA] p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-md">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#142B4A]">
                  Evaluation Model (Illustrative)
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#0B1B30]">
                  Automated checks + Expert review = Verified technical correctness
                </h3>
                <p className="mt-1.5 text-xs text-[#536073] leading-relaxed">
                  Technical correctness is the sole scoring dimension — no opaque soft-skill or arbitrary creativity scores.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 max-w-2xl">
                <div className="rounded-md bg-white border border-[#E2E6EC] p-3.5">
                  <Cpu className="h-4 w-4 text-[#142B4A]" />
                  <p className="mt-2 text-xs font-semibold text-[#0B1B30]">1. Automated Checks</p>
                  <p className="mt-0.5 text-[11px] text-[#758195]">Validates bounds, loads &amp; tolerance constraints</p>
                </div>
                <div className="rounded-md bg-white border border-[#E2E6EC] p-3.5">
                  <UserCheck className="h-4 w-4 text-[#142B4A]" />
                  <p className="mt-2 text-xs font-semibold text-[#0B1B30]">2. Expert Review</p>
                  <p className="mt-0.5 text-[11px] text-[#758195]">Practising engineer audits drawings &amp; logic</p>
                </div>
                <div className="rounded-md bg-[#142B4A] border border-[#0B1B30] p-3.5 text-white">
                  <ShieldCheck className="h-4 w-4 text-[#F2C94C]" />
                  <p className="mt-2 text-xs font-semibold">3. Verified Score</p>
                  <p className="mt-0.5 text-[11px] text-[#B5C3D6]">Recorded per skill with feedback</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Designed for Engineering */}
      <section id="disciplines" className="py-18 lg:py-22 bg-[#F7F8FA] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#142B4A]">
              Designed for Engineering
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              Built around Mechanical and Civil engineering workflows.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Mechanical */}
            <div className="card-surface p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-md bg-[#142B4A] text-[#F2C94C] flex items-center justify-center">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1B30]">Mechanical Engineering</h3>
                </div>
                <BranchBadge branch="Mechanical Engineering" />
              </div>
              <ShaftCouplingDiagram />
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#202938]">
                {[
                  'CAD and component design',
                  'Manufacturing process selection',
                  'Materials and tolerances',
                  'Mechanical systems',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#142B4A] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#536073]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Civil */}
            <div className="card-surface p-6 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-md bg-[#FDF6DC] border border-[#EAD68A] text-[#5B4506] flex items-center justify-center">
                    <Compass className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1B30]">Civil Engineering</h3>
                </div>
                <BranchBadge branch="Civil Engineering" />
              </div>
              <StructuralLoadDiagram />
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#202938]">
                {[
                  'Structural analysis',
                  'Building design',
                  'Quantity estimation',
                  'Construction planning',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#9B7A0B] shrink-0" />
                    <span className="text-xs sm:text-sm text-[#536073]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: For Students */}
      <section id="students" className="py-18 lg:py-22 bg-white border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#142B4A]">
              For Students
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              Build a profile that proves what you can do.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#536073] leading-relaxed">
              Move beyond generic certificates with a structured engineering talent record tied directly to your drawings, calculations, and verified assessment results.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#536073]">
              {[
                'Academic details and engineering branch',
                'Completed assessments with verified technical correctness scores',
                'Submitted engineering drawings and calculation work samples',
                'Relevant Bengaluru internships matched to demonstrated skills',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#142B4A] mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => enterPortal('student')}
              className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#142B4A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1B30] transition-colors cursor-pointer"
            >
              Explore Student Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="card-surface p-6 bg-[#F7F8FA]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E2E6EC]">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-md bg-[#142B4A] text-[#F2C94C] font-semibold flex items-center justify-center">
                    AR
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#0B1B30]">Ananya Reddy</h4>
                    <p className="text-xs text-[#758195]">Civil Engineering · 4th Year · RV College of Engineering</p>
                  </div>
                </div>
                <VerifiedBadge label="2 Assessments Verified" />
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-md bg-white border border-[#E2E6EC] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#758195]">CE-202</span>
                    <ScorePill score={92} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B1B30]">Structural Load Analysis</p>
                  <p className="mt-1 text-xs text-[#758195]">2-span RCC beam · IS 456:2000 · BMD &amp; detailing</p>
                </div>
                <div className="rounded-md bg-white border border-[#E2E6EC] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#758195]">CE-209</span>
                    <ScorePill score={87} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B1B30]">Quantity Estimation</p>
                  <p className="mt-1 text-xs text-[#758195]">Isolated footing BOQ · Bar Bending Schedule</p>
                </div>
              </div>

              <div className="mt-3 rounded-md bg-white border border-[#E2E6EC] p-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-[#536073]">
                  <span className="font-semibold text-[#0B1B30]">Matched Opportunity:</span> Junior Structural Intern · Koramangala
                </div>
                <span className="text-[11px] font-medium text-[#1A5A3A] bg-[#EFF8F3] border border-[#C6DFD2] rounded px-2 py-0.5">
                  Meets 80% threshold
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: For Companies */}
      <section id="companies" className="py-18 lg:py-22 bg-[#F7F8FA] border-b border-[#E2E6EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="card-surface overflow-hidden">
              <div className="bg-[#0B1B30] text-white px-5 py-3 flex items-center justify-between">
                <span className="text-xs font-semibold flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-[#F2C94C]" />
                  Candidate Discovery Preview — Mechanical Design Intern
                </span>
                <span className="font-mono text-[10px] text-[#B5C3D6]">MIN SCORE: 80%</span>
              </div>
              <div className="divide-y divide-[#EFF2F6]">
                {[
                  { name: 'Kavya Venkatesh', college: 'PES University', skills: '4/4 matched', score: 91, state: 'Strong Match' },
                  { name: 'Arjun Nair', college: 'RV College of Engineering', skills: '4/4 matched', score: 88, state: 'Shortlisted' },
                  { name: 'Siddharth Rao', college: 'Ramaiah Institute of Technology', skills: '2/4 matched', score: 81, state: 'Good Match' },
                ].map((c) => (
                  <div key={c.name} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-white">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1B30]">{c.name}</p>
                      <p className="text-xs text-[#758195]">{c.college} · {c.skills}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded border border-[#CBD3DF] bg-[#F7F8FA] px-2 py-0.5 text-[11px] font-medium text-[#142B4A]">
                        {c.state}
                      </span>
                      <ScorePill score={c.score} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#142B4A]">
              For Companies
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1B30]">
              Find talent through demonstrated technical ability.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#536073] leading-relaxed">
              Replace guesswork resume screening with explainable matching grounded in completed drawings, calculations, and verified technical correctness scores.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#536073]">
              {[
                'Define branch, required skills, and minimum correctness threshold',
                'Discover matching candidates with transparent match explanations',
                'Review actual drawings and compare candidates side-by-side',
                'Shortlist suitable graduates and record hiring notes',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#142B4A] mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => enterPortal('company')}
              className="mt-7 inline-flex items-center gap-2 rounded-md border border-[#142B4A] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B4A] hover:bg-[#F0F4F8] transition-colors cursor-pointer"
            >
              Explore Company Portal
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <section className="blueprint-grid-dark text-white py-18 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F2C94C]">
            Interactive Hackathon Prototype
          </p>
          <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
            Let's close the gap between engineering talent and industry.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#C4D0E0] max-w-2xl mx-auto leading-relaxed">
            Explore both the Student Portal and Company Portal with realistic Bengaluru engineering sample data — no login or account setup required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => enterPortal('student')}
              className="inline-flex items-center gap-2 rounded-md bg-[#F2C94C] px-6 py-3 text-sm font-semibold text-[#0B1B30] hover:bg-[#E5BC3E] transition-colors cursor-pointer"
            >
              <GraduationCap className="h-4 w-4" />
              Continue as Student
            </button>
            <button
              type="button"
              onClick={() => enterPortal('company')}
              className="inline-flex items-center gap-2 rounded-md border border-[#5A7599] bg-[#142B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3E68] transition-colors cursor-pointer"
            >
              <Building2 className="h-4 w-4" />
              Continue as Company
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081526] text-[#94A6BE] py-8 border-t border-[#182F4F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <BrandMark light />
            <p className="text-[#8095B0]">
              {APP_CONFIG.market} · {APP_CONFIG.version}
            </p>
          </div>
          <p className="max-w-xl leading-relaxed text-[#8095B0]">
            {APP_CONFIG.demoDisclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
}
