import React, { useState, useMemo, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { useLocalStorage } from './hooks/useLocalStorage';
import { filterTasks, sortTasks } from './utils/helpers';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TodoForm from './components/TodoForm';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import Archive from './components/Archive';

const DEFAULT_CATEGORIES = [
  { id: 'work', name: 'Work', color: '#3b82f6' },
  { id: 'personal', name: 'Personal', color: '#ec4899' },
  { id: 'study', name: 'Study', color: '#22c55e' },
  { id: 'shopping', name: 'Shopping', color: '#f59e0b' },
  { id: 'health', name: 'Health', color: '#ef4444' },
  { id: 'finance', name: 'Finance', color: '#8b5cf6' },
];

function App() {
  const [tasks, setTasks] = useLocalStorage('taskmaster_tasks', []);
  const [archivedTodos, setArchivedTodos] = useLocalStorage('taskmaster_archived', []);
  const [currentView, setCurrentView] = useState('all');
  const [focusMode, setFocusMode] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useLocalStorage('taskmaster_sidebar', false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [categories, setCategories] = useLocalStorage('taskmaster_categories', DEFAULT_CATEGORIES);
  const [isDarkMode, setIsDarkMode] = useLocalStorage('taskmaster_theme', false);
  const [searchQuery, setSearchQuery] = useLocalStorage('taskmaster_search', '');
  const [filter, setFilter] = useLocalStorage('taskmaster_filter', 'All');
  const [sortOrder, setSortOrder] = useLocalStorage('taskmaster_sort', 'Newest First');

  // Apply dark mode to body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input or textarea
      if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') {
        return;
      }
      
      if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setShowAddTaskModal(true);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Task Actions
  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
    toast.success('Task created successfully!');
  };

  const toggleComplete = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId 
          ? { 
              ...task, 
              completed: !task.completed,
              completedAt: !task.completed ? new Date().toISOString() : null
            } 
          : task
      )
    );
  };

  const editTask = (taskId, updatedData) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, ...updatedData } : task
      )
    );
    toast.success('Task updated!');
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    toast.success('Task deleted!');
  };

  const archiveCompleted = () => {
    const completedTasks = tasks.filter((task) => task.completed);
    if (completedTasks.length === 0) return;

    if (window.confirm(`Are you sure you want to archive ${completedTasks.length} completed tasks?`)) {
      const activeTasks = tasks.filter((task) => !task.completed);
      
      const newlyArchived = completedTasks.map(task => ({
        ...task,
        status: 'archived',
        completedAt: task.completedAt || new Date().toISOString(),
        archivedAt: new Date().toISOString()
      }));

      setArchivedTodos([...newlyArchived, ...archivedTodos]);
      setTasks(activeTasks);
      toast.success(`${completedTasks.length} tasks archived!`);
    }
  };

  const bulkDelete = (taskIds) => {
    setTasks(tasks.filter((task) => !taskIds.includes(task.id)));
    toast.success(`${taskIds.length} tasks deleted!`);
  };

  const bulkComplete = (taskIds) => {
    setTasks(
      tasks.map((task) =>
        taskIds.includes(task.id) 
          ? { 
              ...task, 
              completed: true,
              completedAt: task.completedAt || new Date().toISOString()
            } 
          : task
      )
    );
    toast.success(`${taskIds.length} tasks marked as complete!`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setFilter('All');
  };

  // Derived State (Filtered & Sorted Tasks)
  const processedTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filter, searchQuery);
    return sortTasks(filtered, sortOrder);
  }, [tasks, filter, searchQuery, sortOrder]);

  return (
    <div className="flex h-screen bg-background text-foreground transition-colors duration-300 overflow-hidden font-sans animate-in fade-in duration-500">
      <Toaster 
        position="bottom-right"
        toastOptions={{
          className: 'dark:bg-slate-800 dark:text-white rounded-xl shadow-lg',
          duration: 3000,
        }} 
      />
      
      {!focusMode && (
        <Sidebar 
          tasks={tasks}
          currentView={currentView}
          setCurrentView={setCurrentView}
          focusMode={focusMode}
          setFocusMode={setFocusMode}
          setShowAddTaskModal={setShowAddTaskModal}
          categories={categories}
          setCategories={setCategories}
          isSidebarCollapsed={isSidebarCollapsed}
          setIsSidebarCollapsed={setIsSidebarCollapsed}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
        />
      )}
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Header 
          isDarkMode={isDarkMode} 
          toggleTheme={() => setIsDarkMode(!isDarkMode)} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          focusMode={focusMode}
          setFocusMode={setFocusMode}
        />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-5xl mx-auto">
            {['all', 'today', 'upcoming'].includes(currentView) || currentView.startsWith('category-') ? (
              <>
                {currentView === 'all' && <Dashboard tasks={tasks} />}
                
                <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
                  <div className="w-full lg:w-96">
                    <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                  </div>
                  <FilterBar
                    filter={filter}
                    setFilter={setFilter}
                    sortOrder={sortOrder}
                    setSortOrder={setSortOrder}
                  />
                </div>

                <div className="grid gap-8 xl:grid-cols-12 mt-8 flex-col flex xl:grid">
                  <div className="xl:col-span-5 order-1 xl:order-2">
                    <div className="xl:sticky xl:top-8">
                      <TodoForm addTask={addTask} categories={categories} />
                    </div>
                  </div>
                  <div className="xl:col-span-7 order-2 xl:order-1">
                    <div className="glass flex flex-col h-full min-h-[600px] overflow-hidden">
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 px-6 py-5">
                        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 capitalize">
                          {currentView.replace('category-', '')} Tasks
                        </h2>
                        {tasks.some(t => t.completed) && (
                          <button
                            onClick={archiveCompleted}
                            className="text-sm font-semibold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                          >
                            Archive Completed
                          </button>
                        )}
                      </div>
                      <div className="flex-1 p-6 bg-white dark:bg-slate-900">
                        <TodoList
                          tasks={processedTasks.filter(task => {
                            if (currentView === 'all') return true;
                            if (currentView === 'today') {
                              return task.dueDate && new Date(task.dueDate).toDateString() === new Date().toDateString();
                            }
                            if (currentView === 'upcoming') {
                              return task.dueDate && new Date(task.dueDate) > new Date();
                            }
                            if (currentView.startsWith('category-')) {
                              return task.category.toLowerCase() === currentView.replace('category-', '').toLowerCase();
                            }
                            return true;
                          })}
                          toggleComplete={toggleComplete}
                          deleteTask={deleteTask}
                          editTask={editTask}
                          clearFilters={clearFilters}
                          bulkDelete={bulkDelete}
                          bulkComplete={bulkComplete}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : null}

            {currentView === 'completed' && (
              <Archive 
                archivedTodos={archivedTodos} 
                setArchivedTodos={setArchivedTodos} 
                addTask={addTask} 
              />
            )}
            
            {/* We will add rendering logic for 'today', 'upcoming' and categories next */}
          </div>
        </main>
        {/* Floating Action Button (Only show if we really need it, hidden by default now that inline form is visible) */}
        {focusMode && window.innerWidth >= 1280 && (
          <button 
            onClick={() => setShowAddTaskModal(true)}
            className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(99,102,241,0.4)] transition-all z-50 group"
          >
            <svg className="transition-transform group-hover:rotate-90 duration-300" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        )}

        {/* Modal for adding tasks */}
        {showAddTaskModal && (
          <TodoForm 
            addTask={(task) => {
              addTask(task);
              setShowAddTaskModal(false);
            }} 
            categories={categories} 
            isModal={true}
            onClose={() => setShowAddTaskModal(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
