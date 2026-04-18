import React from "react";
import { formatCurrency, formatNumber } from "../../utils/formatters";

export const AssetRow = ({ asset, isSelected, onToggle }) => {
  const {
    coin,
    coinName,
    logo,
    totalHolding,
    averageBuyPrice,
    currentPrice,
    stcg,
    ltcg,
  } = asset;

  return (
    <tr
      className={`
      border-b dark:border-slate-800 transition-colors duration-150
      ${isSelected ? "bg-blue-50/50 dark:bg-blue-900/10" : "hover:bg-gray-50/80 dark:hover:bg-slate-800/40"}
    `}
    >
      <td className="p-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          className="w-4 h-4 rounded border-gray-300 accent-blue-600 cursor-pointer"
        />
      </td>

      {/* Column: Asset (Logo, Symbol, Name) */}
      <td className="p-4">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt={coin}
            className="w-8 h-8 rounded-full bg-gray-50 dark:bg-slate-700 p-0.5"
          />
          <div className="min-w-0">
            <p className="font-bold text-slate-900 dark:text-white leading-tight">
              {coin}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
              {coinName}
            </p>
          </div>
        </div>
      </td>

      {/* Column: Holdings & Avg Buy Price */}
      <td className="p-4 text-sm">
        <p className="font-medium dark:text-slate-200">
          {formatNumber(totalHolding, 4)} {coin}
        </p>
        <p className="text-xs text-slate-400 italic">
          Avg: {formatCurrency(averageBuyPrice)}
        </p>
      </td>

      {/* Column: Current Price */}
      <td className="p-4 text-sm font-medium dark:text-slate-200">
        {formatCurrency(currentPrice)}
      </td>

      {/* Column: Short-Term Gain (Color coded) */}
      <td className="p-4 text-sm">
        <p
          className={`font-bold ${stcg.gain < 0 ? "text-red-500" : "text-emerald-500"}`}
        >
          {stcg.gain > 0 ? "+" : ""}
          {formatCurrency(stcg.gain)}
        </p>
        <p className="text-[10px] text-slate-400 font-mono">
          Bal: {formatNumber(stcg.balance, 4)}
        </p>
      </td>

      {/* Column: Long-Term Gain (Color coded) */}
      <td className="p-4 text-sm">
        <p
          className={`font-bold ${ltcg.gain < 0 ? "text-red-500" : "text-emerald-500"}`}
        >
          {ltcg.gain > 0 ? "+" : ""}
          {formatCurrency(ltcg.gain)}
        </p>
        <p className="text-[10px] text-slate-400 font-mono">
          Bal: {formatNumber(ltcg.balance, 4)}
        </p>
      </td>

      {/* Column: Amount to Sell (Populates on selection) */}
      <td className="p-4 text-sm font-bold">
        {isSelected ? (
          <div className="flex flex-col items-start animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="text-blue-600 dark:text-blue-400">
              {formatNumber(totalHolding, 4)} {coin}
            </span>
            <span className="text-[9px] text-blue-400 dark:text-blue-500 uppercase tracking-tighter">
              Ready to sell
            </span>
          </div>
        ) : (
          <span className="text-slate-300 dark:text-slate-700 font-light">
            —
          </span>
        )}
      </td>
    </tr>
  );
};
