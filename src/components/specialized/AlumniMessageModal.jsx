import React, { useState, useEffect } from 'react';
import { usePlacement } from '../../context/PlacementContext';
import { X, Copy, Check, ExternalLink } from 'lucide-react';

function LinkedinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.55a1.65 1.65 0 0 0-1.66 1.66c0 .91.75 1.65 1.66 1.65.9 0 1.65-.74 1.65-1.65a1.65 1.65 0 0 0-1.65-1.66Z" />
    </svg>
  );
}

export function AlumniMessageModal() {
  const { activeAlumnus, setActiveAlumnus, userProfile, showToast } = usePlacement();
  const [copied, setCopied] = useState(false);
  const [templateType, setTemplateType] = useState('referral'); // 'referral' | 'guidance' | 'coffee'
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!activeAlumnus) return;

    let template = '';
    if (templateType === 'referral') {
      template = `Hi ${activeAlumnus.name},

Hope you are doing well! I came across your profile while looking up ${userProfile.college || 'our college'} alumni at ${activeAlumnus.company}.

I am currently a ${userProfile.graduationYear || 'final-year student'} majoring in ${userProfile.branch || 'CSE'}. I am actively preparing for campus drives and off-campus roles at ${activeAlumnus.company}.

I would love to learn if your team has any open entry-level openings or if you would be open to referring my profile. I have attached my resume and projects here: [Your Portfolio/Resume Link].

Thank you so much for your time and guidance!

Best regards,
${userProfile.name}
${userProfile.college}`;
    } else if (templateType === 'guidance') {
      template = `Hi ${activeAlumnus.name},

Greetings! I am a junior from ${userProfile.college || 'your college'} (${userProfile.graduationYear || '2026 Batch'}).

I saw your impressive trajectory at ${activeAlumnus.company} as a ${activeAlumnus.role}. I am currently preparing for upcoming technical rounds and would genuinely appreciate 5-10 minutes of your advice on what key concepts your team looks for in campus hires.

Would you be open to sharing a quick tip or two whenever you have a moment?

Thank you so much,
${userProfile.name}`;
    } else {
      template = `Hi ${activeAlumnus.name},

Hope you have had a great week! As a fellow student from ${userProfile.college || 'our alma mater'}, I wanted to congratulate you on your work at ${activeAlumnus.company}.

I would love to stay connected here on LinkedIn and follow your journey in tech!

Warm regards,
${userProfile.name}`;
    }

    setMessage(template);
  }, [activeAlumnus, templateType, userProfile]);

  if (!activeAlumnus) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    showToast('Message copied to clipboard! Ready to paste into LinkedIn.', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85">
      <div className="relative w-full max-w-xl bg-[#0c0d14] border border-white/[0.08] rounded-3xl p-8 shadow-2xl z-10">
        <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center font-bold text-sm">
              <LinkedinIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-white">Connect with {activeAlumnus.name}</h3>
              <p className="text-xs text-zinc-400">
                {activeAlumnus.role} at <strong className="text-red-400">{activeAlumnus.company}</strong> • {activeAlumnus.college}
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveAlumnus(null)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5 pt-6">
          {/* Template Selector Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white/[0.03] border border-white/5">
            <button
              onClick={() => setTemplateType('referral')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                templateType === 'referral'
                  ? 'bg-red-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Polite Job Referral
            </button>
            <button
              onClick={() => setTemplateType('guidance')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                templateType === 'guidance'
                  ? 'bg-red-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Interview Advice
            </button>
            <button
              onClick={() => setTemplateType('coffee')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                templateType === 'coffee'
                  ? 'bg-red-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              General Connection
            </button>
          </div>

          {/* Editable Message Textarea */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Ready-to-send outreach copy:</span>
              <span className="text-[11px] text-zinc-500">Edit freely before copying</span>
            </div>
            <textarea
              rows={9}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-4 rounded-2xl bg-[#151823] border border-white/10 text-xs sm:text-sm text-zinc-200 leading-relaxed font-sans resize-none focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <a
              href={activeAlumnus.linkedinUrl || activeAlumnus.linkedin || 'https://linkedin.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-white border border-white/5 flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
              <span>Open LinkedIn Profile</span>
            </a>

            <button
              onClick={handleCopy}
              className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Note'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AlumniMessageModal;
