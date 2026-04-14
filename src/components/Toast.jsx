import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertCircle, X } from 'lucide-react';

const TYPES = {
  success: { icon: <CheckCircle2 size={16} />, color: '#10b981', bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)' },
  error:   { icon: <XCircle size={16} />,      color: '#ef4444', bg: 'rgba(239,68,68,0.15)',   border: 'rgba(239,68,68,0.3)' },
  info:    { icon: <AlertCircle size={16} />,   color: '#6366f1', bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.3)' },
};

export function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onRemove={() => removeToast(t.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }) {
  const [visible, setVisible] = useState(false);
  const meta = TYPES[toast.type] || TYPES.info;

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => { setVisible(false); setTimeout(onRemove, 300); }, toast.duration || 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl min-w-[280px] max-w-sm transition-all duration-300"
      style={{
        background: meta.bg,
        border: `1px solid ${meta.border}`,
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(24px)',
      }}
    >
      <span style={{ color: meta.color, flexShrink: 0 }}>{meta.icon}</span>
      <p className="text-sm text-white flex-1 font-medium">{toast.message}</p>
      <button onClick={() => { setVisible(false); setTimeout(onRemove, 300); }}
        className="text-slate-500 hover:text-white transition-colors flex-shrink-0">
        <X size={13} />
      </button>
    </div>
  );
}

// Hook for easy use
let _toaster = null;
export function useToast() {
  const [toasts, setToasts] = useState([]);
  _toaster = setToasts;

  const addToast = (message, type = 'info', duration = 3500) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, message, type, duration }]);
  };

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  return { toasts, removeToast, toast: addToast };
}
