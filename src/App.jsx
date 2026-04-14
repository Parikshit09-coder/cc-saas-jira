import { useState, useEffect, useCallback } from 'react';
import { USERS, STATUSES, PRIORITIES } from './data.js';
import { api } from './api.js';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import BoardView from './components/BoardView.jsx';
import ListView from './components/ListView.jsx';
import TaskModal from './components/TaskModal.jsx';
import CreateTaskModal from './components/CreateTaskModal.jsx';
import { Toast, useToast } from './components/Toast.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('board');
  const [selectedTask, setSelectedTask] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterAssignee, setFilterAssignee] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { toasts, removeToast, toast } = useToast();

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
    } catch (err) {
      toast('Failed to load tasks. Is the backend running?', 'error', 6000);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      const task = await api.createTask(taskData);
      setTasks(prev => [task, ...prev]);
      setShowCreate(false);
      toast('Task created successfully!', 'success');
    } catch (err) {
      toast(err.message || 'Failed to create task', 'error');
    }
  };

  const updateTask = async (updated) => {
    try {
      const saved = await api.updateTask(updated.id || updated._id, updated);
      setTasks(prev => prev.map(t => (t.id === saved.id || t._id === saved._id) ? saved : t));
      setSelectedTask(saved);
      toast('Task updated!', 'success');
      return saved;
    } catch (err) {
      toast(err.message || 'Failed to update task', 'error');
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id && t._id !== id));
      setSelectedTask(null);
      toast('Task deleted', 'info');
    } catch (err) {
      toast(err.message || 'Failed to delete task', 'error');
    }
  };

  const addComment = async (taskId, userId, text) => {
    try {
      const saved = await api.addComment(taskId, { userId, text });
      setTasks(prev => prev.map(t => (t.id === saved.id || t._id === saved._id) ? saved : t));
      setSelectedTask(saved);
      return saved;
    } catch (err) {
      toast(err.message || 'Failed to add comment', 'error');
      throw err;
    }
  };

  const deleteComment = async (taskId, commentId) => {
    try {
      const saved = await api.deleteComment(taskId, commentId);
      setTasks(prev => prev.map(t => (t.id === saved.id || t._id === saved._id) ? saved : t));
      setSelectedTask(saved);
    } catch (err) {
      toast(err.message || 'Failed to delete comment', 'error');
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    if (filterAssignee !== 'all' && t.assigneeId !== filterAssignee) return false;
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
    if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !t.description?.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total:      tasks.length,
    todo:       tasks.filter(t => t.status === 'todo').length,
    inprogress: tasks.filter(t => t.status === 'inprogress').length,
    done:       tasks.filter(t => t.status === 'done').length,
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0f0f1a' }}>
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        stats={stats}
        filterStatus={filterStatus}       setFilterStatus={setFilterStatus}
        filterAssignee={filterAssignee}   setFilterAssignee={setFilterAssignee}
        filterPriority={filterPriority}   setFilterPriority={setFilterPriority}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          view={view}
          setView={setView}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onCreateTask={() => setShowCreate(true)}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          taskCount={filteredTasks.length}
        />

        <main className="flex-1 overflow-auto p-6">
          {loading ? (
            <LoadingSkeleton />
          ) : view === 'board' ? (
            <BoardView tasks={filteredTasks} onTaskClick={setSelectedTask} onUpdateTask={updateTask} />
          ) : (
            <ListView tasks={filteredTasks} onTaskClick={setSelectedTask} onUpdateTask={updateTask} />
          )}
        </main>
      </div>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onAddComment={addComment}
          onDeleteComment={deleteComment}
        />
      )}

      {showCreate && (
        <CreateTaskModal onClose={() => setShowCreate(false)} onCreate={createTask} />
      )}

      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="flex gap-5">
      {[1, 2, 3].map(col => (
        <div key={col} className="flex-1 rounded-2xl p-4 space-y-3"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="h-4 w-24 rounded-lg bg-white/5 animate-pulse mb-4" />
          {[1, 2, 3].map(i => (
            <div key={i} className="rounded-xl p-4 space-y-2"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="h-3 w-16 rounded bg-white/5 animate-pulse" />
              <div className="h-4 w-full rounded bg-white/5 animate-pulse" />
              <div className="h-3 w-3/4 rounded bg-white/5 animate-pulse" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
