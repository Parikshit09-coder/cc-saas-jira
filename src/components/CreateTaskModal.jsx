import { useState } from 'react';
import { USERS, STATUSES, PRIORITIES } from '../data.js';
import { X, Zap, Loader2 } from 'lucide-react';

export default function CreateTaskModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium', assigneeId: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErrors({ title: 'Title is required' }); return; }
    setLoading(true);
    try {
      await onCreate({ ...form, title: form.title.trim(), description: form.description.trim(), assigneeId: form.assigneeId || null });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }} />

      <div className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #16162a 0%, #13131f 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
        }}
        onClick={e => e.stopPropagation()}>

        {/* Top glow line */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #6366f1, #8b5cf6, transparent)' }} />

        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
            <Zap size={15} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Create New Task</h2>
            <p className="text-[11px] text-slate-500">Add a task to your board</p>
          </div>
          <button onClick={onClose}
            className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Title <span className="text-red-400">*</span></label>
            <input autoFocus type="text" value={form.title} onChange={e => set('title', e.target.value)}
              placeholder="What needs to be done?"
              className="w-full bg-white/5 border rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 outline-none transition-all focus:border-indigo-500/50"
              style={{ borderColor: errors.title ? 'rgba(239,68,68,0.6)' : 'rgba(255,255,255,0.08)' }} />
            {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Description</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              placeholder="Add more context (optional)…"
              className="w-full bg-white/5 border border-white/8 rounded-lg px-3 py-2.5 text-sm text-white placeholder-slate-600 outline-none resize-none focus:border-indigo-500/50 transition-all" rows={3} />
          </div>

          {/* Status + Priority */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Status</label>
              <select value={form.status} onChange={e => set('status', e.target.value)}
                className="w-full border border-white/8 rounded-lg px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.05)' }}>
                {STATUSES.map(s => <option key={s.id} value={s.id} style={{ background: '#1e1e2e', color: '#e2e8f0' }}>{s.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Priority</label>
              <select value={form.priority} onChange={e => set('priority', e.target.value)}
                className="w-full border border-white/8 rounded-lg px-3 py-2.5 text-sm text-slate-300 outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.05)' }}>
                {PRIORITIES.map(p => <option key={p.id} value={p.id} style={{ background: '#1e1e2e', color: '#e2e8f0' }}>{p.label}</option>)}
              </select>
            </div>
          </div>

          {/* Assignee Picker */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Assign To</label>
            <div className="flex gap-2 flex-wrap">
              <button type="button" onClick={() => set('assigneeId', '')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: !form.assigneeId ? 'rgba(99,102,241,0.25)' : 'rgba(255,255,255,0.05)',
                  color: !form.assigneeId ? '#a5b4fc' : '#64748b',
                  border: !form.assigneeId ? '1px solid rgba(99,102,241,0.4)' : '1px solid rgba(255,255,255,0.08)',
                }}>Unassigned</button>
              {USERS.map(u => (
                <button key={u.id} type="button" onClick={() => set('assigneeId', u.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: form.assigneeId === u.id ? u.color + '25' : 'rgba(255,255,255,0.05)',
                    color: form.assigneeId === u.id ? u.color : '#64748b',
                    border: form.assigneeId === u.id ? `1px solid ${u.color}60` : '1px solid rgba(255,255,255,0.08)',
                  }}>
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                    style={{ background: u.color + '30', color: u.color }}>{u.avatar}</span>
                  {u.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70"
              style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 20px rgba(99,102,241,0.35)' }}>
              {loading ? <><Loader2 size={15} className="animate-spin" /> Creating…</> : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
