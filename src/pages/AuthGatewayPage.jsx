import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { usePlacement } from '../context/PlacementContext';
import {
  LogIn,
  UserPlus,
  Sparkles,
  AlertCircle,
  Building2,
  GraduationCap,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { InteractiveWavesBackground } from '../components/canvas/InteractiveWavesBackground';
import {
  APK_DOWNLOAD_PATH,
  APK_FILE_NAME,
  isRunningInAndroidApp,
} from '../utils/appDownload';

export function AuthGatewayPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login, register, loginDemoUser } = usePlacement();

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
  const [targetCompanies, setTargetCompanies] = useState(['TCS', 'Infosys', 'Amazon', 'Wipro']);

  // If already authenticated, redirect straight to workspace
  if (isAuthenticated) {
    return <Navigate to="/workspace" replace />;
  }

  const availableCompanies = [
    'TCS',
    'Infosys',
    'Amazon',
    'Wipro',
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

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await login(email, password);
        if (res.success) {
          navigate('/workspace');
        } else {
          setErrorMsg(res.message || 'Login failed. Please check your credentials.');
        }
      } else {
        const res = await register({
          name: name || 'Student',
          email,
          password,
          college: college || 'Your College Name',
          graduationYear,
          branch,
          targetCompanies,
        });
        if (res.success) {
          navigate('/workspace');
        } else {
          setErrorMsg(res.message || 'Registration failed. Please check your inputs.');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Server error. Operating in offline fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await loginDemoUser();
      if (res.success) {
        navigate('/workspace');
      } else {
        setErrorMsg('Could not initialize demo session.');
      }
    } catch (err) {
      setErrorMsg('Network error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#06070a] text-zinc-100 flex flex-col justify-center items-center p-3.5 sm:p-8 relative selection:bg-red-600/30 selection:text-white font-sans overflow-x-hidden overflow-y-auto">
      {/* Interactive Waves Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <InteractiveWavesBackground
          lineColor="rgba(239, 68, 68, 0.12)"
          backgroundColor="transparent"
          waveSpeedX={0.012}
          waveSpeedY={0.005}
          waveAmpX={30}
          waveAmpY={15}
          friction={0.925}
          tension={0.007}
          maxCursorMove={120}
          xGap={14}
          yGap={36}
          showCursorDot={false}
        />
      </div>

      {/* Atmospheric Lighting Scrim */}
      <div
        className="pointer-events-none fixed -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[500px] opacity-30 blur-[130px] rounded-full z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.4), rgba(225, 29, 72, 0.15), transparent 70%)',
        }}
      />

      {/* Centered Cupertino Glass Card */}
      <div className="relative z-10 w-full max-w-lg bg-[#0c0d14]/90 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-5 sm:p-8 shadow-2xl space-y-4 sm:space-y-5 my-2">
        {/* Brand Header */}
        <div className="text-center space-y-1.5 sm:space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-300 text-[10px] sm:text-[11px] font-mono">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>IIIT Naya Raipur Placement Portal</span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Placement<span className="text-red-500">OS</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm font-sans max-w-sm mx-auto">
            {mode === 'login'
              ? 'Sign in to access your interview workspace, DSA arena, and cloud assessments.'
              : 'Create your candidate profile to start tracking your campus placement preparation.'}
          </p>
        </div>

        {/* Mode Segmented Control */}
        <div className="grid grid-cols-2 p-1.5 rounded-2xl bg-[#141620] border border-white/5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              mode === 'login'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              mode === 'register'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Create Account</span>
          </button>
        </div>

        {/* Error Alert Banner */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 font-sans animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Your Name"
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500"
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
              placeholder={mode === 'login' ? 'e.g., demo@placementos.dev' : 'you@example.com'}
              className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500"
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
              className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-red-500"
              required
              minLength={6}
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">College / University</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Your College Name"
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
                  </select>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <label className="text-xs font-semibold text-zinc-300">Target Companies</label>
                <div className="flex flex-wrap gap-1.5">
                  {availableCompanies.map((comp) => {
                    const isSelected = targetCompanies.includes(comp);
                    return (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => handleCompanyToggle(comp)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-red-500/20 text-red-300 border-red-500/40'
                            : 'bg-white/[0.04] text-zinc-400 border-white/5 hover:text-white'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {comp}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? (
              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <>
                <span>{mode === 'login' ? 'Sign In to Workspace' : 'Create Account & Enter'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center py-0.5">
          <div className="absolute inset-0 flex items-center">
            <div className="border-t border-white/10 w-full" />
          </div>
          <span className="bg-[#0c0d14] px-3 text-[11px] font-mono text-zinc-500 uppercase tracking-wider relative">
            Quick Access
          </span>
        </div>

        {/* One-Click Demo Access */}
        <button
          type="button"
          onClick={handleQuickDemo}
          disabled={loading}
          className="w-full py-2.5 sm:py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-zinc-200 hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer group"
        >
          <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform shrink-0" />
          <span className="truncate">Continue with Demo Student</span>
        </button>

        {/* Android App Download CTA - visible on both phone & desktop browsers */}
        {!isRunningInAndroidApp() && (
          <a
            href={APK_DOWNLOAD_PATH}
            download={APK_FILE_NAME}
            className="w-full py-2.5 px-4 rounded-xl bg-red-600/15 hover:bg-red-600 border border-red-500/35 hover:border-transparent text-xs font-semibold text-red-200 hover:text-white flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Download PlacementOS APK</span>
          </a>
        )}

        {/* Security & Cloud Badge */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-zinc-500 font-mono">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            MongoDB Atlas Synced
          </span>
          <span className="hidden sm:inline">•</span>
          <span>JWT Secure Session</span>
        </div>
      </div>
    </div>
  );
}

export default AuthGatewayPage;
