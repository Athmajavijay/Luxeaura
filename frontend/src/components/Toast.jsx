import { CheckCircle, XCircle } from 'lucide-react';

const Toast = ({ message, type = 'success' }) => {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-lg text-white animate-slide-up ${
        type === 'success' ? 'bg-green-600' : 'bg-red-600'
      }`}
    >
      {type === 'success' ? <CheckCircle /> : <XCircle />}
      <span className="font-medium">{message}</span>
    </div>
  );
};

export default Toast;
