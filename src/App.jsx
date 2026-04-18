import React, { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { SummarySection } from "./components/Dashboard/SummarySection";
import { HoldingsTable } from "./components/Holdings/HoldingsTable";
import { useHarvestingLogic } from "./hooks/useHarvestingLogic";
import { fetchHoldings, fetchCapitalGains } from "./services/mockApi";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [holdings, setHoldings] = useState([]);
  const [initialGains, setInitialGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  // 1. Theme Sync with Tailwind 'dark' class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  // 2. Data Initialization
  useEffect(() => {
    const initApp = async () => {
      try {
        const [hData, gData] = await Promise.all([
          fetchHoldings(),
          fetchCapitalGains(),
        ]);

        setHoldings(hData);

        const actualGains = gData.capitalGains || gData;
        setInitialGains(actualGains);
      } catch (error) {
        console.error("Failed to load tax data:", error);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, []);

  const {
    after: postGains,
    preRealized: preTotal,
    postRealized: postTotal,
    savings,
  } = useHarvestingLogic(initialGains, holdings, selectedIds);

  // 4. Checkbox Handlers
  const toggleOne = (id) => {
    const next = new Set(selectedIds);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelectedIds(next);
  };

  const toggleAll = () => {
    if (selectedIds.size === holdings.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(holdings.map((h) => `${h.coin}-${h.coinName}`)));
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium animate-pulse">
          Syncing Financial Records...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />

        <header className="mb-8 pt-4">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            Tax Optimisation
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Select holdings to simulate tax savings through loss harvesting.
          </p>
        </header>

        <main className="space-y-10">
          {/* Summary Cards Section */}
          <SummarySection
            initialGains={initialGains}
            postGains={postGains}
            preTotal={preTotal}
            postTotal={postTotal}
            savings={savings}
          />

          {/* Holdings List Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold dark:text-white">
              Your Holdings
            </h3>
            <HoldingsTable
              holdings={holdings}
              selectedIds={selectedIds}
              onToggle={toggleOne}
              onToggleAll={toggleAll}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
