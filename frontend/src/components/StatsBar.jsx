import React from 'react';
import { Users, TrendingUp, Award, Layers } from 'lucide-react';

export function StatsBar({ stats }) {
  const items = [
    { icon: <Users size={16} />, label: 'Total Candidates', value: stats.total, color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/20' },
    { icon: <Layers size={16} />, label: 'Unique Skills', value: stats.uniqueSkills, color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
    { icon: <TrendingUp size={16} />, label: 'Avg. Experience', value: `${stats.avgExp}y`, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    { icon: <Award size={16} />, label: 'Matches Run', value: stats.matchesRun, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {items.map((item) => (
        <div key={item.label} className={`glass-card rounded-xl p-4 border ${item.bg}`}>
          <div className={`${item.color} mb-2`}>{item.icon}</div>
          <div className={`text-xl font-bold font-mono ${item.color}`}>{item.value}</div>
          <div className="text-xs text-slate-500 mt-0.5">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
