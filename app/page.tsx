'use client';

import { useState } from 'react';

export default function RetirementProjector() {
  const [form, setForm] = useState({
    currentSavings: '',
    monthlyContribution: '',
    employerMatch: '',
    annualIncome: '',
    currentAge: '',
    retirementAge: '',
    riskProfile: 'moderate',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate projection');
      setResult(data.result || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/20 mb-6">
            <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold mb-3">AI Retirement Savings Projector</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Project your retirement readiness across multiple scenarios. Get AI-driven catch-up suggestions and income replacement analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-emerald-400">Your Retirement Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Current Savings ($)</label>
                <input name="currentSavings" value={form.currentSavings} onChange={handleChange} required placeholder="e.g. 50000"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Monthly Contribution ($)</label>
                <input name="monthlyContribution" value={form.monthlyContribution} onChange={handleChange} required placeholder="e.g. 1000"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Employer Match (%)</label>
                <input name="employerMatch" value={form.employerMatch} onChange={handleChange} required placeholder="e.g. 50"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Annual Income ($)</label>
                <input name="annualIncome" value={form.annualIncome} onChange={handleChange} required placeholder="e.g. 80000"
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Current Age</label>
                  <input name="currentAge" value={form.currentAge} onChange={handleChange} required placeholder="e.g. 30"
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Retirement Age</label>
                  <input name="retirementAge" value={form.retirementAge} onChange={handleChange} required placeholder="e.g. 65"
                    className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Risk Profile</label>
                <select name="riskProfile" value={form.riskProfile} onChange={handleChange}
                  className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-emerald-500 focus:outline-none transition-colors">
                  <option value="conservative">Conservative</option>
                  <option value="moderate">Moderate</option>
                  <option value="aggressive">Aggressive</option>
                </select>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                    Projecting Retirement...
                  </>
                ) : '🚀 Project My Retirement'}
              </button>
            </form>
          </div>

          {/* Result */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-emerald-400">AI Retirement Analysis</h2>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400">{error}</div>}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-4">
                <svg className="animate-spin h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                <p className="text-lg">Analyzing your retirement trajectory...</p>
              </div>
            )}
            {!loading && !result && !error && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <svg className="w-16 h-16 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                <p className="text-lg text-center">Enter your details and click<br/><span className="text-emerald-400 font-medium">Project My Retirement</span></p>
              </div>
            )}
            {!loading && result && (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-gray-800/30 border border-gray-800 rounded-xl p-6">
          <p className="text-sm text-gray-500 text-center">
            💡 Projections are estimates for educational purposes. Consult a certified financial planner for personalized retirement advice.
          </p>
        </div>
      </div>
    </div>
  );
}
