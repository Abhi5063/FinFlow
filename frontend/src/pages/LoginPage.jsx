import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import PasswordInput from '../components/PasswordInput';
import { HiArrowRight } from 'react-icons/hi';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen mesh-bg px-4 py-8">
      {/* Brand */}
      <Link 
        to="/" 
        className="text-4xl font-serif font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-12 hover:opacity-80 transition-opacity tracking-tight" 
      >
        FinFlow.
      </Link>

      {/* Modern Login Card */}
      <div className="px-8 py-10 bg-white dark:bg-[#1C1917] border border-black/5 dark:border-white/5 rounded-xl shadow-sm w-full max-w-md">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2 tracking-tight">Log in to your account</h3>
          <p className="text-[#1C1917]/60 dark:text-[#FDFBF7]/60 text-sm">Welcome back to FinFlow</p>
        </div>

        {serverError && (
          <div className="mb-6 p-3 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50">
            <p className="text-sm text-red-600 dark:text-red-400 text-center font-medium">{serverError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#1C1917] dark:text-[#FDFBF7]" htmlFor="email">
              Email address
            </label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              className="w-full px-3 py-2.5 bg-white dark:bg-[#292524] border border-black/10 dark:border-white/10 rounded-lg text-[#0F172A] dark:text-[#F8FAFC] placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 focus:border-[#0D9488] transition-all shadow-sm" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#1C1917] dark:text-[#FDFBF7]" htmlFor="password">
              Password
            </label>
            <PasswordInput 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2.5 bg-white dark:bg-[#292524] border border-black/10 dark:border-white/10 rounded-lg text-[#0F172A] dark:text-[#F8FAFC] placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 focus:border-[#0D9488] transition-all shadow-sm"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full mt-2 px-4 py-2.5 bg-[#0F172A] text-white dark:bg-[#F8FAFC] dark:text-[#0F172A] rounded-lg font-medium shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F172A] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-[#1C1917]/60 dark:text-[#FDFBF7]/60">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-[#0D9488] hover:text-[#0F766E] dark:text-[#14B8A6] dark:hover:text-[#2DD4BF] transition-colors">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}