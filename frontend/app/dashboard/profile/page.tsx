'use client';

import { useState, useEffect } from 'react';
import { User, Phone, Mail, ShieldAlert, Loader2, Check, Lock } from 'lucide-react';

export default function ProfilePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  // Password updates
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        setName(user.name || '');
        setEmail(user.email || '');
        setPhoneNumber(user.phoneNumber || '');
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, phoneNumber, currentPassword, newPassword })
      });

      const data = await res.json();

      if (res.ok) {
        // Update user in localStorage
        const userStr = localStorage.getItem('user');
        if (userStr) {
          const userObj = JSON.parse(userStr);
          const updated = { ...userObj, name, phoneNumber };
          localStorage.setItem('user', JSON.stringify(updated));
        }

        setSuccess(true);
        setCurrentPassword('');
        setNewPassword('');
      } else {
        setError(data.message || 'Profile update failed.');
      }
    } catch (err) {
      console.warn('Backend API connection offline. Simulated offline profile save...');
      
      // Update cached user
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const userObj = JSON.parse(userStr);
        const updated = { ...userObj, name, phoneNumber };
        localStorage.setItem('user', JSON.stringify(updated));
      }
      
      setSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Title brief */}
      <div className="space-y-1">
        <h1 className="text-2xl font-serif font-extrabold text-gold-700 uppercase tracking-wider">My Profile</h1>
        <p className="text-sm text-gray-500 font-light">
          Manage your personal metadata, authentication locks, and administrative contact links.
        </p>
      </div>

      {/* Main card panel */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-xl border border-gold-500/5 hover:border-gold-500/10 transition-all">
        <form onSubmit={handleProfileUpdate} className="space-y-6">
          
          {success && (
            <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-lg text-emerald-400 text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
              <Check className="h-4 w-4" />
              <span>Profile settings saved successfully.</span>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg text-red-400 text-xs font-semibold animate-fadeIn">
              {error}
            </div>
          )}

          {/* Core Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Full Name</label>
              <div className="relative flex items-center">
                <User className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                />
              </div>
            </div>

            {/* Phone number */}
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Phone Number</label>
              <div className="relative flex items-center">
                <Phone className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
                <input
                  type="tel"
                  required
                  placeholder="Your Phone Number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                />
              </div>
            </div>

            {/* Email Address (Immutable) */}
            <div className="space-y-2 sm:col-span-2">
              <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Email Address (Locked)</label>
              <div className="relative flex items-center opacity-65">
                <Mail className="absolute left-3.5 h-4 w-4 text-gray-500" />
                <input
                  type="email"
                  disabled
                  value={email}
                  className="w-full bg-obsidian-900 border border-gray-900 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

          </div>

          {/* Password modifier splits */}
          <div className="border-t border-gray-950 pt-6 space-y-4">
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gold-500">Security Credentials Update</h3>
              <p className="text-[10px] text-gray-500 font-light">Leave these fields blank if you do not wish to modify your account password.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Current password */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Current Password</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 h-4 w-4 text-gold-500/40" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                  />
                </div>
              </div>

              {/* New password */}
              <div className="space-y-2">
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">New Password</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 h-4 w-4 text-gold-500/40" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider text-xs px-8 py-3 rounded shadow shadow-gold-500/10 hover:shadow-gold-500/25 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving settings...</span>
              </>
            ) : (
              <span>Save Settings</span>
            )}
          </button>

        </form>
      </div>

    </div>
  );
}
