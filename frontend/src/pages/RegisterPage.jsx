import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import PasswordInput from '../components/PasswordInput';
import { HiCheckCircle, HiXCircle } from 'react-icons/hi';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();

  const getPasswordStrength = () => {
    if (!password) return null;
    const hasLength = password.length >= 8 && password.length <= 16;
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    const hasSymbol = /[\W_]/.test(password);
    
    const criteria = [hasLength, hasLetter, hasDigit, hasSymbol];
    const metCriteria = criteria.filter(Boolean).length;
    
    return {
      hasLength,
      hasLetter,
      hasDigit,
      hasSymbol,
      strength: metCriteria
    };
  };

  const passwordStrength = getPasswordStrength();

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      newErrors.email = 'Please enter a valid email address.';
    } else {
      const domain = email.split('@')[1];
      const blockedDomains = ['example.com', 'test.com', 'invalid.com'];
      if (blockedDomains.includes(domain)) {
        newErrors.email = 'This email domain is not allowed.';
      }
    }

    if (password.length < 8 || password.length > 16) {
      newErrors.password = 'Password must be 8-16 characters long.';
    } else {
      const passwordRegex = /^(?=.*\d)(?=.*[a-zA-Z])(?=.*[\W_])/;
      if (!passwordRegex.test(password)) {
        newErrors.password = 'Password must contain an alphabet, a digit, and a symbol.';
      }
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsLoading(true);
    
    try {
      await signup(email, password);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const PasswordCriterion = ({ met, text }) => (
    <div className="flex items-center gap-2 text-xs">
      {met ? (
        <HiCheckCircle className="h-4 w-4 text-[#0D9488] dark:text-[#14B8A6] flex-shrink-0" />
      ) : (
        <HiXCircle className="h-4 w-4 text-[#1C1917]/20 dark:text-[#FDFBF7]/20 flex-shrink-0" />
      )}
      <span className={`${met ? 'text-[#1C1917] dark:text-[#FDFBF7]' : 'text-[#1C1917]/50 dark:text-[#FDFBF7]/50'}`}>
        {text}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen mesh-bg px-4 py-8">
      {/* Brand */}
      <Link 
        to="/" 
        className="text-4xl font-serif font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-12 hover:opacity-80 transition-opacity tracking-tight" 
      >
        FinFlow.
      </Link>

      {/* Modern Register Card */}
      <div className="px-8 py-10 bg-white dark:bg-[#1C1917] border border-black/5 dark:border-white/5 rounded-xl shadow-sm w-full max-w-md">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2 tracking-tight">Create an account</h3>
          <p className="text-[#1C1917]/60 dark:text-[#FDFBF7]/60 text-sm">Start managing your finances today</p>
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
              className={`w-full px-3 py-2.5 bg-white dark:bg-[#292524] border ${errors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-black/10 dark:border-white/10 focus:ring-[#0D9488]/50 focus:border-[#0D9488]'} rounded-lg text-[#0F172A] dark:text-[#F8FAFC] placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[#1C1917] dark:text-[#FDFBF7]" htmlFor="password">
              Password
            </label>
            <PasswordInput 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              className={`w-full px-3 py-2.5 bg-white dark:bg-[#292524] border ${errors.password ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-black/10 dark:border-white/10 focus:ring-[#0D9488]/50 focus:border-[#0D9488]'} rounded-lg text-[#0F172A] dark:text-[#F8FAFC] placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              placeholder="••••••••"
            />
            
            {password && passwordStrength && (
              <div className="mt-3 p-3 bg-[#FDFBF7] dark:bg-[#292524]/50 rounded-lg border border-black/5 dark:border-white/5">
                <div className="space-y-1.5">
                  <PasswordCriterion met={passwordStrength.hasLength} text="8-16 characters" />
                  <PasswordCriterion met={passwordStrength.hasLetter} text="At least one letter" />
                  <PasswordCriterion met={passwordStrength.hasDigit} text="At least one number" />
                  <PasswordCriterion met={passwordStrength.hasSymbol} text="At least one symbol" />
                </div>
                <div className="mt-3 flex gap-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        passwordStrength.strength >= level
                          ? passwordStrength.strength === 4
                            ? 'bg-[#0D9488] dark:bg-[#14B8A6]'
                            : passwordStrength.strength === 3
                            ? 'bg-[#F59E0B] dark:bg-[#FBBF24]'
                            : 'bg-red-500'
                          : 'bg-black/10 dark:bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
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
                Creating account...
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-[#1C1917]/60 dark:text-[#FDFBF7]/60">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#0D9488] hover:text-[#0F766E] dark:text-[#14B8A6] dark:hover:text-[#2DD4BF] transition-colors">
            Sign in
          </Link>
        </div>
      </div>
      
      <p className="mt-8 text-xs text-[#1C1917]/40 dark:text-[#FDFBF7]/40 text-center">
        By signing up, you agree to our Terms & Privacy Policy
      </p>
    </div>
  );
}