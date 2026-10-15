import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { LayoutDashboard, PlusCircle, FileText, Bell, User, Users, ShieldAlert, Building, } from 'lucide-react';
export const Sidebar = () => {
    const { isAdmin } = useAuth();
    const citizenLinks = [
        { to: '/citizen/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/citizen/report', label: 'Report New Issue', icon: PlusCircle },
        { to: '/citizen/my-complaints', label: 'My Complaints', icon: FileText },
        { to: '/notifications', label: 'Notifications', icon: Bell },
        { to: '/profile', label: 'My Profile', icon: User },
    ];
    const adminLinks = [
        { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
        { to: '/admin/complaints', label: 'Manage Complaints', icon: ShieldAlert },
        { to: '/admin/users', label: 'Manage Users', icon: Users },
        { to: '/notifications', label: 'Alerts', icon: Bell },
        { to: '/profile', label: 'Admin Profile', icon: User },
    ];
    const links = isAdmin ? adminLinks : citizenLinks;
    return (<aside className="w-full md:w-64 bg-white dark:bg-slate-800/80 border-r border-slate-200 dark:border-slate-800 p-4 shrink-0">
      <div className="mb-6 px-3 py-2 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200/80 dark:border-blue-900/60">
        <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-600 dark:text-blue-400">
          {isAdmin ? 'MUNICIPAL AUTHORITY' : 'CITIZEN PORTAL'}
        </span>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1.5">
          <Building className="w-4 h-4 text-blue-600"/>
          {isAdmin ? 'Admin Console' : 'Civic Dashboard'}
        </h3>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
            const Icon = link.icon;
            return (<NavLink key={link.to} to={link.to} className={({ isActive }) => `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 hover:text-slate-900 dark:hover:text-white'}`}>
              <Icon className="w-4 h-4"/>
              <span>{link.label}</span>
            </NavLink>);
        })}
      </nav>
    </aside>);
};
