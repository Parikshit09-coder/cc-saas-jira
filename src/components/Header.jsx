import { Search, Plus, LayoutDashboard, List, Menu, Bell, Zap } from 'lucide-react';

export default function Header({ view, setView, searchQuery, setSearchQuery, onCreateTask, sidebarOpen, onToggleSidebar, taskCount }) {
  return (
    <header className="flex items-center gap-4 px-6 py-4 border-b border-white/5 flex-shrink-0"
      style={{ background: 'rgba(15,15,26,0.95)', backdropFilter: 'blur(12px)' }}>

      {!sidebarOpen && (
        <button onClick={onToggleSidebar} className="text-slate-500 hover:text-white transition-colors">
          <Menu size={18} />
        </button>
      )}

      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-base font-bold text-white leading-none">Project Board</h1>
          {taskCount > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>
              {taskCount}
            </span>
          )}
        </div>
        <p className="text-[11px] text-slate-500 mt-0.5">Manage your team's work</p>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-sm ml-4">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search tasks…"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full border rounded-lg pl-9 pr-4 py-2 text-sm text-slate-300 placeholder-slate-600 outline-none transition-all focus:border-indigo-500/60"
          style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.08)' }}
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* View Toggle */}
        <div className="flex items-center border rounded-lg p-1 gap-1"
          style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <button onClick={() => setView('board')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === 'board' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
            <LayoutDashboard size={13} /> Board
          </button>
          <button onClick={() => setView('list')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${view === 'list' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
            <List size={13} /> List
          </button>
        </div>

        {/* Notification Bell */}
        <button className="w-8 h-8 rounded-lg border flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/40 transition-all relative"
          style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.08)' }}>
          <Bell size={14} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500" />
        </button>

        {/* Create Task */}
        <button onClick={onCreateTask}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:shadow-lg hover:scale-[1.02] active:scale-95"
          style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 15px rgba(99,102,241,0.35)' }}>
          <Plus size={15} />
          New Task
        </button>
      </div>
    </header>
  );
}
