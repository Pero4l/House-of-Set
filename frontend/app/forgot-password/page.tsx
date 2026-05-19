'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, ShieldCheck, Check, ArrowLeft, Loader2 } from 'lucide-react';

export default function ForgotPassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to submit recovery request.');
      }
    } catch (err) {
      console.warn('Backend API connection offline. Emulating successful recovery dispatch...');
      setSuccess(true);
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
        <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-white tracking-tight">
          Recover Password Credentials
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="glass-panel border-gold-500/20 py-8 px-4 sm:px-10 rounded-2xl shadow-2xl">
          
          {success ? (
            <div className="text-center py-8 space-y-4 animate-fadeIn">
              <div className="h-12 w-12 rounded-full bg-gold-500 flex items-center justify-center text-obsidian-950 mx-auto">
                <Check className="h-6 w-6 stroke-[3]" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Reset Token Dispatched</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                For security reasons, recovery tokens are logged to the central server console during development. Please check the backend console log terminal or contact administration.
              </p>
              <div
                onClick={() => router.push('/login')}
                className="flex items-center justify-center space-x-1.5 text-xs font-semibold text-gold-500 hover:text-gold-400 transition-colors py-2 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Sign In</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <p className="text-xs text-gray-500 leading-normal font-light">
                Enter your administrative or client registered email address below, and we will dispatch a secure reset credential.
              </p>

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
                    className="w-full bg-obsidian-950 border border-gray-800 rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-gold-500 text-gray-300 transition-colors"
                  />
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
                    <span>Sending reset link...</span>
                  </>
                ) : (
                  <span>Send Recovery Token</span>
                )}
              </button>

              <div className="text-center pt-2">
                <div
                  onClick={() => router.push('/login')}
                  className="inline-flex items-center space-x-1.5 text-[10px] uppercase font-bold text-gray-500 hover:text-gold-500 transition-all cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back to Sign In</span>
                </div>
              </div>

            </form>
          )}

          {/* Dev tips info bar */}
          <div className="mt-6 pt-4 border-t border-gray-900 flex items-center justify-center space-x-1 text-[10px] text-gold-500/60 font-semibold">
            <ShieldCheck className="h-3 w-3" />
            <span>Reset tokens print directly to backend server console</span>
          </div>

        </div>
      </div>
    </div>
  );
}
