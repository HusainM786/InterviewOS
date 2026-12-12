import React, { useState, useEffect, useRef } from 'react';
import { usePlacement } from '../../context/PlacementContext';
import {
  X,
  Play,
  Send,
  CheckCircle2,
  AlertCircle,
  Code2,
  Clock,
  Cpu,
  Check,
  AlertTriangle,
  RotateCcw,
  Copy,
  Terminal,
  BookOpen,
  History,
  Sparkles,
  HelpCircle,
  Layers,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { runSolution, executeCustomTestcase } from '../../utils/codeRunner';

export function CodeEditorModal() {
  const {
    activeCodeProblem,
    setActiveCodeProblem,
    markProblemSolved,
    savedCodeMap,
    submissionsMap,
    recordCodeSubmission,
    resetProblemCode,
  } = usePlacement();

  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [activeTab, setActiveTab] = useState('description'); // 'description' | 'editorial' | 'custom' | 'testcases' | 'output' | 'console' | 'submissions'
  const [mobilePane, setMobilePane] = useState('problem'); // 'problem' | 'editor'
  const [testOutput, setTestOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedSolution, setCopiedSolution] = useState(false);

  // Custom Testcase Sandbox States
  const [customInput, setCustomInput] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const [isCustomRunning, setIsCustomRunning] = useState(false);

  // Captured console / stdout logs
  const [consoleLogs, setConsoleLogs] = useState([]);

  // Scroll synchronization between textarea and line numbers
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  useEffect(() => {
    if (activeCodeProblem) {
      const saved = savedCodeMap[activeCodeProblem.id];
      if (saved && saved.code) {
        setCode(saved.code);
        setLanguage(saved.language || 'javascript');
      } else {
        const defaultCode =
          activeCodeProblem.starterCode?.javascript ||
          activeCodeProblem.starterCode?.python ||
          '';
        setCode(defaultCode);
        setLanguage('javascript');
      }
      setTestOutput(null);
      setCustomResult(null);
      setConsoleLogs([]);
      setActiveTab('description');

      // Initialize default custom input from first example
      const defaultEx = activeCodeProblem.examples?.[0]?.input || '';
      setCustomInput(defaultEx);
    }
  }, [activeCodeProblem, savedCodeMap]);

  if (!activeCodeProblem) return null;

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(activeCodeProblem.starterCode?.[newLang] || '');
  };

  const handleScroll = () => {
    if (textareaRef.current && lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  // Keyboard ergonomics: Tab inserts 2 spaces, Enter maintains/augments indentation
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      if (e.shiftKey) {
        // Dedent 2 spaces if available
        const before = code.substring(0, start);
        const after = code.substring(end);
        if (before.endsWith('  ')) {
          const newCode = before.slice(0, -2) + code.substring(start, end) + after;
          setCode(newCode);
          setTimeout(() => {
            textarea.selectionStart = textarea.selectionEnd = Math.max(0, start - 2);
          }, 0);
        }
      } else {
        // Indent 2 spaces
        const newCode = code.substring(0, start) + '  ' + code.substring(end);
        setCode(newCode);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 2;
        }, 0);
      }
    } else if (e.key === 'Enter') {
      const textarea = textareaRef.current;
      if (!textarea) return;
      const start = textarea.selectionStart;
      const linesBefore = code.substring(0, start).split('\n');
      const currentLine = linesBefore[linesBefore.length - 1] || '';
      const matchIndent = currentLine.match(/^\s*/);
      const indent = matchIndent ? matchIndent[0] : '';
      const extraIndent = /[{(:[]\s*$/.test(currentLine) ? '  ' : '';
      const fullIndent = indent + extraIndent;

      if (fullIndent.length > 0) {
        e.preventDefault();
        const newCode = code.substring(0, start) + '\n' + fullIndent + code.substring(start);
        setCode(newCode);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 1 + fullIndent.length;
        }, 0);
      }
    }
  };

  const handleResetCode = () => {
    resetProblemCode(activeCodeProblem.id);
    const starter = activeCodeProblem.starterCode?.[language] || '';
    setCode(starter);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySolution = (solCode) => {
    navigator.clipboard.writeText(solCode);
    setCopiedSolution(true);
    setTimeout(() => setCopiedSolution(false), 2000);
  };

  const handleLoadSolutionToEditor = (solCode) => {
    setCode(solCode);
    setActiveTab('description');
    setMobilePane('editor');
  };

  // Run against sample test cases
  const handleRunCode = async () => {
    setIsRunning(true);
    setActiveTab('output');
    setMobilePane('problem');

    try {
      const result = await runSolution(code, language, activeCodeProblem);
      setTestOutput(result);
      if (result.logs && result.logs.length > 0) {
        setConsoleLogs((prev) => [...prev, ...result.logs]);
      }
    } catch (err) {
      setTestOutput({
        status: 'Runtime Error',
        message: err.message || 'Unknown runtime error occurred during test execution.',
        passed: false,
        results: [],
        runtime: '0.00 ms',
        memory: '14.0 MB',
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Run against custom user input
  const handleRunCustomTest = async () => {
    setIsCustomRunning(true);
    try {
      const result = await executeCustomTestcase(code, language, activeCodeProblem, customInput);
      setCustomResult(result);
      if (result.logs && result.logs.length > 0) {
        setConsoleLogs((prev) => [...prev, ...result.logs]);
      }
    } catch (err) {
      setCustomResult({
        status: 'Runtime Error',
        message: err.message,
        passed: false,
        actual: 'RUNTIME ERROR',
        error: err.message,
        duration: '0.00 ms',
        logs: [],
      });
    } finally {
      setIsCustomRunning(false);
    }
  };

  // Submit code solution
  const handleSubmit = async () => {
    setIsRunning(true);
    setActiveTab('output');
    setMobilePane('problem');

    try {
      const result = await runSolution(code, language, activeCodeProblem);
      setTestOutput(result);
      if (result.logs && result.logs.length > 0) {
        setConsoleLogs((prev) => [...prev, ...result.logs]);
      }

      recordCodeSubmission(activeCodeProblem.id, {
        status: result.status,
        passed: result.passed,
        runtime: result.runtime,
        memory: result.memory,
        language,
        code,
      });

      if (result.passed) {
        markProblemSolved(activeCodeProblem.id, code, language);
        try {
          confetti({
            particleCount: 100,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#ef4444', '#f87171', '#ffffff', '#22c55e'],
          });
        } catch {}
      }
    } catch (err) {
      setTestOutput({
        status: 'Submission Error',
        message: err.message || 'Execution failed during submission verification.',
        passed: false,
        results: [],
        runtime: '0.00 ms',
        memory: '14.0 MB',
      });
    } finally {
      setIsRunning(false);
    }
  };

  const lineCount = (code || '').split('\n').length;
  const submissions = submissionsMap?.[activeCodeProblem.id] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-7xl h-[100dvh] sm:h-[94vh] bg-[#0c0d14] border border-white/[0.08] rounded-none sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header Toolbar */}
        <div className="min-h-14 sm:h-16 border-b border-white/[0.08] px-3.5 sm:px-6 py-2.5 sm:py-0 flex flex-wrap items-center justify-between gap-2 bg-white/[0.02] shrink-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="font-display font-bold text-sm sm:text-lg text-white truncate">
              {activeCodeProblem.title}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold shrink-0 ${
                activeCodeProblem.difficulty === 'Easy'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : activeCodeProblem.difficulty === 'Medium'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}
            >
              {activeCodeProblem.difficulty}
            </span>
            <span className="hidden sm:inline px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-300 border border-red-500/20 shrink-0">
              {activeCodeProblem.tag}
            </span>
            {activeCodeProblem.type && (
              <span className="hidden md:inline px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/[0.04] text-zinc-400 border border-white/5 shrink-0">
                {activeCodeProblem.type}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-[#151823] border border-white/10 text-[11px] sm:text-xs font-medium text-white focus:outline-none focus:border-red-500 cursor-pointer"
            >
              <option value="javascript">JavaScript (V8)</option>
              <option value="python">Python 3</option>
              <option value="cpp">C++ 20</option>
              <option value="java">Java 17</option>
            </select>

            <button
              onClick={() => setActiveCodeProblem(null)}
              className="p-1.5 sm:p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title="Close Editor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Pane Switcher */}
        <div className="lg:hidden grid grid-cols-2 gap-1.5 p-2 border-b border-white/[0.08] bg-[#090a0f] shrink-0">
          <button
            type="button"
            onClick={() => setMobilePane('problem')}
            className={`py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              mobilePane === 'problem'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                : 'bg-white/[0.03] text-zinc-400 hover:text-white'
            }`}
          >
            Problem & Results
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('editor')}
            className={`py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              mobilePane === 'editor'
                ? 'bg-red-600 text-white shadow-md shadow-red-600/25'
                : 'bg-white/[0.03] text-zinc-400 hover:text-white'
            }`}
          >
            Code Editor
          </button>
        </div>

        {/* Main Body: 2 Split Columns on Desktop, Switchable Full-Height Panes on Mobile */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden min-h-0">
          {/* Left Column: Problem Workspace & Verification Tabs */}
          <div className={`${mobilePane === 'problem' ? 'flex' : 'hidden lg:flex'} border-r border-white/[0.08] flex-col h-full min-h-0 bg-[#090a0f] overflow-hidden`}>
            {/* Scrollable Tab Navigation Bar */}
            <div className="h-12 border-b border-white/[0.08] px-4 flex items-center gap-1 bg-white/[0.01] overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('description')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'description'
                    ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Description
              </button>

              <button
                onClick={() => setActiveTab('editorial')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'editorial'
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Editorial & Complexity</span>
              </button>

              <button
                onClick={() => setActiveTab('custom')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'custom'
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Testcase</span>
              </button>

              <button
                onClick={() => setActiveTab('testcases')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'testcases'
                    ? 'bg-white/10 text-white'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Cases ({activeCodeProblem.testCases?.length || 0})
              </button>

              <button
                onClick={() => setActiveTab('output')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'output'
                    ? 'bg-red-500/15 text-red-400 border border-red-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>Output</span>
                {testOutput && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      testOutput.passed ? 'bg-emerald-400' : 'bg-rose-500'
                    }`}
                  />
                )}
              </button>

              <button
                onClick={() => setActiveTab('console')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'console'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Console ({consoleLogs.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('submissions')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeTab === 'submissions'
                    ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>Submissions ({submissions.length})</span>
              </button>
            </div>

            {/* Tab Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 text-zinc-300 text-xs sm:text-sm font-sans leading-relaxed">
              {/* TAB 1: PROBLEM DESCRIPTION */}
              {activeTab === 'description' && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-white font-bold text-sm mb-2">Problem Statement</h4>
                    <p className="whitespace-pre-line text-zinc-300 leading-relaxed font-sans">
                      {activeCodeProblem.description}
                    </p>
                  </div>

                  {activeCodeProblem.examples?.map((ex, exIdx) => (
                    <div key={exIdx}>
                      <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2 font-mono text-zinc-400">
                        Example {exIdx + 1}
                      </h4>
                      <div className="p-4 rounded-xl bg-black/50 border border-white/5 font-mono text-xs space-y-1.5">
                        <div>
                          <strong className="text-zinc-400">Input:</strong>{' '}
                          <span className="text-zinc-200">{ex.input}</span>
                        </div>
                        <div>
                          <strong className="text-zinc-400">Output:</strong>{' '}
                          <span className="text-emerald-400 font-semibold">{ex.output}</span>
                        </div>
                        {ex.explanation && (
                          <div className="pt-1 text-zinc-400 text-[11px] font-sans">
                            <strong className="text-zinc-300">Explanation:</strong> {ex.explanation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  <div>
                    <h4 className="text-white font-bold text-sm mb-2">Constraints</h4>
                    <ul className="list-disc list-inside space-y-1 text-zinc-400 font-mono text-xs">
                      {activeCodeProblem.constraints?.map((c, cIdx) => (
                        <li key={cIdx}>{c}</li>
                      )) || (
                        <>
                          <li>Time Complexity: O(N) or O(N log N) expected.</li>
                          <li>Space Complexity: O(N) or O(1) auxiliary memory.</li>
                        </>
                      )}
                    </ul>
                  </div>

                  {activeCodeProblem.hint && (
                    <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/20 text-xs text-red-200">
                      <strong className="text-red-300 block mb-1 font-semibold">
                        Algorithm Intuition Hint:
                      </strong>
                      {activeCodeProblem.hint}
                    </div>
                  )}

                  <div className="pt-2">
                    <span className="text-[11px] text-zinc-500 block mb-2 font-mono uppercase tracking-wider">
                      Frequently Tested At Campus Drives
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeCodeProblem.companies?.map((comp) => (
                        <span
                          key={comp}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] text-zinc-300 border border-white/5 text-xs font-medium"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: EDITORIAL & COMPLEXITY GUIDE */}
              {activeTab === 'editorial' && (
                <div className="space-y-6">
                  {activeCodeProblem.editorial ? (
                    <>
                      <div className="p-5 rounded-2xl bg-[#10141f] border border-blue-500/20 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider font-mono">
                            Optimal Pattern
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                            {activeCodeProblem.editorial.approach}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
                          {activeCodeProblem.editorial.intuition}
                        </p>
                      </div>

                      {/* Complexity Comparison Matrix */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block">
                            Brute Force Approach
                          </span>
                          <div className="flex items-center gap-3 text-xs font-mono">
                            <span className="text-rose-400 font-bold">
                              Time: {activeCodeProblem.editorial.bruteForce?.time}
                            </span>
                            <span className="text-zinc-400">
                              Space: {activeCodeProblem.editorial.bruteForce?.space}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                            {activeCodeProblem.editorial.bruteForce?.explanation}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                          <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider block">
                            Optimal Approach
                          </span>
                          <div className="flex items-center gap-3 text-xs font-mono">
                            <span className="text-emerald-400 font-bold">
                              Time: {activeCodeProblem.editorial.optimal?.time}
                            </span>
                            <span className="text-emerald-300">
                              Space: {activeCodeProblem.editorial.optimal?.space}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                            {activeCodeProblem.editorial.optimal?.explanation}
                          </p>
                        </div>
                      </div>

                      {/* Reference Solution Code */}
                      {activeCodeProblem.editorial.referenceCode && (
                        <div className="space-y-3 pt-2">
                          <div className="flex items-center justify-between">
                            <h4 className="text-white font-bold text-sm">
                              Optimal Implementation ({language})
                            </h4>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  handleCopySolution(
                                    activeCodeProblem.editorial.referenceCode[language] ||
                                      activeCodeProblem.editorial.referenceCode.javascript
                                  )
                                }
                                className="px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-zinc-300 border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                {copiedSolution ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>Copy Solution</span>
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() =>
                                  handleLoadSolutionToEditor(
                                    activeCodeProblem.editorial.referenceCode[language] ||
                                      activeCodeProblem.editorial.referenceCode.javascript
                                  )
                                }
                                className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                                <span>Load to Editor</span>
                              </button>
                            </div>
                          </div>

                          <pre className="p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-xs text-zinc-200 overflow-x-auto leading-relaxed">
                            {activeCodeProblem.editorial.referenceCode[language] ||
                              activeCodeProblem.editorial.referenceCode.javascript}
                          </pre>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 text-xs">
                      Editorial guide coming soon for this problem.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: CUSTOM TESTCASE SANDBOX (LeetCode Style) */}
              {activeTab === 'custom' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h4 className="text-white font-bold text-sm">Custom Test Case Sandbox</h4>
                    <p className="text-xs text-zinc-400">
                      Provide custom arguments to evaluate your code against any edge case.
                      Supports comma-separated parameters or LeetCode assignments like{' '}
                      <code className="text-red-300">nums = [2, 7, 11, 15], target = 9</code>.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block">
                      Custom Input Parameters:
                    </label>
                    <textarea
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="e.g. [2, 7, 11, 15], 9"
                      rows={3}
                      className="w-full p-3.5 rounded-xl bg-black/50 border border-white/10 font-mono text-xs text-zinc-100 focus:outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                  <button
                    onClick={handleRunCustomTest}
                    disabled={isCustomRunning || !customInput.trim()}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-md shadow-blue-600/30 flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isCustomRunning ? 'Evaluating...' : 'Run Custom Testcase'}</span>
                  </button>

                  {customResult && (
                    <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-white/5">
                        <span
                          className={`font-bold ${
                            customResult.passed ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {customResult.status}
                        </span>
                        <span className="text-zinc-500 text-[11px]">
                          Runtime: {customResult.duration}
                        </span>
                      </div>

                      <div>
                        <span className="text-zinc-500 block text-[11px]">Input:</span>
                        <div className="p-2 rounded bg-[#0e1017] text-zinc-200 mt-1">
                          {customResult.inputDisplay}
                        </div>
                      </div>

                      <div>
                        <span className="text-zinc-500 block text-[11px]">Your Code Output:</span>
                        <div
                          className={`p-2 rounded mt-1 font-semibold ${
                            customResult.passed
                              ? 'bg-[#0a0f0d] text-emerald-400'
                              : 'bg-[#140a0b] text-rose-400'
                          }`}
                        >
                          {customResult.actual}
                        </div>
                      </div>

                      {customResult.error && (
                        <div className="p-2.5 rounded bg-rose-950/40 text-rose-300 text-xs">
                          <strong>Error Details:</strong> {customResult.error}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: SAMPLE TESTCASES */}
              {activeTab === 'testcases' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-bold text-sm">Sample Test Cases</h4>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {activeCodeProblem.testCases?.length || 0} Cases Provided
                    </span>
                  </div>
                  {activeCodeProblem.testCases?.map((tc, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-black/50 border border-white/5 font-mono text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider">
                          Test Case #{idx + 1}
                        </span>
                      </div>
                      <div>
                        <strong className="text-zinc-400 block text-[11px] mb-0.5">Input:</strong>
                        <div className="p-2 rounded-lg bg-[#0e1017] text-zinc-200 text-xs">
                          {tc.inputDisplay || tc.input}
                        </div>
                      </div>
                      <div>
                        <strong className="text-zinc-400 block text-[11px] mb-0.5">
                          Expected Output:
                        </strong>
                        <div className="p-2 rounded-lg bg-[#0e1017] text-emerald-400 text-xs">
                          {JSON.stringify(tc.expected)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 5: COMPILER EXECUTION OUTPUT */}
              {activeTab === 'output' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-bold text-sm">Compiler & Test Results</h4>
                    {testOutput && (
                      <span className="text-[11px] text-zinc-500 font-mono">
                        {testOutput.passedCount || 0} /{' '}
                        {testOutput.totalCases || activeCodeProblem.testCases?.length || 0} Passed
                      </span>
                    )}
                  </div>

                  {isRunning ? (
                    <div className="p-12 text-center text-zinc-400 space-y-3">
                      <div className="animate-spin w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full mx-auto" />
                      <p className="text-xs font-mono text-zinc-300">
                        Evaluating candidate code against real test suite...
                      </p>
                    </div>
                  ) : testOutput ? (
                    <div className="space-y-4 font-mono text-xs">
                      {/* Overall Status Banner */}
                      <div
                        className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                          testOutput.passed
                            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                            : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                        }`}
                      >
                        {testOutput.passed ? (
                          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <strong className="block text-sm font-bold font-sans">
                            {testOutput.status}
                          </strong>
                          <span className="text-xs opacity-90 block font-sans">
                            {testOutput.message}
                          </span>
                        </div>
                      </div>

                      {/* Runtime & Memory Telemetry */}
                      <div className="grid grid-cols-2 gap-3 text-[11px]">
                        <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
                          <Clock className="w-4 h-4 text-zinc-500" />
                          <div>
                            <span className="text-zinc-500 block text-[10px]">Runtime</span>
                            <span className="text-white font-bold">{testOutput.runtime || '0.00 ms'}</span>
                          </div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center gap-3">
                          <Cpu className="w-4 h-4 text-zinc-500" />
                          <div>
                            <span className="text-zinc-500 block text-[10px]">Memory</span>
                            <span className="text-white font-bold">{testOutput.memory || '14.2 MB'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Individual Test Case Results */}
                      {Array.isArray(testOutput.results) && testOutput.results.length > 0 && (
                        <div className="space-y-3 pt-2">
                          <span className="text-xs font-bold text-white block font-sans">
                            Detailed Test Case Breakdowns:
                          </span>
                          {testOutput.results.map((r, rIdx) => (
                            <div
                              key={rIdx}
                              className={`p-4 rounded-xl border text-xs space-y-2 ${
                                r.passed
                                  ? 'bg-[#0a0f0d] border-emerald-500/20 text-zinc-300'
                                  : 'bg-[#140a0b] border-rose-500/30 text-zinc-300'
                              }`}
                            >
                              <div className="flex items-center justify-between pb-1 border-b border-white/5">
                                <span className="font-bold text-zinc-300">
                                  Case #{r.caseIndex || rIdx + 1}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                    r.passed
                                      ? 'bg-emerald-500/20 text-emerald-400'
                                      : 'bg-rose-500/20 text-rose-400'
                                  }`}
                                >
                                  {r.passed ? 'PASSED' : 'FAILED'}
                                </span>
                              </div>

                              <div className="space-y-1">
                                <div className="text-zinc-400">
                                  <span className="text-zinc-500">Input: </span>
                                  <span className="text-zinc-200">{r.input}</span>
                                </div>
                                <div className="text-zinc-400">
                                  <span className="text-zinc-500">Expected: </span>
                                  <span className="text-emerald-400 font-semibold">{r.expected}</span>
                                </div>
                                <div className="text-zinc-400">
                                  <span className="text-zinc-500">Actual: </span>
                                  <span
                                    className={`font-semibold ${
                                      r.passed ? 'text-emerald-400' : 'text-rose-400'
                                    }`}
                                  >
                                    {r.actual}
                                  </span>
                                </div>
                                {r.error && (
                                  <div className="p-2 rounded bg-rose-950/40 text-rose-300 text-[11px] font-mono mt-2">
                                    <strong>Error:</strong> {r.error}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 text-xs space-y-2">
                      <Code2 className="w-8 h-8 mx-auto text-zinc-600 opacity-60" />
                      <p>Click "Run Tests" or "Submit Code" to execute against real test cases.</p>
                      <p className="text-[11px] text-zinc-600">
                        Native JavaScript runs directly in-browser with timing and equality checks.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 6: CONSOLE / STDOUT OUTPUT */}
              {activeTab === 'console' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-bold text-sm">Console / Stdout Output</h4>
                    {consoleLogs.length > 0 && (
                      <button
                        onClick={() => setConsoleLogs([])}
                        className="text-[11px] text-zinc-500 hover:text-zinc-300 font-mono transition-colors"
                      >
                        Clear Console
                      </button>
                    )}
                  </div>

                  {consoleLogs.length > 0 ? (
                    <div className="space-y-2 font-mono text-xs">
                      {consoleLogs.map((log, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-black/60 border border-white/5 flex items-start gap-3"
                        >
                          <span className="text-zinc-500 text-[10px] shrink-0 mt-0.5">
                            {log.time || `#${idx + 1}`}
                          </span>
                          <span
                            className={
                              log.type === 'error'
                                ? 'text-rose-400'
                                : log.type === 'warn'
                                ? 'text-amber-400'
                                : 'text-zinc-200'
                            }
                          >
                            {log.message}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 text-xs space-y-2 font-mono">
                      <Terminal className="w-6 h-6 mx-auto text-zinc-600" />
                      <p>Zero prints captured.</p>
                      <p className="text-[11px] text-zinc-600">
                        Add <code className="text-zinc-400">console.log(...)</code> in your solution
                        to print debug values here.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 7: SUBMISSIONS HISTORY */}
              {activeTab === 'submissions' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-bold text-sm">Past Submission History</h4>
                    <span className="text-[11px] text-zinc-500 font-mono">
                      {submissions.length} Recorded Attempts
                    </span>
                  </div>

                  {submissions.length > 0 ? (
                    <div className="space-y-3 font-mono text-xs">
                      {submissions.map((sub, sIdx) => (
                        <div
                          key={sub.id || sIdx}
                          className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  sub.passed || sub.status === 'Accepted'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : 'bg-rose-500/20 text-rose-400'
                                }`}
                              >
                                {sub.status}
                              </span>
                              <span className="text-zinc-400 text-[11px]">
                                {sub.language || 'javascript'}
                              </span>
                              <span className="text-zinc-500 text-[10px]">
                                {sub.date} • {sub.timestamp}
                              </span>
                            </div>
                            <div className="text-[11px] text-zinc-400 flex items-center gap-3">
                              <span>Runtime: {sub.runtime || '0.45 ms'}</span>
                              <span>Memory: {sub.memory || '14.2 MB'}</span>
                            </div>
                          </div>

                          {sub.code && (
                            <button
                              onClick={() => {
                                setCode(sub.code);
                                setLanguage(sub.language || 'javascript');
                                setActiveTab('description');
                              }}
                              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-zinc-300 border border-white/10 shrink-0 transition-colors cursor-pointer"
                            >
                              Restore Code
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-zinc-500 text-xs space-y-2">
                      <History className="w-6 h-6 mx-auto text-zinc-600" />
                      <p>No past submissions recorded for this problem yet.</p>
                      <p className="text-[11px] text-zinc-600">
                        Click "Submit Code" to submit and benchmark your solution.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Code Editor with Line Numbers & Ergonomics */}
          <div className={`${mobilePane === 'editor' ? 'flex' : 'hidden lg:flex'} flex-col h-full min-h-0 bg-[#06070a] overflow-hidden`}>
            {/* Editor Action Bar */}
            <div className="h-12 border-b border-white/[0.08] px-4 sm:px-6 flex items-center justify-between bg-white/[0.01] shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-zinc-400">
                  solution.
                  {language === 'python'
                    ? 'py'
                    : language === 'javascript'
                    ? 'js'
                    : language === 'cpp'
                    ? 'cpp'
                    : 'java'}
                </span>
                <span className="text-[11px] text-zinc-600 font-mono hidden sm:inline">
                  (Tab = 2 spaces)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-zinc-300 border border-white/5 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Copy Code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleResetCode}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] text-zinc-300 border border-white/5 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Reset to Starter Code"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Code Input Area with Synchronized Line Numbers */}
            <div className="flex-1 p-3 relative font-mono text-xs overflow-hidden flex bg-[#090a0f] border-b border-white/[0.08]">
              {/* Line Numbers Gutter */}
              <div
                ref={lineNumbersRef}
                className="w-10 select-none text-right pr-2 py-3 text-zinc-600 font-mono text-xs sm:text-sm leading-relaxed overflow-hidden shrink-0 border-r border-white/5 opacity-70"
              >
                {Array.from({ length: Math.max(lineCount, 15) }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>

              {/* Interactive Code Textarea */}
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={handleScroll}
                onKeyDown={handleKeyDown}
                spellCheck="false"
                className="flex-1 h-full pl-3 pr-4 py-3 bg-transparent text-zinc-100 font-mono text-xs sm:text-sm leading-relaxed resize-none focus:outline-none focus:ring-0 whitespace-pre overflow-auto"
                placeholder="// Type your solution here..."
              />
            </div>

            {/* Bottom Actions Bar */}
            <div className="min-h-14 sm:h-16 px-3.5 sm:px-6 py-2.5 sm:py-0 flex items-center justify-between gap-3 bg-white/[0.02] shrink-0">
              <span className="text-[11px] text-zinc-500 font-mono hidden sm:inline">
                Target:{' '}
                <code className="text-zinc-400">{activeCodeProblem.functionName}(...)</code>
              </span>

              <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white border border-white/10 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 text-zinc-300" />
                  <span>Run Tests</span>
                </button>

                <button
                  onClick={handleSubmit}
                  disabled={isRunning}
                  className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Code</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodeEditorModal;
