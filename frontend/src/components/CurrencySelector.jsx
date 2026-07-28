import React, { useState, useEffect } from 'react';
import useCurrency from '../hooks/useCurrency';
import useAuth from '../hooks/useAuth';

const CurrencySelector = () => {
  const { currency, changeCurrency, supportedCurrencies } = useCurrency();
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (user?.defaultCurrency) {
      const userCurrency = supportedCurrencies.find(c => c.code === user.defaultCurrency);
      changeCurrency(userCurrency);
    }
  }, [user]);

  const handleSelect = (code) => {
    changeCurrency(code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-[#0D9488] text-white rounded-md hover:bg-[#0F766E] dark:bg-[#14B8A6] dark:text-gray-900 dark:hover:bg-[#0D9488] transition-colors"
      >
        <span>{currency.flag}</span>
        <span className="font-medium text-sm">{currency.code}</span>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1C1917] rounded-md shadow-sm border border-black/5 dark:border-white/5 z-20">
          <ul className="py-1">
            {supportedCurrencies.map(curr => (
              <li 
                key={curr.code} 
                onClick={() => handleSelect(curr.code)}
                className="flex items-center gap-3 px-4 py-2 text-sm text-[#1C1917]/80 dark:text-[#FDFBF7]/80 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
              >
                <span>{curr.flag}</span>
                <span>{curr.name} ({curr.code})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CurrencySelector;