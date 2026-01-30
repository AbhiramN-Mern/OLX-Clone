import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, options = {}) => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type: options.type || 'success', duration: options.duration || 3000 };
    setToasts((s) => [...s, toast]);
    setTimeout(() => {
      setToasts((s) => s.filter(t => t.id !== id));
    }, toast.duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        {toasts.map(t => (
          <div key={t.id} className={`max-w-xs px-4 py-2 rounded shadow-lg text-white ${t.type === 'error' ? 'bg-red-600' : 'bg-olx-blue'}`}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);

export default ToastContext;
