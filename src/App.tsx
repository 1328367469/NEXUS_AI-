import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { api, User } from './lib/api';

import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import KnowledgeBase from './views/KnowledgeBase';
import SemanticSearch from './views/SemanticSearch';
import ResumePerspective from './views/ResumePerspective';
import JDMatcher from './views/JDMatcher';
import CareerPlanner from './views/CareerPlanner';
import InterviewEngine from './views/InterviewEngine';
import ReportGen from './views/ReportGen';
import QuestionBank from './views/QuestionBank';
import ResumeCloud from './views/ResumeCloud';
import Profile from './views/Profile';
import Login from './views/Login';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (api.getToken()) {
          const u = await api.getMe();
          setUser(u);
        }
      } catch (err) {
        console.error("Auth init failed", err);
        api.logout();
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const loginUser = (u: User) => setUser(u);
  const logoutUser = () => {
    api.logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#f8fafc]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium font-sans">正在初始化 Nexus 系统...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={loginUser} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout activePath="/"><Dashboard /></Layout>} />
        <Route path="/knowledge" element={<Layout activePath="/knowledge"><KnowledgeBase /></Layout>} />
        <Route path="/search" element={<Layout activePath="/search"><SemanticSearch /></Layout>} />
        <Route path="/talent/resume" element={<Layout activePath="/talent/resume"><ResumePerspective /></Layout>} />
        <Route path="/talent/matrix" element={<Layout activePath="/talent/matrix"><ResumeCloud /></Layout>} />
        <Route path="/talent/jd" element={<Layout activePath="/talent/jd"><JDMatcher /></Layout>} />
        <Route path="/talent/career" element={<Layout activePath="/talent/career"><CareerPlanner /></Layout>} />
        <Route path="/evaluation/interview" element={<Layout activePath="/evaluation/interview"><InterviewEngine /></Layout>} />
        <Route path="/evaluation/reports" element={<Layout activePath="/evaluation/reports"><ReportGen /></Layout>} />
        <Route path="/evaluation/bank" element={<Layout activePath="/evaluation/bank"><QuestionBank /></Layout>} />
        <Route path="/profile" element={<Layout activePath="/profile"><Profile /></Layout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
