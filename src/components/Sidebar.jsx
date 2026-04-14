import { USERS, STATUSES, PRIORITIES } from '../data.js';
import {
  LayoutDashboard, List, CheckCircle2, Clock, CircleDot,
  ChevronLeft, ChevronRight, Zap, Users, Filter
} from 'lucide-react';

export default function Sidebar({
  open, onToggle,
  stats,
  filterStatus, setFilterStatus,
  filterAssignee, setFilterAssignee,
  filterPriority, setFilterPriority,
}) {
  return (
    <aside
      className="flex flex-col transition-all duration-300 border-r border-white/5"
      style={{
        width: open ? '260px' : '64px',
        minWidth: open ? '260px' : '64px',
        background: 'linear-gradient(180deg, #13131f 0%, #0f0f1a 100%)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
          <Zap size={16} className="text-white" />
        </div>
        {open && (
          <div>
            <p className="text-sm font-bold text-white leading-none">Mini Jira</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Task Manager</p>
          </div>
        )}
        <button
          onClick={onToggle}
          className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"
        >
          {open ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-6 px-2">
        {/* Stats */}
        <div className="space-y-1">
          {open && <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-2">Overview</p>}
          <StatItem open={open} icon={<LayoutDashboard size={15}/>} label="All Tasks" value={stats.total} active color="#6366f1" />
          <StatItem open={open} icon={<CircleDot size={15}/>} label="To Do" value={stats.todo} color="#64748b" />
          <StatItem open={open} icon={<Clock size={15}/>} label="In Progress" value={stats.inprogress} color="#f59e0b" />
          <StatItem open={open} icon={<CheckCircle2 size={15}/>} label="Done" value={stats.done} color="#10b981" />
        </div>

        {/* Status Filter */}
        {open && (
          <div>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-2">Filter by Status</p>
            <div className="space-y-1">
              {[{ id: 'all', label: 'All Statuses' }, ...STATUSES].map(s => (
                <button
                  key={s.id}
                  onClick={() => setFilterStatus(s.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{
                    color: filterStatus === s.id ? '#fff' : '#94a3b8',
                    background: filterStatus === s.id ? 'rgba(99,102,241,0.2)' : 'transparent',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Priority Filter */}
        {open && (
          <div>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-2">Filter by Priority</p>
            <div className="space-y-1">
              {[{ id: 'all', label: 'All Priorities' }, ...PRIORITIES].map(p => (
                <button
                  key={p.id}
                  onClick={() => setFilterPriority(p.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2"
                  style={{
                    color: filterPriority === p.id ? '#fff' : '#94a3b8',
                    background: filterPriority === p.id ? 'rgba(99,102,241,0.2)' : 'transparent',
                  }}
                >
                  {p.color && <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />}
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Assignee Filter */}
        {open && (
          <div>
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-2">Filter by Assignee</p>
            <div className="space-y-1">
              <button
                onClick={() => setFilterAssignee('all')}
                className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                style={{
                  color: filterAssignee === 'all' ? '#fff' : '#94a3b8',
                  background: filterAssignee === 'all' ? 'rgba(99,102,241,0.2)' : 'transparent',
                }}
              >
                All Members
              </button>
              {USERS.map(u => (
                <button
                  key={u.id}
                  onClick={() => setFilterAssignee(u.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2"
                  style={{
                    color: filterAssignee === u.id ? '#fff' : '#94a3b8',
                    background: filterAssignee === u.id ? 'rgba(99,102,241,0.2)' : 'transparent',
                  }}
                >
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0"
                    style={{ background: u.color + '33', color: u.color }}>
                    {u.avatar}
                  </span>
                  {u.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Team Area */}
      {open && (
        <div className="px-4 py-4 border-t border-white/5">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3">Team</p>
          <div className="flex -space-x-2">
            {USERS.map(u => (
              <div key={u.id}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold border-2 border-[#13131f] cursor-pointer hover:scale-110 transition-transform"
                style={{ background: u.color + '40', color: u.color }}
                title={u.name}
              >
                {u.avatar}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

function StatItem({ open, icon, label, value, color, active }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-default transition-all ${active ? 'bg-indigo-500/10' : 'hover:bg-white/5'}`}>
      <span style={{ color }}>{icon}</span>
      {open && (
        <>
          <span className="text-xs text-slate-400 flex-1">{label}</span>
          <span className="text-xs font-bold" style={{ color }}>{value}</span>
        </>
      )}
    </div>
  );
}
