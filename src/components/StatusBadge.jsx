import React from 'react';
import { Clock, Eye, UserCheck, Wrench, CheckCircle2, XCircle, } from 'lucide-react';
export const StatusBadge = ({ status, size = 'md' }) => {
    let bgColor = '';
    let textColor = '';
    let borderColor = '';
    let Icon = Clock;
    switch (status) {
        case 'Pending':
            bgColor = 'bg-amber-50 dark:bg-amber-950/40';
            textColor = 'text-amber-700 dark:text-amber-300';
            borderColor = 'border-amber-200 dark:border-amber-800/60';
            Icon = Clock;
            break;
        case 'Under Review':
            bgColor = 'bg-blue-50 dark:bg-blue-950/40';
            textColor = 'text-blue-700 dark:text-blue-300';
            borderColor = 'border-blue-200 dark:border-blue-800/60';
            Icon = Eye;
            break;
        case 'Assigned':
            bgColor = 'bg-purple-50 dark:bg-purple-950/40';
            textColor = 'text-purple-700 dark:text-purple-300';
            borderColor = 'border-purple-200 dark:border-purple-800/60';
            Icon = UserCheck;
            break;
        case 'In Progress':
            bgColor = 'bg-cyan-50 dark:bg-cyan-950/40';
            textColor = 'text-cyan-700 dark:text-cyan-300';
            borderColor = 'border-cyan-200 dark:border-cyan-800/60';
            Icon = Wrench;
            break;
        case 'Resolved':
            bgColor = 'bg-emerald-50 dark:bg-emerald-950/40';
            textColor = 'text-emerald-700 dark:text-emerald-300';
            borderColor = 'border-emerald-200 dark:border-emerald-800/60';
            Icon = CheckCircle2;
            break;
        case 'Closed':
            bgColor = 'bg-slate-100 dark:bg-slate-800';
            textColor = 'text-slate-700 dark:text-slate-300';
            borderColor = 'border-slate-300 dark:border-slate-700';
            Icon = XCircle;
            break;
    }
    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5 space-x-1',
        md: 'text-xs px-2.5 py-1 space-x-1.5 font-medium',
        lg: 'text-sm px-3 py-1.5 space-x-2 font-medium',
    };
    const iconSizes = {
        sm: 'w-3 h-3',
        md: 'w-3.5 h-3.5',
        lg: 'w-4 h-4',
    };
    return (<span className={`inline-flex items-center rounded-full border ${bgColor} ${textColor} ${borderColor} ${sizeClasses[size]}`}>
      <Icon className={iconSizes[size]}/>
      <span>{status}</span>
    </span>);
};
