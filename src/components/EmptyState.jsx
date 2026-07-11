import React from 'react';
import { ClipboardList } from 'lucide-react';

export default function EmptyState({ clearFilters }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-200 bg-slate-50/50 py-20 px-6 text-center dark:border-slate-700/50 dark:bg-slate-800/20 transition-all">
      <div className="mb-6 rounded-3xl bg-white dark:bg-slate-800 p-5 shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
        <ClipboardList size={48} className="text-primary/70 dark:text-primary/60" />
      </div>
      <h3 className="mb-3 text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
        No tasks found
      </h3>
      <p className="mb-8 max-w-sm text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
        It looks like you don't have any tasks matching your current filters. Add a new task or adjust your search to see results.
      </p>
      {clearFilters && (
        <button
          onClick={clearFilters}
          className="rounded-xl bg-slate-800 dark:bg-slate-200 px-6 py-2.5 text-sm font-bold text-white dark:text-slate-900 shadow-lg shadow-slate-200 dark:shadow-none transition-all hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}
