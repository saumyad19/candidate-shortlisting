import React from 'react';
import { User, Mail, Briefcase, Trash2, Star } from 'lucide-react';
import { candidateAPI } from '../utils/api';

function ProgressBar({ value, color = 'blue' }) {
  const colors = {
    blue: 'from-sky-500 to-sky-400',
    green: 'from-emerald-500 to-emerald-400',
    amber: 'from-amber-500 to-amber-400',
    red: 'from-rose-500 to-rose-400',
  };

  const getColor = (score) => {
    if (score >= 80) return 'green';
    if (score >= 60) return 'blue';
    if (score >= 40) return 'amber';
    return 'red';
  };

  const c = getColor(value);

  return (
    <div className="progress-track w-full">
      <div
        className={`progress-fill bg-gradient-to-r ${colors[c]}`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}

function ScoreRing({ score }) {
  const getColor = (s) => {
    if (s >= 80) return '#34d399';
    if (s >= 60) return '#38bdf8';
    if (s >= 40) return '#fbbf24';
    return '#fb7185';
  };
  const color = getColor(score);
  const r = 20;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;

  return (
    <div className="relative w-14 h-14 flex-shrink-0">
      <svg width="56" height="56" viewBox="0 0 56 56">
        <circle cx="28" cy="28" r={r} stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="none" />
        <circle
          cx="28"
          cy="28"
          r={r}
          stroke={color}
          strokeWidth="4"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 28 28)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold font-mono" style={{ color }}>
          {score}%
        </span>
      </div>
    </div>
  );
}

export function CandidateCard({ candidate, matchData, isBest, rank, onDelete, onError }) {
  const handleDelete = async () => {
    if (!window.confirm(`Delete ${candidate.name}?`)) return;
    try {
      await candidateAPI.delete(candidate._id);
      onDelete(candidate._id);
    } catch (err) {
      onError(err.message);
    }
  };

  const showMatch = matchData !== undefined;

  return (
    <div
      className={`glass-card rounded-2xl p-5 animate-fade-in relative overflow-hidden ${
        isBest ? 'border-emerald-500/30 glow-green' : ''
      }`}
    >
      {/* Best candidate banner */}
      {isBest && (
        <div className="absolute top-0 right-0">
          <div className="bg-emerald-500 text-obsidian-950 text-xs font-bold px-3 py-1 rounded-bl-xl flex items-center gap-1">
            <Star size={10} fill="currentColor" />
            BEST MATCH
          </div>
        </div>
      )}

      {/* Rank badge */}
      {rank !== undefined && (
        <div
          className="absolute top-4 left-4 rank-badge text-slate-900 font-bold"
          style={{
            background: rank === 1 ? '#fbbf24' : rank === 2 ? '#94a3b8' : rank === 3 ? '#c2885c' : 'rgba(56,189,248,0.2)',
            color: rank <= 3 ? '#080b14' : '#38bdf8',
          }}
        >
          #{rank}
        </div>
      )}

      <div className={`flex items-start gap-4 ${rank !== undefined ? 'pl-8' : ''}`}>
        {/* Avatar */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-bold text-sky-400">
            {candidate.name.charAt(0).toUpperCase()}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-slate-100 truncate">{candidate.name}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <Mail size={11} className="text-slate-500" />
                <span className="text-xs text-slate-500 truncate">{candidate.email}</span>
              </div>
            </div>
            {showMatch && <ScoreRing score={matchData.matchScore} />}
          </div>

          <div className="flex items-center gap-1.5 mt-2">
            <Briefcase size={11} className="text-slate-500" />
            <span className="text-xs text-slate-400">
              {candidate.experience} {candidate.experience === 1 ? 'year' : 'years'} experience
            </span>
          </div>

          {candidate.summary && (
            <p className="text-xs text-slate-500 mt-1.5 line-clamp-1">{candidate.summary}</p>
          )}

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {candidate.skills.slice(0, 6).map((skill) => {
              const isMatched = matchData?.matchedSkills?.some(
                (ms) => ms.toLowerCase() === skill.toLowerCase() ||
                         skill.toLowerCase().includes(ms.toLowerCase()) ||
                         ms.toLowerCase().includes(skill.toLowerCase())
              );
              return (
                <span
                  key={skill}
                  className={`skill-tag ${showMatch ? (isMatched ? 'skill-tag-green' : 'skill-tag-red') : 'skill-tag-blue'}`}
                >
                  {skill}
                </span>
              );
            })}
            {candidate.skills.length > 6 && (
              <span className="skill-tag skill-tag-blue">+{candidate.skills.length - 6}</span>
            )}
          </div>

          {/* Match breakdown */}
          {showMatch && (
            <div className="mt-4 space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Skill Match</span>
                  <span className="font-mono text-slate-300">{matchData.skillMatchPercent}%</span>
                </div>
                <ProgressBar value={matchData.skillMatchPercent} />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Experience</span>
                  <span className={`font-mono text-xs ${matchData.experienceMet ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {matchData.experienceMet ? '✓ Met' : `${matchData.experienceScore}%`}
                  </span>
                </div>
                <ProgressBar value={matchData.experienceScore} />
              </div>
              {matchData.missingSkills?.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs text-slate-500 mb-1.5">Missing skills:</p>
                  <div className="flex flex-wrap gap-1">
                    {matchData.missingSkills.map((s) => (
                      <span key={s} className="skill-tag skill-tag-red">{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="absolute bottom-4 right-4 text-slate-600 hover:text-rose-400 transition-colors"
        title="Delete candidate"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
