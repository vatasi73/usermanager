import { useEffect, useState } from 'react';

interface CustomNotificationProps {
  message: string;
  type: 'success' | 'error';
  duration?: number;
  onClose?: () => void;
}

export function CustomNotification({ message, type, duration = 3000, onClose }: CustomNotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const backgroundColor = type === 'success' ? '#28a745' : '#dc3545';

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        backgroundColor,
        color: '#ffffff',
        padding: '14px 20px',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: 500,
        zIndex: 999999,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        border: 'none',
        maxWidth: '400px',
        wordWrap: 'break-word',
        animation: 'slideIn 0.3s ease-out',
      }}
    >
      {message}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
