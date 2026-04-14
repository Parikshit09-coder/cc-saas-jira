import { USERS, PRIORITIES } from '../data.js';
import { MessageSquare, Flag } from 'lucide-react';

const PRIORITY_COLORS = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };

export default function TaskCard({ task, onClick, draggable }) {
  const assignee = USERS.find(u => u.id === task.assigneeId);
  const priority = PRIORITIES.find(p => p.id === task.priority);
  const pColor = PRIORITY_COLORS[task.priority] || '#64748b';

  const handleDragStart = (e) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  return (
    <div
      className="group rounded-xl p-4 cursor-pointer transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
      draggable={draggable}
      onDragStart={handleDragStart}
      onClick={onClick}
      onMouseEnter={e => {
        e.currentTarget.style.border = '1px solid rgba(99,102,241,0.4)';
        e.currentTarget.style.background = 'rgba(99,102,241,0.06)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,102,241,0.15)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.border = '1px solid rgba(255,255,255,0.07)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Priority bar */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider rounded-full px-2 py-0.5"
          style={{ background: pColor + '20', color: pColor }}>
          <Flag size={9} />
          {task.priority}
        </span>
        <span className="text-[10px] text-slate-600">
          {new Date(task.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-white leading-snug mb-1.5 line-clamp-2 group-hover:text-indigo-300 transition-colors">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 mb-3">
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
        {assignee ? (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold"
              style={{ background: assignee.color + '30', color: assignee.color }}>
              {assignee.avatar}
            </div>
            <span className="text-[11px] text-slate-500">{assignee.name.split(' ')[0]}</span>
          </div>
        ) : (
          <span className="text-[11px] text-slate-600">Unassigned</span>
        )}

        {task.comments?.length > 0 && (
          <span className="flex items-center gap-1 text-[11px] text-slate-500">
            <MessageSquare size={11} />
            {task.comments.length}
          </span>
        )}
      </div>
    </div>
  );
}
