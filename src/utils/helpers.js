import { isBefore, isToday, startOfDay } from 'date-fns';

export const filterTasks = (tasks, filter, searchQuery) => {
  let filtered = tasks;

  // Apply search
  if (searchQuery) {
    filtered = filtered.filter(task => 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Apply filter
  switch (filter) {
    case 'Active':
      filtered = filtered.filter(task => !task.completed);
      break;
    case 'Completed':
      filtered = filtered.filter(task => task.completed);
      break;
    case 'High Priority':
      filtered = filtered.filter(task => task.priority === 'High');
      break;
    case 'Medium Priority':
      filtered = filtered.filter(task => task.priority === 'Medium');
      break;
    case 'Low Priority':
      filtered = filtered.filter(task => task.priority === 'Low');
      break;
    default:
      break;
  }

  return filtered;
};

export const sortTasks = (tasks, sortOrder) => {
  return [...tasks].sort((a, b) => {
    switch (sortOrder) {
      case 'Newest First':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'Oldest First':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'A-Z':
        return a.title.localeCompare(b.title);
      case 'Z-A':
        return b.title.localeCompare(a.title);
      case 'Due Date': {
        // Handle tasks without due dates (push to end)
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      default:
        return 0;
    }
  });
};

export const checkIsOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  const today = startOfDay(new Date());
  const due = startOfDay(new Date(dueDate));
  return isBefore(due, today);
};

export const checkIsDueToday = (dueDate, completed) => {
  if (!dueDate || completed) return false;
  return isToday(new Date(dueDate));
};
