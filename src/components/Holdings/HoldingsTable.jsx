import React, { useState, useMemo } from "react";
import { AssetRow } from "./AssetRow";
import { ChevronUp, ChevronDown, ChevronRight } from "lucide-react";

export const HoldingsTable = ({
  holdings,
  selectedIds,
  onToggle,
  onToggleAll,
}) => {
  const [showAll, setShowAll] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // 1. Sorting Logic
  const sortedHoldings = useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        // Access nested stcg.gain
        if (a.stcg.gain < b.stcg.gain) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a.stcg.gain > b.stcg.gain) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  // 2. View More Logic
  const displayedHoldings = showAll
    ? sortedHoldings
    : sortedHoldings.slice(0, 5);

  const requestSort = () => {
    let direction = "asc";
    if (sortConfig.key === "stcg" && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key: "stcg", direction });
  };

  return (
    <div className="space-y-4">
      <div className="w-full overflow-x-auto rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-gray-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-[11px] uppercase font-bold">
              <th className="p-4 w-12">
                <input
                  type="checkbox"
                  onChange={onToggleAll}
                  checked={
                    holdings.length > 0 && selectedIds.size === holdings.length
                  }
                  className="accent-blue-600"
                />
              </th>
              <th className="p-4">Asset</th>
              <th className="p-4">Holdings</th>
              <th className="p-4">Current Price</th>

              {/* Sortable Column Header */}
              <th
                className="p-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors group"
                onClick={requestSort}
              >
                <div className="flex items-center gap-1">
                  Short-Term Gain
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    {sortConfig.key === "stcg" ? (
                      sortConfig.direction === "asc" ? (
                        <ChevronUp size={14} />
                      ) : (
                        <ChevronDown size={14} />
                      )
                    ) : (
                      <ChevronDown size={14} className="text-slate-300" />
                    )}
                  </span>
                </div>
              </th>

              <th className="p-4">Long-Term Gain</th>
              <th className="p-4">Amount to Sell</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
            {displayedHoldings.map((asset) => {
              const uniqueId = `${asset.coin}-${asset.coinName}`;
              return (
                <AssetRow
                  key={uniqueId}
                  asset={asset}
                  isSelected={selectedIds.has(uniqueId)}
                  onToggle={() => onToggle(uniqueId)}
                />
              );
            })}
          </tbody>
        </table>
      </div>

      {/* View All Button */}
      {holdings.length > 5 && (
        <div className="flex justify-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-all"
          >
            {showAll ? "Show Less" : `View All Holdings (${holdings.length})`}
            {!showAll && <ChevronRight size={16} />}
          </button>
        </div>
      )}
    </div>
  );
};
