import React from 'react';

interface ToastProps {
  message: string | null;
}

export const ToastNotification: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      className="toast-notification show"
      id="toastNotification"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        padding: '12px 24px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-modal)',
        fontSize: '0.85rem',
        fontWeight: 600,
        letterSpacing: '0.02em',
        pointerEvents: 'none',
      }}
    >
      <span>{message}</span>
    </div>
  );
};
