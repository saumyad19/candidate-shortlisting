import React, { useState } from 'react';
import { Search, Cpu, Zap } from 'lucide-react';
import { matchAPI, aiAPI } from '../utils/api';
import { Spinner } from './Spinner';

const initialForm = {
  jobTitle: '',
  requiredSkills: '',
  minExperience: '',
  jobDescription: '',
};

export function JobRequirementsForm({ onMatchResults, onAIResults, onError }) {
  const [form, setForm] = useState(initialForm);
  const [matchLoading, setMatchLoading] = useState(false);
  const [aiLoading, setAILoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.requiredSkills.trim()) errs.requiredSkills = 'Required skills cannot be empty';
    if (form.minExperience !== '' && isNaN(Number(form.minExperience)))
      errs.minExperience = 'Must be a number';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setMatchLoading(true);
    try {
      const result = await matchAPI.match({
        requiredSkills: form.requiredSkills,
        minExperience: form.minExperience || 0,
      });
      onMatchResults(result);
    } catch (err) {
      onError(err.message);
    } finally {
      setMatchLoading(false);
    }
  };

  const handleAI = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setAILoading(true);
    try {
      const result = await aiAPI.shortlist({
        jobTitle: form.jobTitle,
        requiredSkills: form.requiredSkills,
        minExperience: form.minExperience || 0,
        jobDescription: form.jobDescription,
      });
      onAIResults(result);
    } catch (err) {
      onError(err.message);
    } finally {
      setAILoading(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
          <Search size={18} className="text-violet-400" />
        </div>
        <div>
          <h2 className="font-semibold text-slate-100">Job Requirements</h2>
          <p className="text-xs text-slate-500">Define the role to find best candidates</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
              Job Title
            </label>
            <input
              type="text"
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
              placeholder="e.g. Senior Backend Engineer"
              className="dark-input w-full rounded-lg px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
              Min. Experience (years)
            </label>
            <input
              type="number"
              name="minExperience"
              value={form.minExperience}
              onChange={handleChange}
              placeholder="e.g. 3"
              min="0"
              className={`dark-input w-full rounded-lg px-3 py-2.5 text-sm ${errors.minExperience ? 'border-rose-500/50' : ''}`}
            />
            {errors.minExperience && (
              <p className="text-xs text-rose-400 mt-1">{errors.minExperience}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
            Required Skills <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            name="requiredSkills"
            value={form.requiredSkills}
            onChange={handleChange}
            placeholder="React, TypeScript, Node.js, REST API..."
            className={`dark-input w-full rounded-lg px-3 py-2.5 text-sm ${errors.requiredSkills ? 'border-rose-500/50' : ''}`}
          />
          {errors.requiredSkills && (
            <p className="text-xs text-rose-400 mt-1">{errors.requiredSkills}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
            Job Description (for AI)
          </label>
          <textarea
            name="jobDescription"
            value={form.jobDescription}
            onChange={handleChange}
            rows={3}
            placeholder="Describe the role, responsibilities, and requirements..."
            className="dark-input w-full rounded-lg px-3 py-2.5 text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={handleMatch}
            disabled={matchLoading || aiLoading}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold
              bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:bg-sky-500/20 hover:border-sky-500/40
              transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {matchLoading ? <Spinner size={15} color="#38bdf8" /> : <Cpu size={15} />}
            {matchLoading ? 'Matching...' : 'Smart Match'}
          </button>

          <button
            onClick={handleAI}
            disabled={matchLoading || aiLoading}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold
              bg-violet-500/10 border border-violet-500/20 text-violet-400 hover:bg-violet-500/20 hover:border-violet-500/40
              transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {aiLoading ? <Spinner size={15} color="#a78bfa" /> : <Zap size={15} />}
            {aiLoading ? 'AI Thinking...' : 'AI Shortlist'}
          </button>
        </div>
      </div>
    </div>
  );
}
