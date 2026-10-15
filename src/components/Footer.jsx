import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, PhoneCall, Mail, ShieldCheck, Heart } from 'lucide-react';
export const Footer = () => {
    return (<footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5"/>
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Civic<span className="text-blue-400">Fix</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Transparent, rapid crowdsourced civic issue reporting platform empowering residents and municipal authorities to solve community issues collaboratively.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"/>
              Municipal Dispatch Server Live
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home Portal
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About CivicFix
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Helplines
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Complaint Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Issue Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>Potholes & Road Damage</li>
              <li>Garbage & Solid Waste</li>
              <li>Water Leakage & Mains</li>
              <li>Streetlights & Power</li>
              <li>Drainage & Waterlogging</li>
            </ul>
          </div>

          {/* Emergency Municipal Helpline */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Municipal Helpdesk
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-400 shrink-0"/>
                Toll-Free Helpline: 1800-CIVIC-FIX (24/7)
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0"/>
                helpdesk@civicfix.gov
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0"/>
                ISO 27001 Certified Governance
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CivicFix Municipal Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for transparent civic engagement & responsive municipal care <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500"/>
          </p>
        </div>
      </div>
    </footer>);
};
