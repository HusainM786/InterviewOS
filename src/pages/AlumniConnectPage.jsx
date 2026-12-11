import React, { useState } from 'react';
import { usePlacement } from '../context/PlacementContext';
import { Send, Building2, MapPin, GraduationCap } from 'lucide-react';

function LinkedinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.55a1.65 1.65 0 0 0-1.66 1.66c0 .91.75 1.65 1.66 1.65.9 0 1.65-.74 1.65-1.65a1.65 1.65 0 0 0-1.65-1.66Z" />
    </svg>
  );
}

export function AlumniConnectPage() {
  const { alumniDirectory, userProfile, setActiveAlumnus } = usePlacement();
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState('All');

  const companies = ['All', 'Amazon', 'TCS', 'Infosys', 'Microsoft'];

  const filteredAlumni = alumniDirectory.filter((alum) => {
    return selectedCompanyFilter === 'All' || alum.company === selectedCompanyFilter;
  });

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
          Institute Alumni Network & LinkedIn Connect
        </h1>
        <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
          Connect directly with seniors from <strong className="text-red-400">{userProfile.college || 'your college'}</strong> working at Amazon, TCS, Infosys, and Microsoft.
          We provide ready-to-send polite LinkedIn notes so you never feel awkward reaching out!
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#0f1118] border border-white/[0.07]">
        <span className="text-xs text-zinc-400 mr-2 font-medium">Filter by Company:</span>
        {companies.map((comp) => (
          <button
            key={comp}
            onClick={() => setSelectedCompanyFilter(comp)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedCompanyFilter === comp
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            {comp}
          </button>
        ))}
      </div>

      {/* Alumni Cards Grid (Generous 3-Column Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((alum) => {
          const batchDisplay = alum.batch?.startsWith('Class of')
            ? alum.batch
            : `Class of ${alum.batch}`;
          const adviceDisplay = alum.advice || alum.note;

          return (
            <div
              key={alum.id}
              className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors flex flex-col justify-between space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-300 border border-red-500/20">
                    {alum.company}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">{batchDisplay}</span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-white">{alum.name}</h3>
                  <p className="text-xs text-red-300 font-medium">{alum.role}</p>
                  <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{alum.college}</span>
                  </p>
                </div>

                {adviceDisplay && (
                  <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 text-xs text-zinc-300">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 block">
                      Alumni Advice:
                    </span>
                    <p className="italic text-zinc-400 leading-relaxed">"{adviceDisplay}"</p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveAlumnus(alum)}
                className="w-full py-3 rounded-2xl bg-red-600/15 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 hover:border-transparent text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>Generate LinkedIn Outreach Message</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AlumniConnectPage;
