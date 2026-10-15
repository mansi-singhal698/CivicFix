import React, { useState } from 'react';
import { PhoneCall, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
export const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };
    return (<div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          24/7 SUPPORT & HELPLINES
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Contact Municipal Helpdesk
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Have questions, emergency civic reports, or feedback? Get in touch with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Information & Helplines */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-lg space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-blue-200"/>
              Emergency Municipal Helplines
            </h3>
            <div className="space-y-3 text-xs border-t border-blue-500/50 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Central Civic Control Room:</span>
                <span className="font-bold text-white">1800-CIVIC-FIX</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Water Supply Leakage:</span>
                <span className="font-bold text-white">1800-555-0122</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Electricity Faults:</span>
                <span className="font-bold text-white">1800-555-0199</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Sanitation & Garbage:</span>
                <span className="font-bold text-white">1800-555-0144</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Municipal Headquarters
            </h4>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5"/>
                City Hall, 100 Civic Center Plaza, Metro City, PC 90001
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600 shrink-0"/>
                support@civicfix.gov
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600 shrink-0"/>
                Office Hours: Mon - Fri (8:00 AM - 6:00 PM)
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          {submitted ? (<div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6"/>
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Message Sent Successfully
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Thank you for contacting CivicFix helpdesk. A municipal officer will reply to your inquiry within 24 hours.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">
                Send Another Message
              </button>
            </div>) : (<form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4">
                Send a Inquiry / Feedback Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Full Name
                  </label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="John Doe" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject
                </label>
                <input type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} placeholder="Inquiry about complaint process or feedback" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Message Details
                </label>
                <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Type your question or message here..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
              </div>

              <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20">
                <Send className="w-4 h-4"/>
                Submit Message
              </button>
            </form>)}
        </div>
      </div>
    </div>);
};
