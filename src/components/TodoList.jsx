import React, { useState } from 'react';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';
import { Trash2, CheckSquare } from 'lucide-react';

export default function TodoList({
  tasks,
  toggleComplete,
  deleteTask,
  editTask,
  clearFilters,
  bulkDelete,
  bulkComplete,
}) {
  const [selectedTasks, setSelectedTasks] = useState([]);

  const toggleSelection = (taskId) => {
    setSelectedTasks((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const selectAll = () => {
    if (selectedTasks.length === tasks.length) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(tasks.map((t) => t.id));
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedTasks.length} tasks?`)) {
      bulkDelete(selectedTasks);
      setSelectedTasks([]);
    }
  };

  const handleBulkComplete = () => {
    bulkComplete(selectedTasks);
    setSelectedTasks([]);
  };

  if (tasks.length === 0) {
    return <EmptyState clearFilters={clearFilters} />;
  }

  return (
    <div>
      {/* Bulk Actions Bar */}
      {selectedTasks.length > 0 && (
        <div className="mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-[1.5rem] bg-primary/5 px-5 py-4 border border-primary/20 shadow-sm transition-all duration-300 animate-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedTasks.length === tasks.length && tasks.length > 0}
              onChange={selectAll}
              className="h-5 w-5 rounded-md border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-800 transition-colors"
            />
            <span className="text-sm font-bold text-primary dark:text-primary-400">
              {selectedTasks.length} task{selectedTasks.length !== 1 ? 's' : ''} selected
            </span>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button
              onClick={handleBulkComplete}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/10 px-4 py-2 text-sm font-bold text-emerald-600 hover:bg-emerald-500/20 hover:scale-105 transition-all dark:text-emerald-400"
            >
              <CheckSquare size={16} /> Complete
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 rounded-xl bg-red-500/10 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-500/20 hover:scale-105 transition-all dark:text-red-400"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      )}

      {/* Select All (when no bulk actions active) */}
      {selectedTasks.length === 0 && tasks.length > 0 && (
         <div className="mb-3 px-5 flex items-center gap-3">
            <input
              type="checkbox"
              checked={false}
              onChange={selectAll}
              className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-800"
            />
            <span className="text-sm text-slate-500 dark:text-slate-400">Select All</span>
         </div>
      )}

      <div className="space-y-1">
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
            isSelected={selectedTasks.includes(task.id)}
            toggleSelection={toggleSelection}
          />
        ))}
      </div>
    </div>
  );
}
