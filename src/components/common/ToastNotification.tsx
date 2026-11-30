import React from 'react';

interface ToastProps {
  message: string | null;
}

/** Always-mounted live region so screen readers announce each message. */
export const ToastNotification: React.FC<ToastProps> = ({ message }) => {
  return (
    <div className="site-toast-region" role="status" aria-live="polite" aria-atomic="true">
      {message && (
        <div className="site-toast" key={message}>
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{message}</span>
        </div>
      )}
    </div>
  );
};
