import React from 'react';
import { Moon, Sun, Bell, Search, User, Focus } from 'lucide-react';

export default function Header({ isDarkMode, toggleTheme, searchQuery, setSearchQuery, focusMode, setFocusMode }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <header className="py-4 px-6 lg:px-8 border-b border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl flex flex-col sm:flex-row items-center justify-between gap-4 z-10 sticky top-0 shadow-[0_4px_30px_rgb(0,0,0,0.02)] dark:shadow-[0_4px_30px_rgb(0,0,0,0.05)] transition-colors duration-300">
      {/* Spacer to push title right on mobile due to absolute hamburger menu */}
      <div className="flex-1 min-w-0 pr-4 flex flex-col w-full sm:w-auto items-center sm:items-start pl-14 sm:pl-16 xl:pl-0">
        <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 truncate w-full text-center sm:text-left">
          {getGreeting()}, User
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block font-medium w-full text-center sm:text-left">
          Let's make today productive.
        </p>
      </div>

      <div className="flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-4 w-full sm:w-auto">
        {/* Search Bar */}
        <div className="hidden md:flex relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-48 lg:w-64 pl-10 pr-4 py-2 bg-slate-100/80 dark:bg-slate-800/80 border border-transparent rounded-full text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary/50 focus:bg-white dark:focus:bg-slate-950 transition-all text-slate-700 dark:text-slate-200 shadow-sm"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-3 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white dark:border-slate-900 shadow-sm"></span>
        </button>

        {/* Focus Mode Toggle */}
        <button
          onClick={() => setFocusMode(!focusMode)}
          className={`p-3 rounded-full transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-warning/50 ${
            focusMode
              ? 'bg-warning/10 text-warning hover:bg-warning/20'
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary'
          }`}
          title="Toggle Focus Mode"
        >
          <Focus size={20} className={focusMode ? 'animate-pulse' : ''} />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-3 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary dark:hover:text-primary transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Avatar */}
        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px] shadow-md ml-2 cursor-pointer transition-transform hover:scale-110">
          <div className="h-full w-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center overflow-hidden">
             <User size={20} className="text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}
