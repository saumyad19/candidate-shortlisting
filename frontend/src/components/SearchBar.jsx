import React from 'react';
import { Search, Filter, X } from 'lucide-react';

export function SearchBar({ search, onSearch, skillFilter, onSkillFilter, total }) {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <div className="relative flex-1">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="dark-input w-full pl-9 pr-8 py-2.5 rounded-xl text-sm"
        />
        {search && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
          >
            <X size={13} />
          </button>
        )}
      </div>
      <div className="relative sm:w-48">
        <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={skillFilter}
          onChange={(e) => onSkillFilter(e.target.value)}
          placeholder="Filter by skill..."
          className="dark-input w-full pl-9 pr-8 py-2.5 rounded-xl text-sm"
        />
        {skillFilter && (
          <button
            onClick={() => onSkillFilter('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
          >
            <X size={13} />
          </button>
        )}
      </div>
      <div className="text-xs text-slate-500 font-mono whitespace-nowrap self-center">
        {total} candidate{total !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
