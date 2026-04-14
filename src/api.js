const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}

export const api = {
  // Tasks
  getTasks: ()                     => request('/tasks'),
  createTask: (body)               => request('/tasks', { method: 'POST', body: JSON.stringify(body) }),
  updateTask: (id, body)           => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteTask: (id)                 => request(`/tasks/${id}`, { method: 'DELETE' }),

  // Comments
  addComment: (id, body)           => request(`/tasks/${id}/comments`, { method: 'POST', body: JSON.stringify(body) }),
  deleteComment: (id, commentId)   => request(`/tasks/${id}/comments/${commentId}`, { method: 'DELETE' }),
};
