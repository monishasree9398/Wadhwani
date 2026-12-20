import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import ToastContainer from './components/Toast';

// Marketing & Role Entry
import LandingPage from './pages/LandingPage';
import RoleSelection from './pages/RoleSelection';

// Student Portal (Skill-First Redesign)
import StudentOnboarding from './pages/student/StudentOnboarding';
import StudentExploreSkills from './pages/student/StudentExploreSkills';
import SkillDetail from './pages/student/SkillDetail';
import SkillTest from './pages/student/SkillTest';
import StudentAssessments from './pages/student/StudentAssessments';
import AssessmentDetails from './pages/student/AssessmentDetails';
import AssessmentResult from './pages/student/AssessmentResult';
import StudentSkills from './pages/student/StudentSkills';
import StudentOpportunities from './pages/student/StudentOpportunities';
import StudentProfile from './pages/student/StudentProfile';

// Company Portal
import CompanyDashboard from './pages/company/CompanyDashboard';
import HiringRequirements from './pages/company/HiringRequirements';
import CompanyAssessments from './pages/company/CompanyAssessments';
import FindCandidates from './pages/company/FindCandidates';
import CandidateProfile from './pages/company/CandidateProfile';
import CandidateComparison from './pages/company/CandidateComparison';
import Shortlisted from './pages/company/Shortlisted';
import CompanyProfile from './pages/company/CompanyProfile';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function StudentOnboardingGate({ children }) {
  const { studentOnboarded } = useApp();
  if (!studentOnboarded) {
    return <Navigate to="/student/onboarding" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/role-select" element={<RoleSelection />} />

          {/* Student Portal */}
          <Route path="/student/onboarding" element={<StudentOnboarding />} />
          <Route
            path="/student"
            element={
              <StudentOnboardingGate>
                <StudentExploreSkills />
              </StudentOnboardingGate>
            }
          />
          <Route
            path="/student/explore/:skillId"
            element={
              <StudentOnboardingGate>
                <SkillDetail />
              </StudentOnboardingGate>
            }
          />
          <Route
            path="/student/explore/:skillId/test"
            element={
              <StudentOnboardingGate>
                <SkillTest />
              </StudentOnboardingGate>
            }
          />
          <Route
            path="/student/assessments"
            element={
              <StudentOnboardingGate>
                <StudentAssessments />
              </StudentOnboardingGate>
            }
          />
          <Route path="/student/assessments/:id" element={<AssessmentDetails />} />
          <Route path="/student/assessments/:id/result" element={<AssessmentResult />} />
          <Route
            path="/student/skills"
            element={
              <StudentOnboardingGate>
                <StudentSkills />
              </StudentOnboardingGate>
            }
          />
          <Route
            path="/student/opportunities"
            element={
              <StudentOnboardingGate>
                <StudentOpportunities />
              </StudentOnboardingGate>
            }
          />
          <Route
            path="/student/profile"
            element={
              <StudentOnboardingGate>
                <StudentProfile />
              </StudentOnboardingGate>
            }
          />

          {/* Company Portal */}
          <Route path="/company" element={<CompanyDashboard />} />
          <Route path="/company/requirements" element={<HiringRequirements />} />
          <Route path="/company/assessments" element={<CompanyAssessments />} />
          <Route path="/company/candidates" element={<FindCandidates />} />
          <Route path="/company/candidates/:id" element={<CandidateProfile />} />
          <Route path="/company/compare" element={<CandidateComparison />} />
          <Route path="/company/shortlisted" element={<Shortlisted />} />
          <Route path="/company/profile" element={<CompanyProfile />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
