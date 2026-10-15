import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Building2, Lock, Mail, ArrowRight, UserCheck, ShieldCheck, AlertCircle } from 'lucide-react';
export const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const loggedUser = await login(email, password);
            if (loggedUser.role === 'admin') {
                navigate('/admin/dashboard');
            }
            else {
                navigate(from === '/' ? '/citizen/dashboard' : from);
            }
        }
        catch (err) {
            setError(err.response?.data?.message || 'Invalid email or password');
        }
        finally {
            setLoading(false);
        }
    };
    const handleQuickLogin = async (type) => {
        setError('');
        setLoading(true);
        const quickEmail = type === 'admin' ? 'admin@civicfix.gov' : 'sarah@example.com';
        const quickPass = 'password123';
        setEmail(quickEmail);
        setPassword(quickPass);
        try {
            const loggedUser = await login(quickEmail, quickPass);
            if (loggedUser.role === 'admin') {
                navigate('/admin/dashboard');
            }
            else {
                navigate('/citizen/dashboard');
            }
        }
        catch (err) {
            setError(err.response?.data?.message || 'Quick login failed');
        }
        finally {
            setLoading(false);
        }
    };
    return (<div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-500/20">
            <Building2 className="w-6 h-6"/>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Log In to CivicFix Portal
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Access your citizen complaint dashboard or municipal admin console.
          </p>
        </div>

        {/* Quick Test Login Buttons */}
        <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200 dark:border-blue-900 space-y-2">
          <p className="text-[11px] font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider text-center">
            Instant Demo Account Quick Login
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => handleQuickLogin('citizen')} disabled={loading} className="py-2 px-3 rounded-xl bg-white dark:bg-slate-800 border border-blue-300 dark:border-blue-700 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-blue-100 dark:hover:bg-slate-700 flex items-center justify-center gap-1.5 shadow-xs">
              <UserCheck className="w-3.5 h-3.5 text-blue-600"/>
              Demo Citizen
            </button>
            <button type="button" onClick={() => handleQuickLogin('admin')} disabled={loading} className="py-2 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 flex items-center justify-center gap-1.5 shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400"/>
              Demo Admin
            </button>
          </div>
        </div>

        {error && (<div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0"/>
            <span>{error}</span>
          </div>)}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-blue-500/20 disabled:opacity-50">
            {loading ? 'Authenticating...' : 'Sign In to Portal'}
            {!loading && <ArrowRight className="w-4 h-4"/>}
          </button>

          <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Don't have an account yet?{' '}
              <Link to="/register" className="font-bold text-blue-600 dark:text-blue-400 hover:underline">
                Register as Citizen
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>);
};
