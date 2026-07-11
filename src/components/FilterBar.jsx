import React from 'react';
import { Filter, ArrowUpDown } from 'lucide-react';

export default function FilterBar({ filter, setFilter, sortOrder, setSortOrder }) {
  const filters = ['All', 'Active', 'Completed', 'High Priority', 'Medium Priority', 'Low Priority'];
  const sortOptions = ['Newest First', 'Oldest First', 'A-Z', 'Z-A', 'Due Date'];

  return (
    <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white/50 dark:bg-slate-900/50 p-2 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
      {/* Filters */}
      <div className="flex flex-1 items-center gap-3 flex-wrap">
        <Filter className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 border min-h-[44px] flex items-center justify-center ${
                filter === f
                  ? 'bg-slate-800 border-slate-800 text-white shadow-md dark:bg-slate-200 dark:border-slate-200 dark:text-slate-900 scale-105'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Sorting */}
      <div className="flex items-center gap-3 shrink-0">
        <ArrowUpDown className="h-4 w-4 text-slate-400" />
        <div className="relative">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="appearance-none w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-4 pr-10 text-sm font-medium text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 transition-all cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
