import React, { useState, useEffect, useCallback } from 'react';
import { Brain, Users, Zap, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { candidateAPI } from './utils/api';
import { useToast } from './hooks/useToast';
import { ToastContainer } from './components/Toast';
import { AddCandidateForm } from './components/AddCandidateForm';
import { CandidateCard } from './components/CandidateCard';
import { JobRequirementsForm } from './components/JobRequirementsForm';
import { AIResultsPanel } from './components/AIResultsPanel';
import { SearchBar } from './components/SearchBar';
import { StatsBar } from './components/StatsBar';
import { PageLoader } from './components/Spinner';

const TABS = ['All Candidates', 'Match Results', 'AI Analysis'];

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [matchResults, setMatchResults] = useState(null);
  const [aiResults, setAIResults] = useState(null);
  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [matchesRun, setMatchesRun] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showJobForm, setShowJobForm] = useState(true);

  const { toasts, addToast, removeToast } = useToast();

  const fetchCandidates = useCallback(async () => {
    try {
      const res = await candidateAPI.getAll({ search, skill: skillFilter });
      setCandidates(res.data || []);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search, skillFilter]);

  useEffect(() => {
    const t = setTimeout(fetchCandidates, 300);
    return () => clearTimeout(t);
  }, [fetchCandidates]);

  // Stats
  const allSkills = [...new Set(candidates.flatMap((c) => c.skills))];
  const avgExp = candidates.length
    ? (candidates.reduce((s, c) => s + c.experience, 0) / candidates.length).toFixed(1)
    : 0;
  const stats = {
    total: candidates.length,
    uniqueSkills: allSkills.length,
    avgExp,
    matchesRun,
  };

  const handleCandidateAdded = (msg) => {
    addToast(msg, 'success');
    fetchCandidates();
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    setCandidates((prev) => prev.filter((c) => c._id !== id));
    addToast('Candidate removed', 'info');
  };

  const handleMatchResults = (results) => {
    setMatchResults(results);
    setMatchesRun((n) => n + 1);
    setActiveTab(1);
    addToast(`Matched ${results.count} candidates`, 'success');
  };

  const handleAIResults = (results) => {
    setAIResults(results);
    setActiveTab(2);
    addToast('AI analysis complete!', 'success');
  };

  const handleError = (msg) => addToast(msg, 'error');

  const clearResults = () => {
    setMatchResults(null);
    setAIResults(null);
    setActiveTab(0);
  };

  // Candidates to show based on active tab
  const displayCandidates =
    activeTab === 1 && matchResults
      ? matchResults.data
      : candidates;

  return (
    <div className="min-h-screen grid-bg">
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-500/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-violet-500/5 blur-3xl" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-obsidian-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-violet-500 flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-100 tracking-tight">TalentAI</span>
            <span className="hidden sm:block text-xs text-slate-600 font-mono bg-white/5 px-2 py-0.5 rounded-full">
              v1.0
            </span>
          </div>
          <div className="flex items-center gap-2">
            {(matchResults || aiResults) && (
              <button
                onClick={clearResults}
                className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
              >
                <RotateCcw size={12} />
                Reset
              </button>
            )}
            <button
              onClick={() => setShowAddForm((v) => !v)}
              className="btn-primary px-4 py-1.5 rounded-lg text-sm flex items-center gap-1.5"
            >
              <Users size={14} />
              <span className="hidden sm:inline">Add Candidate</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 relative">
        {/* Hero */}
        <div className="text-center py-4 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2">
            Candidate Shortlisting{' '}
            <span className="gradient-text">with AI</span>
          </h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            Intelligently match, rank, and shortlist candidates using smart algorithms and AI-powered analysis.
          </p>
        </div>

        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Add Candidate Form (collapsible) */}
        {showAddForm && (
          <div className="animate-fade-in">
            <AddCandidateForm onSuccess={handleCandidateAdded} onError={handleError} />
          </div>
        )}

        {/* Job Requirements */}
        <div>
          <button
            onClick={() => setShowJobForm((v) => !v)}
            className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-3 font-mono"
          >
            {showJobForm ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            {showJobForm ? 'Hide' : 'Show'} Job Requirements
          </button>
          {showJobForm && (
            <div className="animate-fade-in">
              <JobRequirementsForm
                onMatchResults={handleMatchResults}
                onAIResults={handleAIResults}
                onError={handleError}
              />
            </div>
          )}
        </div>

        {/* AI Results */}
        {activeTab === 2 && aiResults && (
          <div className="animate-fade-in">
            <AIResultsPanel results={aiResults} />
          </div>
        )}

        {/* Tabs */}
        <div className="border-b border-white/[0.06]">
          <div className="flex gap-0">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2.5 text-sm font-medium transition-all flex items-center gap-2 ${
                  activeTab === i ? 'tab-active' : 'tab-inactive hover:text-slate-300'
                }`}
              >
                {tab}
                {i === 1 && matchResults && (
                  <span className="text-xs font-mono bg-sky-500/20 text-sky-400 px-1.5 py-0.5 rounded-full">
                    {matchResults.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Search bar (only for all candidates tab) */}
        {activeTab === 0 && (
          <SearchBar
            search={search}
            onSearch={setSearch}
            skillFilter={skillFilter}
            onSkillFilter={setSkillFilter}
            total={candidates.length}
          />
        )}

        {/* Match info bar */}
        {activeTab === 1 && matchResults && (
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-sky-500/5 border border-sky-500/15">
            <div className="flex items-center gap-2">
              <Zap size={14} className="text-sky-400" />
              <span className="text-sm text-slate-300 font-medium">Match Results</span>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="skill-tag skill-tag-blue">
                Skills: {matchResults.jobRequirements?.requiredSkills?.join(', ')}
              </span>
              <span className="skill-tag skill-tag-blue">
                Min Exp: {matchResults.jobRequirements?.minExperience}y
              </span>
            </div>
          </div>
        )}

        {/* Candidates Grid */}
        {loading ? (
          <PageLoader />
        ) : displayCandidates.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-slate-600" />
            </div>
            <p className="text-slate-500">
              {activeTab === 1
                ? 'Run a match to see results here'
                : 'No candidates yet. Add your first candidate!'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
            {displayCandidates.map((candidate, i) => {
              const matchData =
                activeTab === 1
                  ? {
                      matchScore: candidate.matchScore,
                      skillMatchPercent: candidate.skillMatchPercent,
                      experienceScore: candidate.experienceScore,
                      matchedSkills: candidate.matchedSkills,
                      missingSkills: candidate.missingSkills,
                      experienceMet: candidate.experienceMet,
                    }
                  : undefined;

              const isBest = activeTab === 1 && i === 0 && candidate.matchScore > 0;

              return (
                <CandidateCard
                  key={candidate._id}
                  candidate={candidate}
                  matchData={matchData}
                  isBest={isBest}
                  rank={activeTab === 1 ? i + 1 : undefined}
                  onDelete={handleDelete}
                  onError={handleError}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] mt-12 py-6">
        <p className="text-center text-xs text-slate-700 font-mono">
          TalentAI — Candidate Shortlisting System
        </p>
      </footer>
    </div>
  );
}
