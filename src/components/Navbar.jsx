import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotifications } from '../context/NotificationContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { Building2, Bell, PlusCircle, Sun, Moon, LogOut, User, CheckCheck, Menu, X, ChevronDown, LayoutDashboard, FileText, } from 'lucide-react';
export const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [showNotifications, setShowNotifications] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const isActive = (path) => location.pathname === path;
    return (<header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5"/>
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                  Civic<span className="text-blue-600 dark:text-blue-400">Fix</span>
                </span>
                <span className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 -mt-1 tracking-wider uppercase">
                  Municipal Portal
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              <Link to="/" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/')
            ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                Home
              </Link>
              <Link to="/about" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/about')
            ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                About
              </Link>
              <Link to="/contact" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/contact')
            ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                Contact
              </Link>

              {isAuthenticated && (<>
                  <Link to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${location.pathname.includes('/dashboard')
                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                    <LayoutDashboard className="w-4 h-4"/>
                    Dashboard
                  </Link>

                  <Link to={isAdmin ? '/admin/complaints' : '/citizen/my-complaints'} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${location.pathname.includes('/complaints')
                ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 font-semibold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                    <FileText className="w-4 h-4"/>
                    Complaints
                  </Link>
                </>)}
            </nav>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button onClick={toggleTheme} className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
              {theme === 'light' ? <Moon className="w-5 h-5"/> : <Sun className="w-5 h-5"/>}
            </button>

            {isAuthenticated ? (<>
                {/* Quick Report Button for Citizen */}
                {!isAdmin && (<Link to="/citizen/report" className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]">
                    <PlusCircle className="w-4 h-4"/>
                    Report Issue
                  </Link>)}

                {/* Notifications Bell Dropdown */}
                <div className="relative">
                  <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <Bell className="w-5 h-5"/>
                    {unreadCount > 0 && (<span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>)}
                  </button>

                  {/* Notification Popover */}
                  {showNotifications && (<div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 py-3 z-50">
                      <div className="px-4 pb-2 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                            Notifications
                          </h4>
                          {unreadCount > 0 && (<span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 font-semibold">
                              {unreadCount} new
                            </span>)}
                        </div>
                        {unreadCount > 0 && (<button onClick={markAllAsRead} className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                            <CheckCheck className="w-3.5 h-3.5"/>
                            Mark all read
                          </button>)}
                      </div>

                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                        {notifications.length > 0 ? (notifications.map((n) => (<div key={n._id} onClick={() => {
                        markAsRead(n._id);
                        if (n.complaintId) {
                            navigate(`/complaint/${n.complaintId}`);
                            setShowNotifications(false);
                        }
                    }} className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors ${!n.isRead ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''}`}>
                              <div className="flex items-start justify-between">
                                <span className="font-semibold text-xs text-slate-900 dark:text-white">
                                  {n.title}
                                </span>
                                <span className="text-[10px] text-slate-400">
                                  {new Date(n.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                                {n.message}
                              </p>
                            </div>))) : (<div className="p-6 text-center text-xs text-slate-400">
                            No notifications yet
                          </div>)}
                      </div>

                      <div className="p-2 border-t border-slate-200 dark:border-slate-700 text-center">
                        <Link to="/notifications" onClick={() => setShowNotifications(false)} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                          View Notification Center &rarr;
                        </Link>
                      </div>
                    </div>)}
                </div>

                {/* User Menu Dropdown */}
                <div className="relative">
                  <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    <img src={user?.profileImage || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} alt={user?.name} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-700 object-cover"/>
                    <div className="hidden sm:block text-left">
                      <span className="block text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {user?.name}
                      </span>
                      <span className="block text-[10px] text-blue-600 dark:text-blue-400 font-semibold uppercase">
                        {isAdmin ? 'Municipal Admin' : 'Citizen'}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400"/>
                  </button>

                  {/* Dropdown Options */}
                  {showUserMenu && (<div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50">
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700">
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                      </div>

                      <Link to="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                        <User className="w-4 h-4 text-slate-400"/>
                        My Profile & Settings
                      </Link>

                      <Link to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'} onClick={() => setShowUserMenu(false)} className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                        <LayoutDashboard className="w-4 h-4 text-slate-400"/>
                        Dashboard
                      </Link>

                      <button onClick={() => {
                    setShowUserMenu(false);
                    logout();
                    navigate('/login');
                }} className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30">
                        <LogOut className="w-4 h-4"/>
                        Sign Out
                      </button>
                    </div>)}
                </div>
              </>) : (<div className="flex items-center gap-2">
                <Link to="/login" className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  Log In
                </Link>
                <Link to="/register" className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]">
                  Register
                </Link>
              </div>)}

            {/* Mobile Hamburger Menu button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (<div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              Home
            </Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              About
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              Contact
            </Link>

            {isAuthenticated && (<>
                <Link to={isAdmin ? '/admin/dashboard' : '/citizen/dashboard'} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                  Dashboard
                </Link>
                <Link to={isAdmin ? '/admin/complaints' : '/citizen/my-complaints'} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                  Complaints
                </Link>
                {!isAdmin && (<Link to="/citizen/report" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-bold bg-blue-600 text-white text-center">
                    Report Issue
                  </Link>)}
              </>)}
          </div>)}
      </div>
    </header>);
};
