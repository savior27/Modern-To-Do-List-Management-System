import React from 'react';
import { CheckCircle2, ListTodo, Activity, Percent } from 'lucide-react';

export default function Dashboard({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      icon: <ListTodo size={24} className="text-blue-500" />,
      bg: 'bg-white dark:bg-slate-900',
      border: 'border-slate-200 dark:border-slate-800',
      iconBg: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
      label: 'Active Tasks',
      value: activeTasks,
      icon: <Activity size={24} className="text-orange-500" />,
      bg: 'bg-white dark:bg-slate-900',
      border: 'border-slate-200 dark:border-slate-800',
      iconBg: 'bg-orange-50 dark:bg-orange-500/10',
    },
    {
      label: 'Completed Tasks',
      value: completedTasks,
      icon: <CheckCircle2 size={24} className="text-emerald-500" />,
      bg: 'bg-white dark:bg-slate-900',
      border: 'border-slate-200 dark:border-slate-800',
      iconBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
      label: 'Completion',
      value: `${completionPercentage}%`,
      icon: <Percent size={24} className="text-purple-500" />,
      bg: 'bg-white dark:bg-slate-900',
      border: 'border-slate-200 dark:border-slate-800',
      iconBg: 'bg-purple-50 dark:bg-purple-500/10',
    },
  ];

  return (
    <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-3xl ${stat.bg} ${stat.border} border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 dark:hover:border-primary/20 group cursor-default`}
        >
          <div className={`rounded-2xl p-3 ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}>
            {stat.icon}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-0.5 group-hover:text-primary transition-colors">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              {stat.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
