import { USERS, STATUSES, PRIORITIES } from '../data.js';
import { MessageSquare, Flag, ChevronRight } from 'lucide-react';

const PRIORITY_COLORS = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };
const STATUS_META = {
  todo:       { color: '#64748b', bg: 'rgba(100,116,139,0.15)', label: 'To Do' },
  inprogress: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)',  label: 'In Progress' },
  done:       { color: '#10b981', bg: 'rgba(16,185,129,0.15)',  label: 'Done' },
};

export default function ListView({ tasks, onTaskClick }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.02)' }}>
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-white/5"
        style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="col-span-5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Task</div>
        <div className="col-span-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</div>
        <div className="col-span-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Priority</div>
        <div className="col-span-2 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Assignee</div>
        <div className="col-span-1 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right">Info</div>
      </div>

      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-600">
          <span className="text-5xl mb-4">🔍</span>
          <p className="text-sm font-medium">No tasks match your filters</p>
          <p className="text-xs mt-1 text-slate-700">Try adjusting the sidebar filters</p>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.04]">
          {tasks.map(task => {
            const assignee = USERS.find(u => u.id === task.assigneeId);
            const status = STATUS_META[task.status];
            const pColor = PRIORITY_COLORS[task.priority];
            return (
              <div
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="grid grid-cols-12 gap-4 px-5 py-4 cursor-pointer transition-all hover:bg-indigo-500/5 group items-center"
              >
                <div className="col-span-5">
                  <p className="text-sm font-medium text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                    {task.title}
                  </p>
                  {task.description && (
                    <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{task.description}</p>
                  )}
                </div>

                <div className="col-span-2">
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                    style={{ background: status.bg, color: status.color }}>
                    {status.label}
                  </span>
                </div>

                <div className="col-span-2">
                  <span className="flex items-center gap-1 text-[11px] font-medium w-fit px-2.5 py-1 rounded-full"
                    style={{ background: pColor + '20', color: pColor }}>
                    <Flag size={9} />
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </div>

                <div className="col-span-2 flex items-center gap-2">
                  {assignee ? (
                    <>
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                        style={{ background: assignee.color + '30', color: assignee.color }}>
                        {assignee.avatar}
                      </div>
                      <span className="text-xs text-slate-400 truncate">{assignee.name}</span>
                    </>
                  ) : (
                    <span className="text-xs text-slate-600">Unassigned</span>
                  )}
                </div>

                <div className="col-span-1 flex items-center justify-end gap-3">
                  {task.comments?.length > 0 && (
                    <span className="flex items-center gap-1 text-[11px] text-slate-500">
                      <MessageSquare size={11} />
                      {task.comments.length}
                    </span>
                  )}
                  <ChevronRight size={14} className="text-slate-700 group-hover:text-indigo-400 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
