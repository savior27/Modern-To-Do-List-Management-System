import React from 'react';
import { PackageOpen, RotateCcw, Trash2, Clock, AlertCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function Archive({ archivedTodos, setArchivedTodos, addTask }) {
  // Group tasks by archivedAt date
  const groupedTasks = archivedTodos.reduce((groups, task) => {
    const dateKey = task.archivedAt 
      ? format(parseISO(task.archivedAt), 'MMMM d, yyyy') 
      : 'Unknown Date';
    
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(task);
    return groups;
  }, {});

  const handleAddAgain = (task) => {
    // Create new active task from archived data
    addTask({
      id: crypto.randomUUID(), // New unique ID
      title: task.title,
      description: task.description,
      priority: task.priority,
      category: task.category || 'Personal',
      dueDate: task.dueDate,
      completed: false, // Reset completed status
      createdAt: new Date().toISOString(), // New creation date
    });
    // Note: The original archived task remains untouched in archivedTodos
  };

  const handleDeleteForever = (taskId) => {
    if (window.confirm('Are you sure you want to permanently delete this task from the archive?')) {
      setArchivedTodos(archivedTodos.filter(t => t.id !== taskId));
    }
  };

  const priorityColors = {
    High: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 border-red-200 dark:border-red-500/30',
    Medium: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400 border-orange-200 dark:border-orange-500/30',
    Low: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30',
  };

  if (archivedTodos.length === 0) {
    return (
      <div className="glass flex min-h-[500px] flex-col items-center justify-center rounded-3xl p-8 text-center">
        <div className="mb-4 rounded-full bg-slate-100 p-5 dark:bg-slate-800">
          <PackageOpen size={48} className="text-slate-400 dark:text-slate-500" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-slate-800 dark:text-slate-200">
          No archived tasks yet
        </h3>
        <p className="max-w-md text-slate-500 dark:text-slate-400">
          When you archive completed tasks, they will appear here safely stored as history.
        </p>
      </div>
    );
  }

  // Render grouped archive
  return (
    <div className="glass min-h-[600px] rounded-3xl p-6 sm:p-8">
      <div className="mb-8 flex items-center gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
        <PackageOpen size={28} className="text-primary" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Archive History
        </h2>
        <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {archivedTodos.length} Total
        </span>
      </div>

      <div className="space-y-10">
        {Object.entries(groupedTasks).map(([date, tasks]) => (
          <div key={date} className="space-y-4">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
                {date}
              </h3>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {tasks.map((task) => (
                <div 
                  key={task.id} 
                  className="glass-card flex flex-col p-5 hover:border-slate-300 dark:hover:border-slate-700"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 line-through decoration-slate-400 opacity-80">
                        {task.title}
                      </h4>
                      {task.description && (
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                          {task.description}
                        </p>
                      )}
                      <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Clock size={12} />
                        Completed: {task.completedAt ? format(parseISO(task.completedAt), 'MMM d, yyyy') : 'Unknown'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/50">
                    <div className="flex gap-2">
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${priorityColors[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleAddAgain(task)}
                        className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary/20"
                      >
                        <RotateCcw size={14} /> Add Again
                      </button>
                      <button
                        onClick={() => handleDeleteForever(task.id)}
                        className="flex items-center justify-center rounded-lg bg-red-500/10 p-1.5 text-red-500 transition-colors hover:bg-red-500/20"
                        title="Delete Forever"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
