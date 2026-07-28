import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import CurrencySelector from './CurrencySelector';
import ThemeToggle from './ThemeToggle';

const Layout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const getNavLinkClass = ({ isActive }) => {
    const baseClasses = 'px-3 py-2 text-sm font-medium transition-colors duration-200 border-b-2';
    if (isActive) {
      return `${baseClasses} border-[#0D9488] dark:border-[#14B8A6] text-[#0D9488] dark:text-[#14B8A6]`;
    }
    return `${baseClasses} border-transparent text-[#1C1917]/70 dark:text-[#FDFBF7]/70 hover:text-[#0D9488] dark:hover:text-[#14B8A6]`;
  };

  const handleClick = (e) => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#1C1917] text-[#1C1917] dark:text-[#FDFBF7] transition-colors duration-500 mesh-bg">
      <nav className="sticky top-0 z-50 bg-[#FDFBF7]/80 dark:bg-[#1C1917]/80 backdrop-blur-xl border-b border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span
                onClick={handleClick}
                className="font-serif font-bold text-2xl cursor-pointer text-[#0F172A] dark:text-[#F8FAFC]"
                title="Go to home"
              >
                FinFlow.
              </span>

              <div className="hidden lg:block">
                <div className="ml-12 flex items-baseline space-x-6">
                  <NavLink to="/dashboard" className={getNavLinkClass}>
                    Dashboard
                  </NavLink>
                  <NavLink to="/transactions" className={getNavLinkClass}>
                    Transactions
                  </NavLink>
                  <NavLink to="/receipts" className={getNavLinkClass}>
                    Receipts
                  </NavLink>
                  <NavLink to="/settings" className={getNavLinkClass}>
                    Settings
                  </NavLink>
                  <NavLink to="/budgets" className={getNavLinkClass}>
                    Budgets
                  </NavLink>
                  <NavLink
                    to="/recurring-transactions"
                    className={getNavLinkClass}
                  >
                    Recurring
                  </NavLink>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <ThemeToggle />
              <CurrencySelector />
              <button
                onClick={logout}
                className="text-sm font-medium text-[#1C1917]/70 dark:text-[#FDFBF7]/70 hover:text-[#0D9488] dark:hover:text-[#14B8A6] transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <div className="max-w-7xl mx-auto py-10 px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
