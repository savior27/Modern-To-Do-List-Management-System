import React, { useState } from 'react';
import { format } from 'date-fns';
import { Trash2, Edit2, Check, X, Clock, AlertCircle } from 'lucide-react';
import { checkIsOverdue, checkIsDueToday } from '../utils/helpers';

export default function TodoItem({
  task,
  toggleComplete,
  deleteTask,
  editTask,
  isSelected,
  toggleSelection,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editDueDate, setEditDueDate] = useState(
    task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
  );

  const isOverdue = checkIsOverdue(task.dueDate, task.completed);
  const isDueToday = checkIsDueToday(task.dueDate, task.completed);

  const priorityColors = {
    High: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 border-red-200 dark:border-red-500/30',
    Medium: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400 border-orange-200 dark:border-orange-500/30',
    Low: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30',
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    editTask(task.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      priority: editPriority,
      dueDate: editDueDate ? new Date(editDueDate).toISOString() : null,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="glass-card mb-3 p-4 sm:p-5 ring-2 ring-primary border-transparent">
        <div className="flex flex-col gap-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-950 dark:text-white transition-all"
            placeholder="Task title"
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-950 dark:text-white transition-all resize-none"
            placeholder="Description"
            rows="2"
          />
          <div className="flex flex-wrap gap-3">
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-10 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-950 dark:text-white transition-all"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white py-2.5 pl-4 pr-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-slate-700 dark:bg-slate-950 dark:text-white transition-all [color-scheme:light] dark:[color-scheme:dark]"
            />
          </div>
          <div className="flex justify-end gap-3 mt-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <X size={16} /> Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
            >
              <Check size={16} /> Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`glass-card group mb-3 flex flex-col sm:flex-row items-start gap-4 p-4 sm:p-5 transition-all duration-300 relative overflow-hidden ${
        task.completed ? 'opacity-60 bg-slate-50/50 dark:bg-slate-900/30 grayscale-[0.2]' : ''
      } ${isSelected ? 'ring-2 ring-primary border-transparent bg-primary/5 dark:bg-primary/5' : ''}`}
    >
      {task.completed && (
        <div className="absolute inset-0 pointer-events-none border-2 border-emerald-500/20 rounded-2xl dark:border-emerald-500/10"></div>
      )}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="flex items-center justify-center min-w-[44px] min-h-[44px]">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => toggleSelection(task.id)}
            className="h-5 w-5 rounded-md border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-800 transition-colors cursor-pointer"
          />
        </div>

        <button 
          onClick={() => toggleComplete(task.id)}
          className={`relative flex h-8 w-8 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all hover:scale-110 ${
            task.completed
              ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm'
              : 'border-slate-300 hover:border-primary dark:border-slate-600'
          }`}
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {task.completed && <Check size={14} strokeWidth={4} className="animate-check-pop" />}
        </button>

        {/* Mobile Title View */}
        <h3
          className={`flex-1 sm:hidden text-base font-bold ${
            task.completed
              ? 'text-slate-500 line-through dark:text-slate-500'
              : 'text-slate-800 dark:text-slate-100'
          }`}
        >
          {task.title}
        </h3>
      </div>

      <div className="flex-1 min-w-0 pl-11 sm:pl-0 w-full">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
          <div className="w-full">
            <h3
              className={`hidden sm:block text-base font-bold mb-1 ${
                task.completed
                  ? 'text-slate-500 line-through dark:text-slate-500'
                  : 'text-slate-800 dark:text-slate-100'
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3 break-words">
                {task.description}
              </p>
            )}
            
            <div className="flex flex-wrap items-center gap-2 mt-1">
              <span
                className={`rounded-full border px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                  priorityColors[task.priority]
                }`}
              >
                {task.priority}
              </span>

              {task.dueDate && (
                <div
                  className={`flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold border ${
                    isOverdue
                      ? 'bg-red-50 border-red-200 text-red-600 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-400'
                      : isDueToday
                      ? 'bg-orange-50 border-orange-200 text-orange-600 dark:bg-orange-500/10 dark:border-orange-500/20 dark:text-orange-400'
                      : 'bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isOverdue || isDueToday ? <AlertCircle size={12} strokeWidth={3} /> : <Clock size={12} strokeWidth={3} />}
                  {isOverdue ? 'OVERDUE: ' : isDueToday ? 'DUE TODAY: ' : ''}
                  {format(new Date(task.dueDate), 'MMM d, yyyy')}
                </div>
              )}
            </div>
          </div>
          
          {/* Action buttons */}
          <div className="flex shrink-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity gap-2 sm:gap-1 w-full sm:w-auto justify-end border-t sm:border-t-0 border-slate-100 dark:border-slate-800/50 pt-3 sm:pt-0 mt-1 sm:mt-0">
            <button
              onClick={() => setIsEditing(true)}
              className="p-3 sm:p-2 flex items-center justify-center text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
              aria-label="Edit task"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={() => {
                if(window.confirm('Are you sure you want to delete this task?')) {
                  deleteTask(task.id);
                }
              }}
              className="p-3 sm:p-2 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-red-500/50"
              aria-label="Delete task"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
