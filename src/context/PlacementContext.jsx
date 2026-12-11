import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  DEFAULT_USER_PROFILE,
  APTITUDE_QUESTIONS,
  DSA_PROBLEMS,
  CORE_CS_SUBJECTS,
  COMPANY_TRACKS,
  TIMED_MOCK_TESTS,
  ALUMNI_DIRECTORY,
} from '../data/placementData';
import { generateDynamicQuestion } from '../utils/questionGenerator';

const PlacementContext = createContext(null);

const STORAGE_KEY = 'placementos_user_state_v1';
const TOKEN_KEY = 'placementos_auth_token';

export function PlacementProvider({ children }) {
  // Authentication State
  const [authToken, setAuthToken] = useState(() => {
    try {
      return localStorage.getItem(TOKEN_KEY) || null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // User Profile
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_profile`);
      return saved ? JSON.parse(saved) : DEFAULT_USER_PROFILE;
    } catch {
      return DEFAULT_USER_PROFILE;
    }
  });

  // Solved DSA Problems
  const [solvedProblems, setSolvedProblems] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_dsa_solved`);
      return saved ? JSON.parse(saved) : ['dsa-1'];
    } catch {
      return ['dsa-1'];
    }
  });

  // Saved Code in Editor
  const [savedCodeMap, setSavedCodeMap] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_code_map`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Past Code Submissions History by Problem ID
  const [submissionsMap, setSubmissionsMap] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_submissions`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Aptitude Questions List (Supports dynamic procedural updates)
  const [aptitudeQuestions, setAptitudeQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_aptitude_questions`);
      return saved ? JSON.parse(saved) : APTITUDE_QUESTIONS;
    } catch {
      return APTITUDE_QUESTIONS;
    }
  });

  // Aptitude Answers { [questionId]: { selectedIndex, isCorrect, timestamp } }
  const [aptitudeProgress, setAptitudeProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_aptitude_progress`);
      return saved ? JSON.parse(saved) : {
        'apt-1': { selectedIndex: 1, isCorrect: true },
        'apt-5': { selectedIndex: 0, isCorrect: true },
      };
    } catch {
      return {};
    }
  });

  // Completed Test Results
  const [testResults, setTestResults] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_test_results`);
      return saved ? JSON.parse(saved) : [
        {
          id: 'res-1',
          testId: 'test-tcs-1',
          title: 'TCS NQT Full-Length Simulation',
          score: 12,
          total: 15,
          percentage: 80,
          date: 'Yesterday',
        },
        {
          id: 'res-2',
          testId: 'test-infy-1',
          title: 'Infosys Quantitative Screening',
          score: 10,
          total: 12,
          percentage: 83,
          date: '3 days ago',
        }
      ];
    } catch {
      return [];
    }
  });

  // Core Subject Quiz Records
  const [subjectQuizRecords, setSubjectQuizRecords] = useState(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_quizzes`);
      return saved ? JSON.parse(saved) : { dbms: { score: 3, total: 3 }, os: { score: 2, total: 2 } };
    } catch {
      return {};
    }
  });

  // Modals
  const [activeCodeProblem, setActiveCodeProblem] = useState(null);
  const [activeTimedTest, setActiveTimedTest] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [activeAlumnus, setActiveAlumnus] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  // Sync session with MongoDB Atlas if token exists on mount
  useEffect(() => {
    async function verifySession() {
      if (!authToken) return;
      try {
        const res = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });
        const data = await res.json();
        if (data.success && data.user) {
          setUserProfile((prev) => ({
            ...prev,
            ...data.user,
          }));
          if (Array.isArray(data.user.solvedProblems) && data.user.solvedProblems.length > 0) {
            setSolvedProblems(data.user.solvedProblems);
          }
          if (data.user.savedCodeMap && Object.keys(data.user.savedCodeMap).length > 0) {
            setSavedCodeMap(data.user.savedCodeMap);
          }
          if (data.user.aptitudeProgress && Object.keys(data.user.aptitudeProgress).length > 0) {
            setAptitudeProgress(data.user.aptitudeProgress);
          }
          if (Array.isArray(data.user.testResults) && data.user.testResults.length > 0) {
            setTestResults(data.user.testResults);
          }
          if (data.user.subjectQuizRecords && Object.keys(data.user.subjectQuizRecords).length > 0) {
            setSubjectQuizRecords(data.user.subjectQuizRecords);
          }
          if (data.user.submissionsMap && Object.keys(data.user.submissionsMap).length > 0) {
            setSubmissionsMap(data.user.submissionsMap);
          }
        } else {
          // Token invalid or expired
          localStorage.removeItem(TOKEN_KEY);
          setAuthToken(null);
        }
      } catch (err) {
        console.warn('Backend session fetch failed (operating in offline fallback mode):', err);
      }
    }

    verifySession();
  }, [authToken]);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_profile`, JSON.stringify(userProfile));
      localStorage.setItem(`${STORAGE_KEY}_dsa_solved`, JSON.stringify(solvedProblems));
      localStorage.setItem(`${STORAGE_KEY}_code_map`, JSON.stringify(savedCodeMap));
      localStorage.setItem(`${STORAGE_KEY}_aptitude_questions`, JSON.stringify(aptitudeQuestions));
      localStorage.setItem(`${STORAGE_KEY}_aptitude_progress`, JSON.stringify(aptitudeProgress));
      localStorage.setItem(`${STORAGE_KEY}_test_results`, JSON.stringify(testResults));
      localStorage.setItem(`${STORAGE_KEY}_quizzes`, JSON.stringify(subjectQuizRecords));
      localStorage.setItem(`${STORAGE_KEY}_submissions`, JSON.stringify(submissionsMap));
    } catch (e) {
      console.warn('Storage sync failed:', e);
    }
  }, [userProfile, solvedProblems, savedCodeMap, submissionsMap, aptitudeQuestions, aptitudeProgress, testResults, subjectQuizRecords]);

  // Cloud Progress Sync Helper
  const syncCloudProgress = async (progressUpdates) => {
    if (!authToken) return;
    try {
      await fetch('/api/auth/progress', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(progressUpdates),
      });
    } catch (err) {
      console.warn('Background cloud progress sync failed:', err);
    }
  };

  // Auth Actions
  const login = async (email, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (data.success && data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        setAuthToken(data.token);
        setUserProfile((prev) => ({ ...prev, ...data.user }));
        if (Array.isArray(data.user.solvedProblems)) setSolvedProblems(data.user.solvedProblems);
        if (data.user.savedCodeMap) setSavedCodeMap(data.user.savedCodeMap);
        if (data.user.aptitudeProgress) setAptitudeProgress(data.user.aptitudeProgress);
        if (Array.isArray(data.user.testResults)) setTestResults(data.user.testResults);
        if (data.user.subjectQuizRecords) setSubjectQuizRecords(data.user.subjectQuizRecords);
        if (data.user.submissionsMap) setSubmissionsMap(data.user.submissionsMap);
        showToast(`Welcome back, ${data.user.name}!`, 'success');
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Login failed' };
      }
    } catch (err) {
      return { success: false, message: 'Server unreachable. Please check backend connection.' };
    }
  };

  const register = async (formData) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success && data.token) {
        localStorage.setItem(TOKEN_KEY, data.token);
        setAuthToken(data.token);
        setUserProfile((prev) => ({ ...prev, ...data.user }));
        showToast(`Account created! Welcome, ${data.user.name}.`, 'success');
        return { success: true };
      } else {
        return { success: false, message: data.message || 'Registration failed' };
      }
    } catch (err) {
      return { success: false, message: 'Server unreachable. Please check backend connection.' };
    }
  };

  const loginDemoUser = async () => {
    return await login('demo@placementos.dev', 'demo123456');
  };

  const logout = () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {}
    setAuthToken(null);
    setUserProfile(DEFAULT_USER_PROFILE);
    showToast('Signed out successfully.', 'info');
  };

  // Profile Updates (Syncs to MongoDB Atlas if authenticated)
  const updateProfile = async (updates) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));

    if (authToken) {
      try {
        const res = await fetch('/api/auth/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(updates),
        });
        const data = await res.json();
        if (data.success && data.user) {
          setUserProfile((prev) => ({ ...prev, ...data.user }));
        }
      } catch (err) {
        console.warn('Could not sync profile to MongoDB Atlas:', err);
      }
    }

    showToast('Profile updated successfully!', 'success');
  };

  const recordAptitudeAnswer = (questionId, selectedIndex) => {
    const question = aptitudeQuestions.find((q) => q.id === questionId) || APTITUDE_QUESTIONS.find((q) => q.id === questionId);
    if (!question) return;

    const isCorrect = question.correctIndex === selectedIndex;
    const updatedProgress = {
      ...aptitudeProgress,
      [questionId]: { selectedIndex, isCorrect, timestamp: new Date().toISOString() },
    };

    setAptitudeProgress(updatedProgress);
    syncCloudProgress({ aptitudeProgress: updatedProgress });

    if (isCorrect) {
      showToast('Correct answer! Keep up the momentum.', 'success');
    } else {
      showToast('Incorrect. Review the step-by-step logic, or click "New Variation" to practice another!', 'info');
    }
  };

  const clearAptitudeAnswer = (questionId) => {
    setAptitudeProgress((prev) => {
      const next = { ...prev };
      delete next[questionId];
      syncCloudProgress({ aptitudeProgress: next });
      return next;
    });
    showToast('Question reset. Try answering again!', 'info');
  };

  // Replace a question with a brand new procedural variation on the same topic
  const replaceWithNewVariation = (questionId) => {
    const currentQuestion = aptitudeQuestions.find((q) => q.id === questionId);
    const category = currentQuestion?.category || 'Quantitative';
    const topic = currentQuestion?.topic || 'All';
    const newQ = generateDynamicQuestion(category, topic);

    setAptitudeQuestions((prev) => {
      const next = prev.map((q) => (q.id === questionId ? newQ : q));
      return next;
    });

    // Clear progress for the old question
    setAptitudeProgress((prev) => {
      const next = { ...prev };
      delete next[questionId];
      syncCloudProgress({ aptitudeProgress: next });
      return next;
    });

    showToast(`Generated fresh ${topic} practice problem with randomized values!`, 'success');
    return newQ;
  };

  // Infinite question generator: adds new procedural questions to list
  const generateInfiniteQuestion = (category = 'All', topic = 'All') => {
    const newQ = generateDynamicQuestion(category, topic);
    setAptitudeQuestions((prev) => [newQ, ...prev]);
    showToast(`Added fresh question in ${newQ.category} (${newQ.topic})!`, 'success');
    return newQ;
  };

  const generateBatchQuestions = (count = 3, category = 'All') => {
    const newBatch = [];
    for (let i = 0; i < count; i++) {
      newBatch.push(generateDynamicQuestion(category, 'All'));
    }
    setAptitudeQuestions((prev) => [...newBatch, ...prev]);
    showToast(`Summoned ${count} new dynamic questions!`, 'success');
  };

  const markProblemSolved = (problemId, code, language) => {
    let nextSolved = solvedProblems;
    let nextTotal = userProfile.totalQuestionsSolved;

    if (!solvedProblems.includes(problemId)) {
      nextSolved = [...solvedProblems, problemId];
      nextTotal = (userProfile.totalQuestionsSolved || 0) + 1;
      setSolvedProblems(nextSolved);
      setUserProfile((prev) => ({
        ...prev,
        totalQuestionsSolved: nextTotal,
      }));
    }

    const updatedCodeMap = {
      ...savedCodeMap,
      [problemId]: { code, language, status: 'Solved' },
    };

    setSavedCodeMap(updatedCodeMap);
    syncCloudProgress({
      solvedProblems: nextSolved,
      savedCodeMap: updatedCodeMap,
      totalQuestionsSolved: nextTotal,
    });

    showToast('Problem accepted! Added to your solved list.', 'success');
  };

  const recordCodeSubmission = (problemId, submission) => {
    const existing = submissionsMap[problemId] || [];
    const newEntry = {
      id: `sub-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric' }),
      ...submission,
    };
    const nextMap = {
      ...submissionsMap,
      [problemId]: [newEntry, ...existing],
    };
    setSubmissionsMap(nextMap);
    syncCloudProgress({ submissionsMap: nextMap });
  };

  const resetProblemCode = (problemId) => {
    setSavedCodeMap((prev) => {
      const next = { ...prev };
      delete next[problemId];
      return next;
    });
    showToast('Code reset to default starter template.', 'info');
  };

  const recordTestSubmission = (result) => {
    const newResult = {
      ...result,
      id: `res-${Date.now()}`,
      date: 'Just now',
    };

    const nextTests = [newResult, ...testResults];
    const nextCompleted = (userProfile.totalTestsCompleted || 0) + 1;

    setTestResults(nextTests);
    setUserProfile((prev) => ({
      ...prev,
      totalTestsCompleted: nextCompleted,
    }));

    syncCloudProgress({
      testResults: nextTests,
      totalTestsCompleted: nextCompleted,
    });

    showToast(`Test submitted! Score: ${result.score} / ${result.total}`, 'success');
  };

  const recordSubjectQuizScore = (subjectKey, score, total) => {
    const updatedQuizzes = {
      ...subjectQuizRecords,
      [subjectKey]: { score, total, date: new Date().toISOString() },
    };

    setSubjectQuizRecords(updatedQuizzes);
    syncCloudProgress({ subjectQuizRecords: updatedQuizzes });

    showToast(`${CORE_CS_SUBJECTS[subjectKey]?.shortName || 'Quiz'} score recorded: ${score}/${total}`, 'success');
  };

  // Performance Analysis
  const performanceStats = useMemo(() => {
    const totalAptitudeAttempted = Object.keys(aptitudeProgress).length;
    const correctAptitude = Object.values(aptitudeProgress).filter((a) => a.isCorrect).length;
    const aptitudeAccuracy = totalAptitudeAttempted > 0 ? Math.round((correctAptitude / totalAptitudeAttempted) * 100) : 78;

    // Breakdown by aptitude category
    const getCatAccuracy = (category, fallback) => {
      const qIds = aptitudeQuestions.filter((q) => q.category === category).map((q) => q.id);
      const attempts = qIds.filter((id) => aptitudeProgress[id] !== undefined);
      if (attempts.length === 0) return fallback;
      const correct = attempts.filter((id) => aptitudeProgress[id]?.isCorrect).length;
      return Math.round((correct / attempts.length) * 100);
    };

    const quantAccuracy = getCatAccuracy('Quantitative', 75);
    const logicalAccuracy = getCatAccuracy('Logical Reasoning', 85);
    const verbalAccuracy = getCatAccuracy('Verbal Ability', 80);

    const totalDsaSolved = solvedProblems.length;
    const dsaPercentage = Math.round((totalDsaSolved / Math.max(1, DSA_PROBLEMS.length)) * 100);

    // Core CS accuracy
    const quizEntries = Object.values(subjectQuizRecords);
    let coreCsAccuracy = 82;
    if (quizEntries.length > 0) {
      const totalScore = quizEntries.reduce((acc, q) => acc + (q.score || 0), 0);
      const totalPossible = quizEntries.reduce((acc, q) => acc + (q.total || 0), 0);
      if (totalPossible > 0) {
        coreCsAccuracy = Math.round((totalScore / totalPossible) * 100);
      }
    }

    const testScores = testResults.map((t) => t.percentage);
    const avgTestScore = testScores.length > 0
      ? Math.round(testScores.reduce((a, b) => a + b, 0) / testScores.length)
      : Math.round((quantAccuracy + logicalAccuracy + verbalAccuracy + coreCsAccuracy) / 4);

    return {
      totalAptitudeAttempted,
      aptitudeAccuracy,
      quantAccuracy,
      logicalAccuracy,
      verbalAccuracy,
      totalDsaSolved,
      dsaPercentage,
      coreCsAccuracy,
      avgTestScore,
      currentStreak: userProfile.currentStreak || 8,
    };
  }, [aptitudeProgress, solvedProblems, testResults, userProfile, subjectQuizRecords]);

  return (
    <PlacementContext.Provider
      value={{
        userProfile,
        updateProfile,
        authToken,
        isAuthenticated: !!authToken,
        isAuthModalOpen,
        setIsAuthModalOpen,
        login,
        register,
        loginDemoUser,
        logout,
        aptitudeQuestions,
        replaceWithNewVariation,
        generateInfiniteQuestion,
        generateBatchQuestions,
        aptitudeProgress,
        recordAptitudeAnswer,
        clearAptitudeAnswer,
        dsaProblems: DSA_PROBLEMS,
        solvedProblems,
        savedCodeMap,
        markProblemSolved,
        submissionsMap,
        recordCodeSubmission,
        resetProblemCode,
        coreSubjects: CORE_CS_SUBJECTS,
        subjectQuizRecords,
        recordSubjectQuizScore,
        companyTracks: COMPANY_TRACKS,
        mockTests: TIMED_MOCK_TESTS,
        testResults,
        recordTestSubmission,
        alumniDirectory: ALUMNI_DIRECTORY,
        performanceStats,
        activeCodeProblem,
        setActiveCodeProblem,
        activeTimedTest,
        setActiveTimedTest,
        isProfileModalOpen,
        setIsProfileModalOpen,
        activeAlumnus,
        setActiveAlumnus,
        toasts,
        showToast,
      }}
    >
      {children}
    </PlacementContext.Provider>
  );
}

export function usePlacement() {
  const context = useContext(PlacementContext);
  if (!context) {
    throw new Error('usePlacement must be used within PlacementProvider');
  }
  return context;
}
