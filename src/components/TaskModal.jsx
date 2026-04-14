import { useState } from 'react';
import { USERS, STATUSES, PRIORITIES } from '../data.js';
import { X, Trash2, Flag, MessageSquare, Send, Edit3, Check, Calendar, Loader2 } from 'lucide-react';

const PRIORITY_COLORS = { low: '#10b981', medium: '#f59e0b', high: '#ef4444' };
const STATUS_META = {
  todo:       { color: '#64748b', bg: 'rgba(100,116,139,0.15)', label: 'To Do' },
  inprogress: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)',  label: 'In Progress' },
  done:       { color: '#10b981', bg: 'rgba(16,185,129,0.15)',  label: 'Done' },
};

export default function TaskModal({ task, onClose, onUpdate, onDelete, onAddComment, onDeleteComment }) {
  const [commentText, setCommentText] = useState('');
  const [activeCommentUser, setActiveCommentUser] = useState(USERS[0].id);
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(task.title);
  const [editingDesc, setEditingDesc] = useState(false);
  const [descDraft, setDescDraft] = useState(task.description || '');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [saving, setSaving] = useState(false);

  const taskId = task.id || task._id;
  const assignee = USERS.find(u => u.id === task.assigneeId);
  const status = STATUS_META[task.status];
  const pColor = PRIORITY_COLORS[task.priority];

  const handleFieldUpdate = async (field, value) => {
    setSaving(true);
    try {
      await onUpdate({ ...task, [field]: value });
    } finally {
      setSaving(false);
    }
  };

  const saveTitle = async () => {
    if (titleDraft.trim() && titleDraft !== task.title) {
      await handleFieldUpdate('title', titleDraft.trim());
    }
    setEditingTitle(false);
  };

  const saveDesc = async () => {
    await handleFieldUpdate('description', descDraft);
    setEditingDesc(false);
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;
    setSubmittingComment(true);
    try {
      await onAddComment(taskId, activeCommentUser, commentText.trim());
      setCommentText('');
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />

      <div
        className="relative h-full w-full max-w-xl flex flex-col overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #16162a 0%, #13131f 100%)',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '-20px 0 60px rgba(0,0,0,0.5)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Saving indicator */}
        {saving && (
          <div className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #6366f1)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: status.bg, color: status.color }}>
              {status.label}
            </span>
            <span className="text-xs text-slate-600 font-mono">#{taskId?.slice(-6).toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { if (window.confirm('Delete this task?')) onDelete(taskId); }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
            >
              <Trash2 size={15} />
            </button>
            <button onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

          {/* Title */}
          <div>
            {editingTitle ? (
              <div className="flex gap-2 items-start">
                <textarea autoFocus value={titleDraft}
                  onChange={e => setTitleDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); saveTitle(); } if (e.key === 'Escape') setEditingTitle(false); }}
                  className="flex-1 bg-white/5 border border-indigo-500/50 rounded-lg px-3 py-2 text-white text-lg font-bold outline-none resize-none" rows={2} />
                <button onClick={saveTitle} className="mt-1 w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center hover:bg-indigo-500 transition-colors">
                  <Check size={14} className="text-white" />
                </button>
              </div>
            ) : (
              <div className="group flex items-start gap-2 cursor-text" onClick={() => setEditingTitle(true)}>
                <h2 className="text-xl font-bold text-white leading-snug flex-1">{task.title}</h2>
                <Edit3 size={14} className="text-slate-600 group-hover:text-indigo-400 mt-1 flex-shrink-0 transition-colors" />
              </div>
            )}
            <div className="flex items-center gap-2 mt-2 text-xs text-slate-600">
              <Calendar size={11} />
              {new Date(task.createdAt).toLocaleDateString('en', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-2 gap-3">
            <PropertyCard label="Status">
              <select value={task.status} onChange={e => handleFieldUpdate('status', e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none cursor-pointer"
                style={{ color: STATUS_META[task.status].color }}>
                {STATUSES.map(s => <option key={s.id} value={s.id} style={{ background: '#1e1e2e', color: '#e2e8f0' }}>{s.label}</option>)}
              </select>
            </PropertyCard>

            <PropertyCard label="Priority">
              <select value={task.priority} onChange={e => handleFieldUpdate('priority', e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none cursor-pointer"
                style={{ color: PRIORITY_COLORS[task.priority] }}>
                {PRIORITIES.map(p => <option key={p.id} value={p.id} style={{ background: '#1e1e2e', color: '#e2e8f0' }}>{p.label}</option>)}
              </select>
            </PropertyCard>

            <PropertyCard label="Assignee" className="col-span-2">
              <select value={task.assigneeId || ''} onChange={e => handleFieldUpdate('assigneeId', e.target.value || null)}
                className="w-full bg-transparent text-sm text-slate-300 outline-none cursor-pointer">
                <option value="" style={{ background: '#1e1e2e' }}>Unassigned</option>
                {USERS.map(u => <option key={u.id} value={u.id} style={{ background: '#1e1e2e', color: '#e2e8f0' }}>{u.name}</option>)}
              </select>
            </PropertyCard>
          </div>

          {/* Assignee Card */}
          {assignee && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                style={{ background: assignee.color + '30', color: assignee.color }}>{assignee.avatar}</div>
              <div>
                <p className="text-sm font-medium text-white">{assignee.name}</p>
                <p className="text-xs text-slate-500">Assignee</p>
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Description</p>
              {!editingDesc && (
                <button onClick={() => setEditingDesc(true)} className="text-xs text-slate-600 hover:text-indigo-400 transition-colors flex items-center gap-1">
                  <Edit3 size={11} /> Edit
                </button>
              )}
            </div>
            {editingDesc ? (
              <div className="space-y-2">
                <textarea autoFocus value={descDraft} onChange={e => setDescDraft(e.target.value)}
                  placeholder="Add a description..."
                  className="w-full bg-white/5 border border-indigo-500/50 rounded-lg px-3 py-2.5 text-sm text-slate-300 outline-none resize-none placeholder-slate-600" rows={4} />
                <div className="flex gap-2">
                  <button onClick={saveDesc} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-xs font-medium text-white hover:bg-indigo-500 transition-colors">Save</button>
                  <button onClick={() => setEditingDesc(false)} className="px-3 py-1.5 rounded-lg bg-white/5 text-xs font-medium text-slate-400 hover:text-white transition-colors">Cancel</button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-400 leading-relaxed cursor-text rounded-lg px-3 py-2.5 hover:bg-white/3 transition-colors"
                onClick={() => setEditingDesc(true)}>
                {task.description || <span className="text-slate-600 italic">Click to add a description…</span>}
              </p>
            )}
          </div>

          {/* Comments */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare size={14} className="text-indigo-400" />
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Activity <span className="text-indigo-400 font-bold ml-1">{task.comments?.length || 0}</span>
              </p>
            </div>

            <div className="space-y-3 mb-4">
              {(!task.comments || task.comments.length === 0) && (
                <p className="text-xs text-slate-600 italic text-center py-4">No comments yet. Start the conversation!</p>
              )}
              {task.comments?.map(comment => {
                const user = USERS.find(u => u.id === comment.userId);
                const commentId = comment.id || comment._id;
                return (
                  <div key={commentId} className="flex gap-3 group">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5"
                      style={{ background: user?.color + '30', color: user?.color }}>{user?.avatar}</div>
                    <div className="flex-1 rounded-xl px-3 py-2.5"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-white">{user?.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-600">
                            {new Date(comment.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <button onClick={() => onDeleteComment(taskId, commentId)}
                            className="text-slate-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                            <X size={11} />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">{comment.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Comment Box */}
            <div className="rounded-xl p-3 space-y-3"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex gap-2 flex-wrap items-center">
                {USERS.map(u => (
                  <button key={u.id} type="button" onClick={() => setActiveCommentUser(u.id)} title={u.name}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold transition-all"
                    style={{
                      background: activeCommentUser === u.id ? u.color + '50' : u.color + '20',
                      color: u.color,
                      outline: activeCommentUser === u.id ? `2px solid ${u.color}` : 'none',
                      outlineOffset: '2px',
                    }}>
                    {u.avatar}
                  </button>
                ))}
                <span className="text-xs text-slate-500 self-center ml-1">
                  as <strong className="text-slate-300">{USERS.find(u => u.id === activeCommentUser)?.name.split(' ')[0]}</strong>
                </span>
              </div>
              <div className="flex gap-2">
                <textarea value={commentText} onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAddComment(); } }}
                  placeholder="Write a comment… (Enter to send)"
                  className="flex-1 bg-white/5 border border-white/8 rounded-lg px-3 py-2 text-sm text-slate-300 outline-none resize-none placeholder-slate-600 focus:border-indigo-500/50 transition-colors" rows={2} />
                <button onClick={handleAddComment}
                  disabled={!commentText.trim() || submittingComment}
                  className="px-3 rounded-lg text-white transition-all disabled:opacity-30 hover:scale-105 active:scale-95 self-end pb-2"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>
                  {submittingComment ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyCard({ label, children, className = '' }) {
  return (
    <div className={`rounded-xl px-3 py-2.5 ${className}`}
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
      <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-1">{label}</p>
      {children}
    </div>
  );
}
