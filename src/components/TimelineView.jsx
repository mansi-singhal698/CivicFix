import React from 'react';
import { Check, Clock, User, Calendar } from 'lucide-react';
const STEPS = [
    'Pending',
    'Under Review',
    'Assigned',
    'In Progress',
    'Resolved',
    'Closed',
];
export const TimelineView = ({ currentStatus, statusHistory }) => {
    const currentIndex = STEPS.indexOf(currentStatus);
    return (<div className="py-4">
      {/* Horizontal step progress bar */}
      <div className="relative mb-8 hidden md:block">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0"/>
        <div className="absolute top-1/2 left-0 h-1 bg-blue-600 dark:bg-blue-500 -translate-y-1/2 z-0 transition-all duration-500" style={{
            width: `${(Math.max(0, currentIndex) / (STEPS.length - 1)) * 100}%`,
        }}/>

        <div className="relative z-10 flex justify-between">
          {STEPS.map((step, idx) => {
            const isDone = idx <= currentIndex;
            const isCurrent = idx === currentIndex;
            return (<div key={step} className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${isCurrent
                    ? 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900/50 shadow-md'
                    : isDone
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                  {isDone ? <Check className="w-5 h-5 stroke-[2.5]"/> : idx + 1}
                </div>
                <span className={`mt-2 text-xs font-medium text-center max-w-[80px] ${isCurrent
                    ? 'text-blue-600 dark:text-blue-400 font-bold'
                    : isDone
                        ? 'text-slate-800 dark:text-slate-200'
                        : 'text-slate-400 dark:text-slate-500'}`}>
                  {step}
                </span>
              </div>);
        })}
        </div>
      </div>

      {/* Vertical Status Audit History Log */}
      <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-6">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-600"/>
          Detailed Activity & Status History
        </h4>

        <div className="space-y-4">
          {statusHistory && statusHistory.length > 0 ? (statusHistory.map((item, index) => (<div key={index} className="relative pl-6 pb-4 border-l-2 border-blue-200 dark:border-blue-900 last:border-l-0 last:pb-0">
                <div className="absolute -left-[9px] top-0.5 w-4 h-4 rounded-full bg-blue-600 border-2 border-white dark:border-slate-900"/>
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-lg border border-slate-200/80 dark:border-slate-700/60">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-sm text-blue-600 dark:text-blue-400">
                      {item.status}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3"/>
                      {new Date(item.timestamp).toLocaleString()}
                    </span>
                  </div>
                  {item.note && (<p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                      {item.note}
                    </p>)}
                  <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <User className="w-3 h-3"/>
                    Updated by: <span className="font-medium text-slate-700 dark:text-slate-300">{item.updatedBy}</span>
                  </div>
                </div>
              </div>))) : (<p className="text-xs text-slate-500 italic">No history log recorded yet.</p>)}
        </div>
      </div>
    </div>);
};
