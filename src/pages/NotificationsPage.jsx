import React from 'react';
import { useNotifications } from '../context/NotificationContext.jsx';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Calendar, ArrowRight } from 'lucide-react';
export const NotificationsPage = () => {
    const { notifications, unreadCount, markAsRead, markAllAsRead, isLoading } = useNotifications();
    return (<div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6 pb-12">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Bell className="w-5 h-5"/>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Notification Center
            </h1>
            <p className="text-xs text-slate-500">Live complaint updates & official dispatch alerts</p>
          </div>
        </div>

        {unreadCount > 0 && (<button onClick={markAllAsRead} className="px-4 py-2 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-bold text-xs rounded-xl hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-1.5">
            <CheckCheck className="w-4 h-4"/>
            Mark All Read
          </button>)}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 overflow-hidden divide-y divide-slate-100 dark:divide-slate-700/60 shadow-xs">
        {isLoading ? (<div className="p-12 text-center text-xs text-slate-400">Loading alerts...</div>) : notifications.length > 0 ? (notifications.map((n) => (<div key={n._id} onClick={() => markAsRead(n._id)} className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${!n.isRead ? 'bg-blue-50/40 dark:bg-blue-950/20' : 'hover:bg-slate-50/50 dark:hover:bg-slate-700/30'}`}>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {!n.isRead && (<span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"/>)}
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {n.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {n.message}
                </p>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 pt-1">
                  <Calendar className="w-3 h-3"/>
                  {new Date(n.createdAt).toLocaleString()}
                </span>
              </div>

              {n.complaintId && (<Link to={`/complaint/${n.complaintId}`} className="px-3.5 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition-colors shrink-0 self-start sm:self-center flex items-center gap-1">
                  View Ticket <ArrowRight className="w-3.5 h-3.5"/>
                </Link>)}
            </div>))) : (<div className="p-12 text-center text-xs text-slate-400">
            No notifications in your inbox.
          </div>)}
      </div>
    </div>);
};
