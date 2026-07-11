import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  CheckSquare, Calendar as CalendarIcon, Inbox, CheckCircle2,
  Clock, Plus, CircleDot, Focus, ChevronLeft, ChevronRight,
  Sun, Moon, Menu, X, Settings, MoreVertical, Edit2, Palette, Trash2
} from 'lucide-react';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Tooltip Component
const Tooltip = ({ children, text, show = true, position = 'right' }) => {
  if (!show) return children;
  
  return (
    <div className="group relative flex items-center justify-center">
      {children}
      <div className={cn(
        "absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50",
        position === 'right' ? "left-full ml-3" : "top-full mt-2"
      )}>
        <div className="bg-slate-800 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
          {text}
        </div>
      </div>
    </div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ value }) => {
  return (
    <div className="relative h-5 overflow-hidden flex items-center bg-slate-100 dark:bg-slate-800 rounded-md px-1.5 min-w-[20px] justify-center">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3, type: 'spring', bounce: 0.4 }}
          className="text-[10px] font-bold text-slate-600 dark:text-slate-300 absolute"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default function Sidebar({ 
  tasks = [],
  currentView, 
  setCurrentView, 
  focusMode, 
  setFocusMode,
  setShowAddTaskModal,
  categories,
  setCategories,
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  isDarkMode,
  toggleTheme
}) {
  const [contextMenu, setContextMenu] = useState(null);
  const sidebarRef = useRef(null);

  // Close mobile menu if window resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsMobileMenuOpen]);

  // Click outside context menu to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (contextMenu && !e.target.closest('.context-menu')) {
        setContextMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [contextMenu]);

  // Task Counts
  const allCount = tasks.filter(t => !t.completed).length;
  const todayCount = tasks.filter(t => t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString() && !t.completed).length;
  const upcomingCount = tasks.filter(t => t.dueDate && new Date(t.dueDate) > new Date() && !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progressPercent = totalTasks === 0 ? 0 : Math.round((completedCount / totalTasks) * 100);

  const navItems = [
    { id: 'all', label: 'All Tasks', icon: <Inbox size={18} />, count: allCount },
    { id: 'today', label: 'Today', icon: <CalendarIcon size={18} />, count: todayCount },
    { id: 'upcoming', label: 'Upcoming', icon: <Clock size={18} />, count: upcomingCount },
    { id: 'completed', label: 'Completed', icon: <CheckCircle2 size={18} />, count: completedCount },
  ];

  const handleCategoryRightClick = (e, cat) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      category: cat
    });
  };

  const handleRipple = (e) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.className = 'absolute bg-white/30 rounded-full animate-ripple pointer-events-none transform -translate-x-1/2 -translate-y-1/2 w-[200%] aspect-square';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header & Logo */}
      <div className="p-5 flex items-center justify-between">
        <Tooltip text="My Tasks" show={isSidebarCollapsed}>
          <div 
            onClick={() => {
               window.scrollTo({ top: 0, behavior: 'smooth' });
               const el = document.querySelector('main');
               if(el) el.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-blue-500 text-white shadow-lg shadow-primary/20 transition-transform duration-250 ease-out group-hover:rotate-[4deg] group-hover:shadow-primary/40 group-hover:scale-105">
              <CheckSquare size={22} strokeWidth={2.5} />
            </div>
            <AnimatePresence>
              {!isSidebarCollapsed && (
                <motion.div 
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden whitespace-nowrap"
                >
                  <h1 className="text-xl font-black tracking-tight text-slate-800 dark:text-slate-100">
                    TaskMaster
                  </h1>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Tooltip>

        <button 
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="hidden xl:flex p-2 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="xl:hidden p-2 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Add Task Button */}
      <div className="px-5 mb-6">
        <Tooltip text="Add Task (N)" show={isSidebarCollapsed}>
          <button 
            onClick={(e) => {
              handleRipple(e);
              setShowAddTaskModal(true);
            }}
            className={cn(
              "relative overflow-hidden w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl py-3 font-semibold transition-all duration-300 transform hover:scale-[1.03] hover:-translate-y-0.5 active:scale-95 shadow-md hover:shadow-[0_8px_20px_rgb(99,102,241,0.3)] group",
              isSidebarCollapsed ? "px-0" : "px-4"
            )}
          >
            <Plus size={20} className="transition-transform duration-300 group-hover:rotate-90 shrink-0" />
            {!isSidebarCollapsed && <span className="whitespace-nowrap">Add Task</span>}
            
            {/* Tooltip hint inline if expanded */}
            {!isSidebarCollapsed && (
              <span className="absolute right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 text-[10px] py-0.5 px-1.5 rounded">
                N
              </span>
            )}
          </button>
        </Tooltip>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 pb-4">
        {/* Main Navigation */}
        <div className="space-y-1 mb-8">
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 whitespace-nowrap"
              >
                Tasks
              </motion.p>
            )}
          </AnimatePresence>
          
          {navItems.map(item => {
            const isActive = currentView === item.id;
            return (
              <Tooltip key={item.id} text={item.label} show={isSidebarCollapsed}>
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group relative",
                    isActive 
                      ? 'bg-gradient-to-r from-primary/10 to-transparent dark:from-primary/20 text-primary' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1.5'
                  )}
                >
                  {/* Left accent bar for active state */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeNav"
                      className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-primary rounded-r-full" 
                    />
                  )}
                  
                  <div className={cn("shrink-0 transition-colors duration-300", isActive ? "text-primary" : "group-hover:text-primary")}>
                    {item.icon}
                  </div>
                  
                  {!isSidebarCollapsed && (
                    <>
                      <span className="flex-1 text-left whitespace-nowrap">{item.label}</span>
                      <AnimatedCounter value={item.count} />
                    </>
                  )}
                </button>
              </Tooltip>
            );
          })}
        </div>

        {/* Categories */}
        <div className="space-y-1 mb-8">
          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 whitespace-nowrap"
              >
                Categories
              </motion.p>
            )}
          </AnimatePresence>
          
          {categories.map(cat => {
            const catViewId = `category-${cat.name}`;
            const isActive = currentView === catViewId;
            const catCount = tasks.filter(t => t.category === cat.name && !t.completed).length;

            return (
              <Tooltip key={cat.id} text={cat.name} show={isSidebarCollapsed}>
                <button
                  onClick={() => setCurrentView(catViewId)}
                  onContextMenu={(e) => handleCategoryRightClick(e, cat)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-300 group relative",
                    isActive 
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold shadow-sm' 
                      : 'font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 hover:translate-x-1.5'
                  )}
                >
                  <CircleDot 
                    size={14} 
                    style={{ color: cat.color }} 
                    className="shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:drop-shadow-md" 
                  />
                  
                  {!isSidebarCollapsed && (
                    <>
                      <span className="flex-1 text-left whitespace-nowrap">{cat.name}</span>
                      {catCount > 0 && <AnimatedCounter value={catCount} />}
                    </>
                  )}
                </button>
              </Tooltip>
            );
          })}
        </div>
      </div>

      {/* Progress Card (Only visible when expanded) */}
      <AnimatePresence>
        {!isSidebarCollapsed && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, margin: 0, padding: 0 }}
            className="px-5 mb-6"
          >
            <div className="p-4 rounded-[1.25rem] bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/50 shadow-sm group relative overflow-hidden transition-colors">
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Progress</span>
                <span className="text-xs font-black text-slate-700 dark:text-slate-200">{progressPercent}%</span>
              </div>
              <div className="h-2 w-full bg-slate-200/80 dark:bg-slate-700/60 rounded-full overflow-hidden relative shadow-inner" title={`${completedCount} of ${totalTasks} tasks completed`}>
                <div 
                  className={cn(
                    "absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r",
                    progressPercent === 100 ? "from-success to-emerald-400 animate-celebrate shadow-[0_0_10px_rgba(16,185,129,0.5)]" : "from-primary to-primary/70"
                  )}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Footer (Dark Mode & Focus Mode) */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
        <Tooltip text="Focus Mode" show={isSidebarCollapsed}>
          <button
            onClick={() => setFocusMode(!focusMode)}
            className={cn(
              "w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-bold transition-all group",
              isSidebarCollapsed ? "justify-center" : "justify-between",
              focusMode 
                ? 'bg-warning/10 text-warning border border-warning/20 shadow-sm' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
            )}
          >
            <div className="flex items-center gap-2">
              <Focus size={18} className={cn("transition-transform group-hover:scale-110", focusMode ? "animate-pulse" : "")} />
              {!isSidebarCollapsed && <span className="whitespace-nowrap">Focus Mode</span>}
            </div>
            {!isSidebarCollapsed && (
              <div className={cn("w-8 h-4 rounded-full transition-colors relative shadow-inner", focusMode ? 'bg-warning' : 'bg-slate-300 dark:bg-slate-600')}>
                <div className={cn("absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-300 shadow-sm", focusMode ? 'translate-x-4' : 'translate-x-0')} />
              </div>
            )}
          </button>
        </Tooltip>

        <Tooltip text="Toggle Theme" show={isSidebarCollapsed}>
          <button
            onClick={toggleTheme}
            className={cn(
              "w-full flex items-center px-3 py-2.5 rounded-xl text-sm font-bold transition-all group",
              isSidebarCollapsed ? "justify-center" : "justify-between",
              "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
            )}
          >
            <div className="flex items-center gap-2">
              <div className="relative w-5 h-5 flex items-center justify-center">
                <Sun size={18} className={cn("absolute transition-all duration-500", isDarkMode ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100")} />
                <Moon size={18} className={cn("absolute transition-all duration-500", isDarkMode ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50")} />
              </div>
              {!isSidebarCollapsed && <span className="whitespace-nowrap">Appearance</span>}
            </div>
            
            {!isSidebarCollapsed && (
              <div className="w-10 h-5 bg-slate-200 dark:bg-slate-700 rounded-full relative p-0.5 transition-colors duration-300 shadow-inner">
                <div className={cn(
                  "w-4 h-4 bg-white dark:bg-slate-300 rounded-full shadow-sm transition-transform duration-500 ease-spring",
                  isDarkMode ? "translate-x-5" : "translate-x-0"
                )} />
              </div>
            )}
          </button>
        </Tooltip>
      </div>

      {/* Context Menu Portal */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="context-menu fixed z-[100] bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 py-1.5 min-w-[160px]"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
            <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700 mb-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{contextMenu.category.name}</span>
            </div>
            <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2 transition-colors">
              <Edit2 size={14} /> Rename
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2 transition-colors">
              <Palette size={14} /> Change Color
            </button>
            <div className="my-1 border-t border-slate-100 dark:border-slate-700"></div>
            <button className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/10 flex items-center gap-2 transition-colors">
              <Trash2 size={14} /> Delete
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 xl:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Component */}
      <motion.aside 
        ref={sidebarRef}
        animate={{ width: isSidebarCollapsed ? 80 : 280 }}
        transition={{ duration: 0.4, type: 'spring', bounce: 0.1 }}
        className={cn(
          "h-screen bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80 flex flex-col z-50 shrink-0",
          "xl:relative fixed top-0 left-0 transition-transform duration-400 ease-in-out",
          isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full xl:translate-x-0"
        )}
      >
        {sidebarContent}
      </motion.aside>

      {/* Hamburger Toggle (Visible only on mobile/tablet) */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed top-5 left-5 z-30 xl:hidden p-2.5 rounded-xl bg-white dark:bg-slate-900 shadow-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:scale-105 active:scale-95 transition-transform"
      >
        <Menu size={24} />
      </button>
    </>
  );
}
