import React from "react";
import { formatCurrency } from "../../utils/formatters";

export const GainCard = ({
  title,
  gains,
  total,
  isAfter = false,
  savings = 0,
}) => {
  
  if (!gains || !gains.stcg || !gains.ltcg) {
    return (
      <div className="p-6 rounded-2xl bg-slate-800 animate-pulse h-[300px] flex items-center justify-center">
        <p className="text-slate-500">Loading gains...</p>
      </div>
    );
  }

  const isBlue = isAfter;
  const netST = (gains.stcg.profits || 0) - (gains.stcg.losses || 0);
  const netLT = (gains.ltcg.profits || 0) - (gains.ltcg.losses || 0);

  return (
    <div
      className={`p-6 rounded-2xl shadow-xl transition-all duration-300 ${
        isBlue
          ? "bg-blue-600 text-white"
          : "bg-slate-900 text-white dark:bg-slate-800 shadow-slate-900/20"
      }`}
    >
      <h3 className="text-lg font-semibold mb-6 opacity-80">{title}</h3>

      <div className="grid grid-cols-2 gap-8">
        {/* Short Term */}
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">
            Short-term
          </p>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Profits</span>
            <span className="font-medium">
              {formatCurrency(gains.stcg.profits)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Losses</span>
            <span className="font-medium text-red-300">
              -{formatCurrency(gains.stcg.losses)}
            </span>
          </div>
          <div className="pt-2 border-t border-white/20 font-bold flex justify-between">
            <span>Net</span>
            <span>{formatCurrency(netST)}</span>
          </div>
        </div>

        {/* Long Term */}
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">
            Long-term
          </p>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Profits</span>
            <span className="font-medium">
              {formatCurrency(gains.ltcg.profits)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Losses</span>
            <span className="font-medium text-red-300">
              -{formatCurrency(gains.ltcg.losses)}
            </span>
          </div>
          <div className="pt-2 border-t border-white/20 font-bold flex justify-between">
            <span>Net</span>
            <span>{formatCurrency(netLT)}</span>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-black/10 rounded-xl flex justify-between items-center border border-white/5">
        <span className="text-sm font-medium opacity-80">
          {isAfter ? "Effective Capital Gains" : "Realised Capital Gains"}
        </span>
        <span className="text-2xl font-bold">{formatCurrency(total || 0)}</span>
      </div>

      {savings > 0 && isAfter && (
        <div className="mt-4 flex items-center gap-2 bg-white/10 p-3 rounded-lg text-xs font-semibold animate-bounce">
          <span>🎉</span>
          <span>
            Your taxable gains reduced by{" "}
            <span className="underline">{formatCurrency(savings)}</span>
          </span>
        </div>
      )}
    </div>
  );
};
