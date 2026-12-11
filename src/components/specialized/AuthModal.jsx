import React, { useState } from 'react';
import { usePlacement } from '../../context/PlacementContext';
import { X, LogIn, UserPlus, Check, Sparkles, AlertCircle } from 'lucide-react';

export function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, login, register } = usePlacement();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026 Batch');
  const [branch, setBranch] = useState('Computer Science & Engineering');
  const [targetCompanies, setTargetCompanies] = useState(['TCS', 'Infosys', 'Amazon']);

  if (!isAuthModalOpen) return null;

  const availableCompanies = [
    'TCS',
    'Infosys',
    'Wipro',
    'Amazon',
    'Accenture',
    'Cognizant',
    'Microsoft',
    'Google',
  ];

  const handleCompanyToggle = (comp) => {
    setTargetCompanies((prev) =>
      prev.includes(comp) ? prev.filter((c) => c !== comp) : [...prev, comp]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await login(email, password);
        if (res.success) {
          setIsAuthModalOpen(false);
        } else {
          setErrorMsg(res.message || 'Login failed. Please check your credentials.');
        }
      } else {
        const res = await register({
          name,
          email,
          password,
          college,
          graduationYear,
          branch,
          targetCompanies,
        });
        if (res.success) {
          setIsAuthModalOpen(false);
        } else {
          setErrorMsg(res.message || 'Registration failed. Please check your inputs.');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await login('demo@placementos.dev', 'demo123456');
      if (res.success) {
        setIsAuthModalOpen(false);
      } else {
        setErrorMsg(res.message || 'Demo login failed');
      }
    } catch (err) {
      setErrorMsg('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85">
      <div className="relative w-full max-w-lg bg-[#0c0d14] border border-white/[0.08] rounded-3xl p-7 sm:p-8 shadow-2xl z-10 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/[0.08] shrink-0">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">
              {mode === 'login' ? 'Sign In to PlacementOS' : 'Create Student Account'}
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              {mode === 'login'
                ? 'Access your practice progress, streak, and mock test scores.'
                : 'Set up your college profile and start your placement preparation journey.'}
            </p>
          </div>
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white/[0.03] border border-white/5 my-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Create New Account
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2 shrink-0">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 pr-1">
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                required
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., you@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
              required
              minLength={6}
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">College Name</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g., Your College Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">Graduation Year</label>
                  <select
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
                  >
                    <option value="2025 Batch">2025 Batch</option>
                    <option value="2026 Batch">2026 Batch</option>
                    <option value="2027 Batch">2027 Batch</option>
                    <option value="2028 Batch">2028 Batch</option>
                    <option value="2029 Batch">2029 Batch</option>
                    <option value="2030 Batch">2030 Batch</option>
                    <option value="Off-Campus Professional">Off-Campus Candidate</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-300">Branch / Stream</label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="e.g., Computer Science & Engineering"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                  required
                />
              </div>

              {/* Target Companies */}
              <div className="space-y-2 pt-1">
                <label className="text-xs font-semibold text-zinc-300 block">
                  Target Recruiters:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {availableCompanies.map((comp) => {
                    const isSelected = targetCompanies.includes(comp);
                    return (
                      <button
                        type="button"
                        key={comp}
                        onClick={() => handleCompanyToggle(comp)}
                        className={`px-3 py-1 rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1 ${
                          isSelected
                            ? 'bg-red-600 text-white font-semibold'
                            : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/5'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                        <span>{comp}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Submit Button */}
          <div className="pt-4 space-y-2.5">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-red-600/30 transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : mode === 'login' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account & Start Preparing</span>
                </>
              )}
            </button>

            {mode === 'login' && (
              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={loading}
                className="w-full py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white text-xs font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-red-400" />
                <span>1-Click Demo Account (demo@placementos.dev)</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default AuthModal;
