'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useCurrency } from '@/hooks/useCurrency';

/**
 * Currency Selector Component
 * Displays in header and allows users to select their preferred currency
 * Features:
 * - Dropdown with available currencies
 * - Loading state while detecting
 * - Persists selection to localStorage
 */
export default function CurrencySelector() {
  const { currency, symbol, setCurrency, isLoading, availableCurrencies } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCurrencyChange = (newCurrency) => {
    setCurrency(newCurrency);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Main button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200
          ${
            isLoading
              ? 'bg-gray-100 border-gray-200 cursor-not-allowed text-gray-400'
              : 'bg-white border-gray-300 hover:border-blue-500 hover:shadow-md text-gray-700'
          }
          focus:outline-none focus:ring-2 focus:ring-blue-500
        `}
      >
        {isLoading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm font-medium">Detecting...</span>
          </>
        ) : (
          <>
            <span className="text-lg font-semibold">{symbol}</span>
            <span className="text-sm font-medium">{currency}</span>
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </>
        )}
      </button>

      {/* Dropdown menu */}
      {isOpen && !isLoading && (
        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-300 rounded-lg shadow-lg z-50 overflow-hidden">
          {availableCurrencies.map((curr) => (
            <button
              key={curr}
              onClick={() => handleCurrencyChange(curr)}
              className={`
                w-full px-4 py-3 text-left text-sm font-medium transition-colors duration-150
                ${
                  currency === curr
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <span className="text-lg mr-2">
                {curr === 'INR' ? '₹' : curr === 'USD' ? '$' : curr}
              </span>
              {curr}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
