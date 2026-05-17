import React from 'react';
import { Sparkles, Trophy, CheckCircle, XCircle, Bot } from 'lucide-react';

function AiCandidateRow({ candidate, index }) {
  const rankColors = ['#fbbf24', '#94a3b8', '#c2885c'];
  const rankColor = rankColors[index] || 'rgba(56,189,248,0.5)';

  return (
    <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-violet-500/20 transition-colors">
      <div
        className="rank-badge flex-shrink-0 mt-0.5"
        style={{
          background: index < 3 ? rankColor : 'rgba(167,139,250,0.15)',
          color: index < 3 ? '#080b14' : '#a78bfa',
        }}
      >
        #{candidate.rank}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-semibold text-slate-100 text-sm">{candidate.name}</p>
            <p className="text-xs text-slate-500">{candidate.email}</p>
          </div>
          <div className="flex items-center gap-1 bg-violet-500/10 border border-violet-500/20 rounded-lg px-2 py-1">
            <Sparkles size={11} className="text-violet-400" />
            <span className="text-xs font-mono font-bold text-violet-300">{candidate.aiScore}%</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-2 leading-relaxed">{candidate.reason}</p>
      </div>
    </div>
  );
}

export function AIResultsPanel({ results }) {
  if (!results) return null;

  const { aiResult, model } = results;

  return (
    <div className="glass-card rounded-2xl p-6 border-violet-500/20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-500/25 flex items-center justify-center">
          <Bot size={18} className="text-violet-400" />
        </div>
        <div className="flex-1">
          <h2 className="font-semibold text-slate-100">AI Analysis</h2>
          {model && <p className="text-xs text-slate-500 font-mono">{model}</p>}
        </div>
      </div>

      {/* Top recommendation */}
      {aiResult?.topRecommendation && (
        <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Trophy size={14} className="text-emerald-400" />
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Top Recommendation</span>
          </div>
          <p className="font-bold text-emerald-300">{aiResult.topRecommendation}</p>
        </div>
      )}

      {/* Summary */}
      {aiResult?.summary && (
        <div className="mb-5 p-4 rounded-xl bg-violet-500/5 border border-violet-500/10">
          <p className="text-sm text-slate-300 leading-relaxed">{aiResult.summary}</p>
        </div>
      )}

      {/* Shortlisted */}
      {aiResult?.shortlisted?.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={14} className="text-emerald-400" />
            <h3 className="text-sm font-semibold text-slate-200">Shortlisted Candidates</h3>
            <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">
              {aiResult.shortlisted.length}
            </span>
          </div>
          <div className="space-y-2">
            {aiResult.shortlisted.map((c, i) => (
              <AiCandidateRow key={c.email || i} candidate={c} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Not selected */}
      {aiResult?.notSelected?.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <XCircle size={14} className="text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-400">Not Selected</h3>
          </div>
          <div className="space-y-1.5">
            {aiResult.notSelected.map((c, i) => (
              <div key={c.email || i} className="flex items-start gap-2 p-2.5 rounded-lg bg-white/[0.01] border border-white/[0.03]">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 flex-shrink-0" />
                <div>
                  <span className="text-sm text-slate-400 font-medium">{c.name}</span>
                  <span className="text-xs text-slate-600 mx-2">—</span>
                  <span className="text-xs text-slate-500">{c.reason}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
