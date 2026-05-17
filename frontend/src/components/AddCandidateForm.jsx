import React, { useState } from 'react';
import { UserPlus, X } from 'lucide-react';
import { candidateAPI } from '../utils/api';
import { Spinner } from './Spinner';

const initialForm = {
  name: '',
  email: '',
  skills: '',
  experience: '',
  summary: '',
};

export function AddCandidateForm({ onSuccess, onError }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.skills.trim()) errs.skills = 'At least one skill required';
    if (form.experience === '' || isNaN(form.experience)) errs.experience = 'Valid experience required';
    else if (Number(form.experience) < 0) errs.experience = 'Experience cannot be negative';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      await candidateAPI.create({
        ...form,
        experience: Number(form.experience),
      });
      setForm(initialForm);
      setErrors({});
      onSuccess('Candidate added successfully!');
    } catch (err) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, type = 'text', placeholder, required }) => (
    <div>
      <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
        {label} {required && <span className="text-rose-400">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`dark-input w-full rounded-lg px-3 py-2.5 text-sm ${
          errors[name] ? 'border-rose-500/50 bg-rose-500/5' : ''
        }`}
      />
      {errors[name] && (
        <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
          <X size={10} /> {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
          <UserPlus size={18} className="text-sky-400" />
        </div>
        <div>
          <h2 className="font-semibold text-slate-100">Add Candidate</h2>
          <p className="text-xs text-slate-500">Fill in candidate details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField label="Full Name" name="name" placeholder="Jane Doe" required />
          <InputField label="Email" name="email" type="email" placeholder="jane@example.com" required />
        </div>

        <InputField
          label="Skills"
          name="skills"
          placeholder="React, Node.js, MongoDB, Python..."
          required
        />
        <p className="text-xs text-slate-500 -mt-2">Separate skills with commas</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InputField
            label="Experience (years)"
            name="experience"
            type="number"
            placeholder="3"
            required
          />
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
              Summary
            </label>
            <input
              type="text"
              name="summary"
              value={form.summary}
              onChange={handleChange}
              placeholder="Brief bio (optional)"
              className="dark-input w-full rounded-lg px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full rounded-xl py-3 text-sm flex items-center justify-center gap-2 mt-2"
        >
          {loading ? (
            <>
              <Spinner size={16} color="#080b14" />
              Adding...
            </>
          ) : (
            <>
              <UserPlus size={16} />
              Add Candidate
            </>
          )}
        </button>
      </form>
    </div>
  );
}
