import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Toast from '../components/ui/Toast.jsx';
import { ToastContext } from './toastContext.js';

export default function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Set());

  const showToast = useCallback((message) => {
    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      setToasts((current) => current.filter((toast) => toast.id !== timer));
    }, 3000);

    timers.current.add(timer);
    setToasts((current) => [...current, { id: timer, message }]);
  }, []);

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach(clearTimeout);
      activeTimers.clear();
    };
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-list" role="status" aria-relevant="additions">
        {toasts.map((toast) => <Toast key={toast.id} message={toast.message} />)}
      </div>
    </ToastContext.Provider>
  );
}
