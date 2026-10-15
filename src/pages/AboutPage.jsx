import React from 'react';
import { Building2, ShieldCheck, Target, Zap } from 'lucide-react';
export const AboutPage = () => {
    return (<div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          TRANSFORMING LOCAL GOVERNANCE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          About CivicFix Platform
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          CivicFix is a modern crowdsourced civic complaint dispatch and resolution infrastructure bridging residents and municipal administration.
        </p>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
            <Target className="w-5 h-5"/>
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Our Mission</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Eliminate municipal friction by providing transparent, geo-tagged complaint tracking that ensures every public grievance is heard and resolved.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5"/>
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Public Transparency</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Every step—from review to department assignment and work completion—is logged in open, audit-ready status timelines.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
            <Zap className="w-5 h-5"/>
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Rapid Dispatch</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Automated alerts instantly notify municipal maintenance crews, reducing response window times from weeks to hours.
          </p>
        </div>
      </div>

      {/* Municipal Alignment Banner */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Building2 className="w-6 h-6 text-blue-400"/>
          Built for City Administration & Citizens
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Traditional municipal helpline calls often result in lost complaint tickets or zero accountability. CivicFix solves this by equipping municipal authorities with a centralized dashboard for real-time ticket assignment, spam filtering, and workload analytics.
        </p>
      </div>
    </div>);
};
