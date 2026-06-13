import React from 'react';
import { BiErrorCircle } from 'react-icons/bi';
import { useTheme } from '../../context/ThemeContext';

export function ErrorState({ message = 'Something went wrong.', submessage = 'Please try again later.', onRetry }) {
  const { isDark } = useTheme();

  return (
    <div
      className={`max-w-md mx-auto my-12 p-8 rounded-2xl text-center shadow-xl border animate-pop-in ${
        isDark
          ? 'bg-slate-900/80 border-slate-800 text-slate-200'
          : 'bg-white border-slate-200 text-slate-800'
      }`}
    >
      <BiErrorCircle className="mx-auto text-6xl text-red-600 mb-4 animate-pulse" />
      <h3 className="text-xl font-bold mb-2">{message}</h3>
      <p className="text-slate-400 text-sm mb-6">{submessage}</p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
        >
          Retry
        </button>
      )}
    </div>
  );
}
export default ErrorState;
