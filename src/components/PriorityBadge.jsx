import React from 'react';
import { AlertTriangle, AlertCircle, ShieldAlert, ArrowDown } from 'lucide-react';
export const PriorityBadge = ({ priority, size = 'md' }) => {
    let badgeClass = '';
    let Icon = ArrowDown;
    switch (priority) {
        case 'Low':
            badgeClass = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
            Icon = ArrowDown;
            break;
        case 'Medium':
            badgeClass = 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300 border-sky-200 dark:border-sky-800/60';
            Icon = AlertCircle;
            break;
        case 'High':
            badgeClass = 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300 border-orange-200 dark:border-orange-800/60';
            Icon = AlertTriangle;
            break;
        case 'Critical':
            badgeClass = 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border-rose-200 dark:border-rose-800/60 font-semibold animate-pulse';
            Icon = ShieldAlert;
            break;
    }
    const sizeStyle = size === 'sm' ? 'text-xs px-2 py-0.5 space-x-1' : 'text-xs px-2.5 py-1 space-x-1.5 font-medium';
    return (<span className={`inline-flex items-center rounded-md border ${badgeClass} ${sizeStyle}`}>
      <Icon className="w-3.5 h-3.5"/>
      <span>{priority} Priority</span>
    </span>);
};
