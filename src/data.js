// Static constants — tasks now come from MongoDB via API
export const USERS = [
  { id: 'u1', name: 'Aarav Shah',     avatar: 'AS', color: '#6366f1' },
  { id: 'u2', name: 'Priya Mehta',    avatar: 'PM', color: '#ec4899' },
  { id: 'u3', name: 'Rohan Verma',    avatar: 'RV', color: '#f59e0b' },
  { id: 'u4', name: 'Sneha Kulkarni', avatar: 'SK', color: '#10b981' },
  { id: 'u5', name: 'Dev Patel',      avatar: 'DP', color: '#3b82f6' },
];

export const STATUSES = [
  { id: 'todo',       label: 'To Do',       color: '#64748b', bg: 'rgba(100,116,139,0.15)' },
  { id: 'inprogress', label: 'In Progress', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)'  },
  { id: 'done',       label: 'Done',        color: '#10b981', bg: 'rgba(16,185,129,0.15)'  },
];

export const PRIORITIES = [
  { id: 'low',    label: 'Low',    color: '#10b981' },
  { id: 'medium', label: 'Medium', color: '#f59e0b' },
  { id: 'high',   label: 'High',   color: '#ef4444' },
];
