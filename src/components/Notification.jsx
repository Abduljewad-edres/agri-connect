import { useApp } from '../context/AppContext';
import { CheckCircle, Info, AlertCircle } from 'lucide-react';

export default function Notification() {
  const { notification } = useApp();
  if (!notification) return null;
  const icons = { success: <CheckCircle size={16} />, info: <Info size={16} />, error: <AlertCircle size={16} /> };
  return (
    <div className={`toast toast-${notification.type || 'success'}`} role="alert">
      {icons[notification.type || 'success']}
      {notification.message}
    </div>
  );
}
