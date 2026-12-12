import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlacement } from '../../context/PlacementContext';
import { X, Check, LogOut } from 'lucide-react';

export function ProfileModal() {
  const navigate = useNavigate();
  const { userProfile, updateProfile, isProfileModalOpen, setIsProfileModalOpen, logout } = usePlacement();

  const [formData, setFormData] = useState({
    name: userProfile.name,
    email: userProfile.email,
    college: userProfile.college,
    graduationYear: userProfile.graduationYear,
    branch: userProfile.branch,
    targetCompanies: [...(userProfile.targetCompanies || [])],
  });

  useEffect(() => {
    if (isProfileModalOpen) {
      setFormData({
        name: userProfile.name || '',
        email: userProfile.email || '',
        college: userProfile.college || '',
        graduationYear: userProfile.graduationYear || '2026 Batch',
        branch: userProfile.branch || 'Computer Science & Engineering',
        targetCompanies: Array.isArray(userProfile.targetCompanies)
          ? [...userProfile.targetCompanies]
          : ['TCS', 'Amazon'],
      });
    }
  }, [isProfileModalOpen, userProfile]);

  if (!isProfileModalOpen) return null;

  const availableCompanies = [
    'TCS',
    'Infosys',
    'Wipro',
    'Amazon',
    'Accenture',
    'Cognizant',
    'Microsoft',
    'Google',
    'Capgemini',
    'Deloitte',
  ];

  const handleCompanyToggle = (company) => {
    setFormData((prev) => {
      const exists = prev.targetCompanies.includes(company);
      return {
        ...prev,
        targetCompanies: exists
          ? prev.targetCompanies.filter((c) => c !== company)
          : [...prev.targetCompanies, company],
      };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsProfileModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85">
      <div className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto bg-[#0c0d14] border border-white/[0.08] rounded-3xl p-5 sm:p-8 shadow-2xl z-10">
        <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
          <div>
            <h3 className="font-display font-bold text-2xl text-white">Your Placement Profile</h3>
            <p className="text-xs text-zinc-400 mt-1">
              Personalize your college details, batch, and target placement companies.
            </p>
          </div>
          <button
            onClick={() => setIsProfileModalOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6 pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Graduation Batch Year</label>
              <select
                value={formData.graduationYear}
                onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500 cursor-pointer"
              >
                <option value="2025 Batch">2025 Batch (Passed Out / Immediate)</option>
                <option value="2026 Batch">2026 Batch (Current 4th Year Finalist)</option>
                <option value="2027 Batch">2027 Batch (3rd Year Pre-finalist)</option>
                <option value="2028 Batch">2028 Batch</option>
                <option value="2029 Batch">2029 Batch</option>
                <option value="2030 Batch">2030 Batch</option>
                <option value="Off-Campus Professional">Off-Campus Working Professional</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">College / Institution</label>
              <input
                type="text"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                placeholder="e.g., IIIT Naya Raipur, NIT Raipur"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-300">Branch / Specialization</label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#151823] border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
                placeholder="e.g., Computer Science & Engg"
                required
              />
            </div>
          </div>

          {/* Target Placement Companies */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300 block">
              Target Recruiters (Select all you are preparing for):
            </label>
            <div className="flex flex-wrap gap-2">
              {availableCompanies.map((comp) => {
                const isSelected = formData.targetCompanies.includes(comp);
                return (
                  <button
                    type="button"
                    key={comp}
                    onClick={() => handleCompanyToggle(comp)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-red-600 text-white font-semibold shadow-sm'
                        : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    <span>{comp}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setIsProfileModalOpen(false);
                logout();
                navigate('/', { replace: true });
              }}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-600 border border-red-500/25 hover:border-transparent text-xs font-semibold text-red-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={() => setIsProfileModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-zinc-300 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 transition-colors cursor-pointer"
              >
                Save Profile Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileModal;
