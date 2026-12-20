import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_HIRING_REQUIREMENTS,
  CANDIDATES,
  ASSESSMENTS,
  CURRENT_STUDENT_ID,
} from '../data/mockData';
import { MECHANICAL_BRANCH } from '../data/studentSkillsData';

const STORAGE_KEY = 'eng_talent_platform_mvp_v1';

const defaultPersistedState = {
  activeRole: null, // 'student' | 'company' | null
  studentOnboarded: false,
  studentProfile: null,
  studentFilters: {
    branch: MECHANICAL_BRANCH,
    workMode: 'All',
    employmentType: 'All',
  },
  completedSkillTests: {},
  companyAssessments: [
    {
      id: 'comp-asm-1',
      title: 'Flange Coupling CAD Check',
      branch: 'Mechanical Engineering',
      skills: ['CAD & Component Design', 'GD&T'],
      difficulty: 'Intermediate',
      duration: '45 min',
      minScore: 80,
      topics: ['2D drafting.', 'Dimensions and tolerances.', 'Assembly design.'],
      instructions: 'Review the shaft assembly sheet and verify keyway and bolt circle fits.',
      createdDate: '18 Dec 2026',
      status: 'Published',
    },
  ],
  hiringRequirements: INITIAL_HIRING_REQUIREMENTS,
  activeRequirementId: INITIAL_HIRING_REQUIREMENTS[0].id,
  shortlisted: [
    {
      candidateId: 'cand-arjun',
      requirementId: 'req-mech-design-intern',
      addedDate: '16 Dec 2026',
      note: 'Strong coupling calculations and manufacturing routing score. Ask about H7/k6 vs H7/p6 tolerance choice in interview.',
    },
  ],
  compareIds: ['cand-arjun', 'cand-kavya'],
  appliedOpportunityIds: [],
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPersistedState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultPersistedState,
      ...parsed,
      studentFilters: {
        ...defaultPersistedState.studentFilters,
        ...(parsed.studentFilters || {}),
      },
      completedSkillTests: parsed.completedSkillTests || {},
      companyAssessments: parsed.companyAssessments || defaultPersistedState.companyAssessments,
    };
  } catch {
    return defaultPersistedState;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [state]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setActiveRole = useCallback((role) => {
    setState((prev) => ({ ...prev, activeRole: role }));
  }, []);

  const completeStudentOnboarding = useCallback(
    (profile) => {
      setState((prev) => ({
        ...prev,
        activeRole: 'student',
        studentOnboarded: true,
        studentProfile: profile,
        studentFilters: {
          ...prev.studentFilters,
          branch: profile.branch,
        },
      }));
      showToast(`Profile saved for ${profile.fullName}.`);
    },
    [showToast]
  );

  const updateStudentProfile = useCallback(
    (updates) => {
      setState((prev) => {
        const nextProfile = { ...(prev.studentProfile || {}), ...updates };
        return {
          ...prev,
          studentOnboarded: true,
          studentProfile: nextProfile,
          studentFilters: updates.branch
            ? { ...prev.studentFilters, branch: updates.branch }
            : prev.studentFilters,
        };
      });
      showToast('Academic profile updated.');
    },
    [showToast]
  );

  const updateStudentFilters = useCallback((updates) => {
    setState((prev) => ({
      ...prev,
      studentFilters: { ...prev.studentFilters, ...updates },
    }));
  }, []);

  const recordSkillTestResult = useCallback(
    (skillId, result) => {
      const formatted = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      setState((prev) => ({
        ...prev,
        completedSkillTests: {
          ...prev.completedSkillTests,
          [skillId]: {
            ...result,
            date: formatted,
          },
        },
      }));
      showToast(`Illustrative score recorded: ${result.score}%`);
    },
    [showToast]
  );

  const addCompanyAssessment = useCallback(
    (assessment) => {
      const formatted = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const newAssessment = {
        ...assessment,
        id: `comp-asm-${Date.now()}`,
        createdDate: formatted,
        status: 'Published',
      };
      setState((prev) => ({
        ...prev,
        companyAssessments: [newAssessment, ...(prev.companyAssessments || [])],
      }));
      showToast(`Assessment "${newAssessment.title}" created.`);
      return newAssessment;
    },
    [showToast]
  );

  const addHiringRequirement = useCallback(
    (req) => {
      const today = new Date();
      const formatted = today.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const newReq = {
        ...req,
        id: `req-${Date.now()}`,
        createdDate: formatted,
        status: 'Active',
        companyName: 'Kaveri Precision Systems (Demo)',
      };
      setState((prev) => ({
        ...prev,
        hiringRequirements: [newReq, ...prev.hiringRequirements],
        activeRequirementId: newReq.id,
      }));
      showToast(`Hiring requirement "${newReq.title}" created.`);
      return newReq;
    },
    [showToast]
  );

  const setActiveRequirementId = useCallback((id) => {
    setState((prev) => ({ ...prev, activeRequirementId: id }));
  }, []);

  const isShortlisted = useCallback(
    (candidateId) => state.shortlisted.some((s) => s.candidateId === candidateId),
    [state.shortlisted]
  );

  const toggleShortlist = useCallback(
    (candidateId, requirementId) => {
      const candidate = CANDIDATES.find((c) => c.id === candidateId);
      const exists = state.shortlisted.some((s) => s.candidateId === candidateId);

      if (exists) {
        setState((prev) => ({
          ...prev,
          shortlisted: prev.shortlisted.filter((s) => s.candidateId !== candidateId),
        }));
        showToast(`${candidate?.name || 'Candidate'} removed from shortlist.`, 'info');
      } else {
        const formatted = new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
        setState((prev) => ({
          ...prev,
          shortlisted: [
            {
              candidateId,
              requirementId: requirementId || prev.activeRequirementId,
              addedDate: formatted,
              note: '',
            },
            ...prev.shortlisted,
          ],
        }));
        showToast(`${candidate?.name || 'Candidate'} added to shortlist.`);
      }
    },
    [state.shortlisted, showToast]
  );

  const updateShortlistNote = useCallback(
    (candidateId, note) => {
      setState((prev) => ({
        ...prev,
        shortlisted: prev.shortlisted.map((s) =>
          s.candidateId === candidateId ? { ...s, note } : s
        ),
      }));
      showToast('Candidate note saved.');
    },
    [showToast]
  );

  const removeFromShortlist = useCallback(
    (candidateId) => {
      const candidate = CANDIDATES.find((c) => c.id === candidateId);
      setState((prev) => ({
        ...prev,
        shortlisted: prev.shortlisted.filter((s) => s.candidateId !== candidateId),
      }));
      showToast(`${candidate?.name || 'Candidate'} removed from shortlist.`, 'info');
    },
    [showToast]
  );

  const toggleCompareCandidate = useCallback(
    (candidateId) => {
      setState((prev) => {
        const exists = prev.compareIds.includes(candidateId);
        if (exists) {
          return {
            ...prev,
            compareIds: prev.compareIds.filter((id) => id !== candidateId),
          };
        }
        if (prev.compareIds.length >= 3) {
          showToast('You can compare up to 3 candidates at a time.', 'info');
          return prev;
        }
        return {
          ...prev,
          compareIds: [...prev.compareIds, candidateId],
        };
      });
    },
    [showToast]
  );

  const setCompareIds = useCallback((ids) => {
    setState((prev) => ({ ...prev, compareIds: ids.slice(0, 3) }));
  }, []);

  const applyToOpportunity = useCallback(
    (opportunityId, roleName) => {
      setState((prev) => {
        if (prev.appliedOpportunityIds.includes(opportunityId)) return prev;
        return {
          ...prev,
          appliedOpportunityIds: [...prev.appliedOpportunityIds, opportunityId],
        };
      });
      showToast(`Demo application submitted for ${roleName}.`);
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultPersistedState);
    showToast('Demo data reset to initial state.', 'info');
  }, [showToast]);

  const currentStudent = CANDIDATES.find((c) => c.id === CURRENT_STUDENT_ID) || CANDIDATES[0];
  const activeRequirement =
    state.hiringRequirements.find((r) => r.id === state.activeRequirementId) ||
    state.hiringRequirements[0] ||
    null;

  return (
    <AppContext.Provider
      value={{
        ...state,
        candidates: CANDIDATES,
        assessments: ASSESSMENTS,
        currentStudent,
        activeRequirement,
        toasts,
        dismissToast,
        showToast,
        setActiveRole,
        completeStudentOnboarding,
        updateStudentProfile,
        updateStudentFilters,
        recordSkillTestResult,
        addCompanyAssessment,
        addHiringRequirement,
        setActiveRequirementId,
        isShortlisted,
        toggleShortlist,
        updateShortlistNote,
        removeFromShortlist,
        toggleCompareCandidate,
        setCompareIds,
        applyToOpportunity,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
