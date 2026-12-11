import { createContext, useCallback, useContext, useEffect, useState } from "react";

// 알림은 화면이 바뀌어도 남아야 하므로 전역 상태(Context)로 둔다
const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [message, setMessage] = useState("");
  const show = useCallback((text) => setMessage(text), []);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => setMessage(""), 2500);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-area" role="status">
        {message && <p className="toast">{message}</p>}
      </div>
    </ToastContext.Provider>
  );
}
