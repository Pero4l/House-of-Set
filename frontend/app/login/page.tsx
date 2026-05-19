'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ShieldCheck, Eye, EyeOff, Loader2 } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If user is already logged in, redirect them out
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        if (user.role === 'Admin') {
          router.push('/admin/overview');
        } else {
          router.push('/dashboard/properties');
        }
      } catch (e) {
        localStorage.clear();
      }
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        if (data.user.role === 'Admin') {
          router.push('/admin/overview');
        } else {
          router.push('/dashboard/profile');
        }
      } else {
        setError(data.message || 'Authentication failed. Please verify credentials.');
      }
    } catch (err) {
      console.warn('Backend API connection offline. Activating local login credentials check...');
      
      // Offline Emulation Mode for developer testing
      if (password === 'password123') {
        let mockedUser = {
          id: 'mocked-client-id',
          name: 'Jane Client',
          email: 'client@houseofset.com',
          role: 'User'
        };

        if (email === 'admin@houseofset.com') {
          mockedUser = {
            id: 'mocked-admin-id',
            name: 'Set Administrator',
            email: 'admin@houseofset.com',
            role: 'Admin'
          };
        } else if (email !== 'client@houseofset.com') {
          setError('Offline test: Use admin@houseofset.com or client@houseofset.com with password123');
          setLoading(false);
          return;
        }

        localStorage.setItem('token', 'mocked-jwt-token-value');
        localStorage.setItem('user', JSON.stringify(mockedUser));

        if (mockedUser.role === 'Admin') {
          router.push('/admin/overview');
        } else {
          router.push('/dashboard/profile');
        }
      } else {
        setError('Incorrect password. (For offline developer mode, enter password123)');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 px-4 relative">
      
      {/* Backdrop luxury shapes */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-gold-500 opacity-5 blur-3xl z-0"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-gold-500 opacity-5 blur-3xl z-0"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center space-y-4">
        <div 
          onClick={() => router.push('/')} 
          className="inline-flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-2xl font-serif font-extrabold tracking-wider text-gold-700">
            HOUSE OF SET
          </span>
          <span className="h-2 w-2 rounded-full bg-gold-500"></span>
        </div>
        <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-gray-400 tracking-tight">
          Sign In to Administrative Platform
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="glass-panel border-gold-500/20 py-8 px-4 sm:px-10 rounded-2xl shadow-2xl">
          
          <form onSubmit={handleLogin} className="space-y-6">
            
            {error && (
              <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg text-red-400 text-xs font-semibold">
                {error}
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Email Address</label>
              <div className="relative flex items-center">
                <Mail className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
                <input
                  type="email"
                  required
                  placeholder="e.g. client@houseofset.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Password</label>
                <div 
                  onClick={() => router.push('/forgot-password')} 
                  className="text-[10px] text-gold-500/80 hover:text-gold-500 hover:underline uppercase font-bold cursor-pointer"
                >
                  Forgot Password?
                </div>
              </div>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 h-4 w-4 text-gold-500/80" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-obsidian-950 border border-gold-500/20 rounded-lg pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 text-gray-500 hover:text-gold-500"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 text-obsidian-950 font-bold uppercase tracking-wider text-xs py-3.5 rounded-lg shadow shadow-gold-500/10 hover:shadow-gold-500/25 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>

          </form>

          {/* Dev tips info bar */}
          <div className="mt-6 pt-4 border-t border-gray-900 text-center text-[12px] text-gray-500 leading-normal space-y-1">
            <p>Don't have an account? <span onClick={() => router.push('/register')} className="text-gold-500 hover:underline font-bold cursor-pointer">Register Account</span></p>
            <div className="flex items-center justify-center space-x-1 text-gold-500/60 font-semibold pt-2">
              <ShieldCheck className="h-3 w-3" />
              <span>Offline dev test: password123</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
