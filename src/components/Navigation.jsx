import React from "react";
import { Sun, Moon } from "lucide-react";

export const Navigation = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="flex justify-between items-center py-6">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <span className="text-white font-bold text-xl italic tracking-tighter">
            K
          </span>
        </div>
        <span className="text-xl font-extrabold dark:text-white tracking-tight">
          KoinX
        </span>
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-2.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-gray-200 dark:border-slate-700 hover:ring-2 hover:ring-blue-500/20 transition-all"
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 text-slate-600 fill-slate-600" />
        )}
      </button>
    </nav>
  );
};
