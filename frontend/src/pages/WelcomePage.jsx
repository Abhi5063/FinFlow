import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import ThemeToggle from '../components/ThemeToggle';

const ChartIcon = () => (
  <svg className="h-6 w-6 text-[#0D9488] dark:text-[#14B8A6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const ReceiptIcon = () => (
  <svg className="h-6 w-6 text-[#F59E0B] dark:text-[#FBBF24]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const ShieldIcon = () => (
  <svg className="h-6 w-6 text-[#3B82F6] dark:text-[#60A5FA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11V7.5l4-2.222 4 2.222V11c0 .128-.003.256-.01.383M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const WalletIcon = () => (
  <svg className="h-6 w-6 text-[#10B981] dark:text-[#34D399]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

export default function WelcomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen transition-colors duration-500 overflow-x-hidden bg-[#FDFBF7] dark:bg-[#1C1917] mesh-bg">
      {/* Refined Navigation */}
      <nav className="fixed w-full z-50 bg-[#FDFBF7]/80 dark:bg-[#1C1917]/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/" className="text-2xl font-serif font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            FinFlow.
          </Link>
          <div className="flex items-center gap-8">
            <ThemeToggle />
            <div className="flex items-center gap-6 text-sm font-medium">
              {user ? (
                <>
                  <Link to="/dashboard" className="text-[#1C1917]/70 hover:text-[#0D9488] dark:text-[#FDFBF7]/70 dark:hover:text-[#14B8A6] transition-colors">
                    Dashboard
                  </Link>
                  <button onClick={logout} className="text-[#1C1917]/70 hover:text-[#0D9488] dark:text-[#FDFBF7]/70 dark:hover:text-[#14B8A6] transition-colors">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-[#1C1917]/70 hover:text-[#0D9488] dark:text-[#FDFBF7]/70 dark:hover:text-[#14B8A6] transition-colors">
                    Log in
                  </Link>
                  <Link to="/register" className="pulse-cta px-5 py-2 text-sm">
                    Start Now
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-40 pb-24 px-6 max-w-7xl mx-auto min-h-screen flex flex-col">
        {/* Editorial Hero Section */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start pt-10">
          <div className="flex-1 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 to-amber-500/10 blur-2xl rounded-full"></div>
            <h1 className="relative text-6xl lg:text-8xl font-serif font-medium leading-[1.05] tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              Clarity <br />
              in every <br />
              transaction.
            </h1>
          </div>
          
          <div className="flex-1 lg:pt-8 flex flex-col items-start relative">
            <p className="text-xl lg:text-2xl text-[#1C1917]/70 dark:text-[#FDFBF7]/70 font-light leading-relaxed max-w-lg mb-10">
              An editorial approach to personal finance. Track your spending, analyze trends, and achieve your goals with unparalleled simplicity.
            </p>
            
            <div className="flex gap-4">
              {user ? (
                <Link to="/dashboard" className="pulse-cta px-8 py-4 text-sm tracking-wide uppercase">
                  Open Dashboard
                </Link>
              ) : (
                <Link to="/register" className="pulse-cta px-8 py-4 text-sm tracking-wide uppercase">
                  Start for Free
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Asymmetrical Features (No Cards) */}
        <div className="mt-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 border-t border-black/5 dark:border-white/5 pt-16">
          
          <div className="flex flex-col group">
            <div className="mb-6 h-12 w-12 flex items-center justify-center bg-[#FDFBF7] border border-[#0D9488]/20 dark:bg-[#292524] dark:border-[#14B8A6]/20 rounded-lg group-hover:bg-[#0D9488]/10 dark:group-hover:bg-[#14B8A6]/10 transition-colors">
              <ChartIcon />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-3">Visual Analytics</h3>
            <p className="text-[#1C1917]/70 dark:text-[#FDFBF7]/70 font-light leading-relaxed text-sm">
              Understand your spending patterns at a glance with refined, interactive charts devoid of clutter.
            </p>
          </div>

          <div className="flex flex-col group md:mt-12">
            <div className="mb-6 h-12 w-12 flex items-center justify-center bg-[#FDFBF7] border border-[#F59E0B]/20 dark:bg-[#292524] dark:border-[#FBBF24]/20 rounded-lg group-hover:bg-[#F59E0B]/10 dark:group-hover:bg-[#FBBF24]/10 transition-colors">
              <ReceiptIcon />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-3">Smart OCR</h3>
            <p className="text-[#1C1917]/70 dark:text-[#FDFBF7]/70 font-light leading-relaxed text-sm">
              Scan receipts instantly. Our intelligent system extracts totals and categorizes expenses automatically.
            </p>
          </div>

          <div className="flex flex-col group">
            <div className="mb-6 h-12 w-12 flex items-center justify-center bg-[#FDFBF7] border border-[#10B981]/20 dark:bg-[#292524] dark:border-[#34D399]/20 rounded-lg group-hover:bg-[#10B981]/10 dark:group-hover:bg-[#34D399]/10 transition-colors">
              <WalletIcon />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-3">Budget Goals</h3>
            <p className="text-[#1C1917]/70 dark:text-[#FDFBF7]/70 font-light leading-relaxed text-sm">
              Set custom limits and track progress effortlessly without relying on complex spreadsheets.
            </p>
          </div>

          <div className="flex flex-col group md:mt-12">
            <div className="mb-6 h-12 w-12 flex items-center justify-center bg-[#FDFBF7] border border-[#3B82F6]/20 dark:bg-[#292524] dark:border-[#60A5FA]/20 rounded-lg group-hover:bg-[#3B82F6]/10 dark:group-hover:bg-[#60A5FA]/10 transition-colors">
              <ShieldIcon />
            </div>
            <h3 className="text-xl font-serif font-medium text-[#0F172A] dark:text-[#F8FAFC] mb-3">Uncompromised Security</h3>
            <p className="text-[#1C1917]/70 dark:text-[#FDFBF7]/70 font-light leading-relaxed text-sm">
              Your financial data is encrypted and secure. We maintain the highest standards of privacy.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}