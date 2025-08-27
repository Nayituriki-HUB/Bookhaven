
import React from 'react';
import type { Notification } from '../types';

interface NotificationProps extends Notification {
    onDismiss: (id: number) => void;
}

const NotificationItem: React.FC<NotificationProps> = ({ id, message, type, onDismiss }) => {
    const baseClasses = "relative w-full max-w-sm p-4 my-2 rounded-lg shadow-lg text-white transform transition-all duration-300 ease-in-out flex items-center justify-between";
    const typeClasses = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
    };

    React.useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss(id);
        }, 5000);
        return () => clearTimeout(timer);
    }, [id, onDismiss]);

    return (
        <div className={`${baseClasses} ${typeClasses[type]}`}>
            <span>{message}</span>
            <button onClick={() => onDismiss(id)} className="ml-4 font-bold">&times;</button>
        </div>
    );
};

interface NotificationCenterProps {
    notifications: Notification[];
    removeNotification: (id: number) => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ notifications, removeNotification }) => {
    return (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
            {notifications.map((notification) => (
                <NotificationItem key={notification.id} {...notification} onDismiss={removeNotification} />
            ))}
        </div>
    );
};

export default NotificationCenter;
