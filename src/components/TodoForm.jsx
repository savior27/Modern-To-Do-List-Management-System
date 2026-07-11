import React, { useState } from 'react';
import { PlusCircle, Calendar, Paperclip, Bell, Star, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function TodoForm({ addTask, categories, onClose, isModal = false }) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState('Low');
  const [category, setCategory] = useState(categories?.[0]?.name || 'Personal');
  const [dueDate, setDueDate] = useState('');
  const [hasReminder, setHasReminder] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [attachment, setAttachment] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Task title is required!');
      return;
    }

    addTask({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: notes.trim(), // Reusing description as notes
      priority,
      category,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      completed: false,
      createdAt: new Date().toISOString(),
      hasReminder,
      isFavorite,
      attachment
    });

    setTitle('');
    setNotes('');
    setPriority('Low');
    setCategory(categories?.[0]?.name || 'Personal');
    setDueDate('');
    setHasReminder(false);
    setIsFavorite(false);
    setAttachment(null);
    
    if (onClose) onClose();
  };

  const formContent = (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        <h2 className="mb-5 text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center justify-between">
          Create New Task
          {isModal && (
            <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
              <X size={20} />
            </button>
          )}
        </h2>

        <div className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3.5 text-lg font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            autoFocus
          />

          <textarea
            placeholder="Add notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows="3"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-3.5 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
          />

          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Priority</label>
              <div className="flex gap-2">
                {['Low', 'Medium', 'High'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-all border ${
                      priority === p
                        ? p === 'High'
                          ? 'bg-danger/10 border-danger text-danger'
                          : p === 'Medium'
                          ? 'bg-warning/10 border-warning text-warning'
                          : 'bg-success/10 border-success text-success'
                        : 'bg-transparent border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 min-w-0">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Due Date</label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <Calendar className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3.5 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm [color-scheme:light] dark:[color-scheme:dark]"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3.5 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm appearance-none"
                >
                  {categories?.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-4 border-t border-slate-100 dark:border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => setHasReminder(!hasReminder)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                hasReminder ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bell size={16} /> Reminder
            </button>
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                isFavorite ? 'bg-warning/10 text-warning' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Star size={16} fill={isFavorite ? "currentColor" : "none"} /> Favorite
            </button>
            <button
              type="button"
              onClick={() => setAttachment("mock_image.png")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                attachment ? 'bg-secondary/10 text-secondary' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Paperclip size={16} /> Attach
            </button>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900/50">
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30 transition-all hover:bg-primary/90 hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <PlusCircle size={20} />
          Create Task
        </button>
      </div>
    </form>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {formContent}
        </div>
      </div>
    );
  }

  return (
    <div className="glass border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mb-8 rounded-3xl shadow-sm flex flex-col">
      {formContent}
    </div>
  );
}
