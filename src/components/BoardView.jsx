import { STATUSES } from '../data.js';
import TaskCard from './TaskCard.jsx';

const STATUS_ICONS = { todo: '○', inprogress: '◑', done: '●' };

export default function BoardView({ tasks, onTaskClick, onUpdateTask }) {
  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const task = tasks.find(t => (t.id === taskId || t._id === taskId));
    if (task && task.status !== targetStatus) {
      await onUpdateTask({ ...task, status: targetStatus });
    }
  };

  return (
    <div className="flex gap-5 h-full min-h-0">
      {STATUSES.map(status => {
        const cols = tasks.filter(t => t.status === status.id);
        return (
          <div key={status.id}
            className="flex-1 flex flex-col min-w-[280px] max-w-sm rounded-2xl overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
            onDragOver={e => e.preventDefault()}
            onDrop={e => handleDrop(e, status.id)}
          >
            {/* Column Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/5">
              <span className="text-lg" style={{ color: status.color }}>{STATUS_ICONS[status.id]}</span>
              <span className="text-sm font-semibold text-white">{status.label}</span>
              <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: status.bg, color: status.color }}>{cols.length}</span>
            </div>

            {/* Task Cards */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {cols.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-600">
                  <span className="text-3xl mb-2">🗂️</span>
                  <p className="text-xs">Drop tasks here</p>
                </div>
              ) : cols.map(task => (
                <TaskCard key={task.id || task._id} task={task} onClick={() => onTaskClick(task)} draggable />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
