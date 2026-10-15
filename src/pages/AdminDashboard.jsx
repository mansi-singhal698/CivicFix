import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService, complaintService } from '../services/api.js';
import { StatCard } from '../components/StatCard.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { PriorityBadge } from '../components/PriorityBadge.jsx';
import { Users, FileText, Clock, CheckCircle2, TrendingUp, ShieldAlert, BarChart3, PieChart as PieIcon, } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend, } from 'recharts';
export const AdminDashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [recentComplaints, setRecentComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                setLoading(true);
                const data = await analyticsService.getDashboardData();
                setAnalytics(data);
                const list = await complaintService.getComplaints({ limit: 6 });
                setRecentComplaints(list.complaints || []);
            }
            catch (err) {
                console.error('Error fetching admin dashboard analytics:', err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);
    if (loading) {
        return <div className="text-center py-20 text-xs text-slate-400">Loading Municipal Analytics...</div>;
    }
    const kpis = analytics?.kpis || {
        totalComplaints: 0,
        pendingComplaints: 0,
        underReviewComplaints: 0,
        assignedComplaints: 0,
        inProgressComplaints: 0,
        resolvedComplaints: 0,
        closedComplaints: 0,
        completedCount: 0,
        resolutionRate: 0,
        totalUsers: 0,
        totalCitizens: 0,
    };
    const COLORS = ['#f59e0b', '#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#6b7280'];
    return (<div className="space-y-8 pb-12">
      {/* Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Municipal Authority Administration
          </span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">
            CivicFix Admin Operations Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Overview of citywide complaints, department dispatch workloads, and resolution metrics.
          </p>
        </div>

        <div className="flex gap-3">
          <Link to="/admin/complaints" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-transform hover:scale-105 shrink-0">
            Manage Complaints
          </Link>
          <Link to="/admin/users" className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl border border-slate-700 shrink-0">
            User Management
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Registered Users" value={kpis.totalUsers} subtitle={`${kpis.totalCitizens} Active Citizens`} icon={Users} colorClass="text-purple-600 dark:text-purple-400" bgClass="bg-purple-50 dark:bg-purple-950/60"/>
        <StatCard title="Total Complaints Logged" value={kpis.totalComplaints} subtitle="All municipal categories" icon={FileText} colorClass="text-blue-600 dark:text-blue-400" bgClass="bg-blue-50 dark:bg-blue-950/60"/>
        <StatCard title="Pending / Review" value={kpis.pendingComplaints + kpis.underReviewComplaints} subtitle="Needs crew assignment" icon={Clock} colorClass="text-amber-600 dark:text-amber-400" bgClass="bg-amber-50 dark:bg-amber-950/60"/>
        <StatCard title="In Progress" value={kpis.inProgressComplaints + kpis.assignedComplaints} subtitle="Active field work" icon={ShieldAlert} colorClass="text-cyan-600 dark:text-cyan-400" bgClass="bg-cyan-50 dark:bg-cyan-950/60"/>
        <StatCard title="Resolution Rate" value={`${kpis.resolutionRate}%`} subtitle={`${kpis.completedCount} Resolved / Closed`} icon={CheckCircle2} colorClass="text-emerald-600 dark:text-emerald-400" bgClass="bg-emerald-50 dark:bg-emerald-950/60"/>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Category Distribution Bar Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600"/>
              Complaints Volume by Category
            </h3>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.categoryStats || []} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2}/>
                <XAxis dataKey="category" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end"/>
                <YAxis tick={{ fontSize: 11 }}/>
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <PieIcon className="w-5 h-5 text-purple-600"/>
              Status Stage Breakdown
            </h3>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics?.statusDistribution || []} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value" label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                  {(analytics?.statusDistribution || []).map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]}/>))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Trend & Urgent Work table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Monthly Trend Chart */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600"/>
              Monthly Submission vs Resolution
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics?.monthlyTrend || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2}/>
                <XAxis dataKey="month" tick={{ fontSize: 11 }}/>
                <YAxis tick={{ fontSize: 11 }}/>
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#3b82f6" name="Total Logged" strokeWidth={2.5}/>
                <Line type="monotone" dataKey="resolved" stroke="#10b981" name="Resolved" strokeWidth={2.5}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Dispatches Table */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-3">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Recent Civic Complaints
              </h3>
              <p className="text-xs text-slate-500">Live feed requiring action or dispatch</p>
            </div>
            <Link to="/admin/complaints" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
              Full Dispatch Console &rarr;
            </Link>
          </div>

          <div className="space-y-3">
            {recentComplaints.slice(0, 4).map((c) => (<div key={c._id} className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center justify-between gap-3">
                <div className="space-y-1 max-w-sm">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                      {c.category}
                    </span>
                    <PriorityBadge priority={c.priority} size="sm"/>
                  </div>
                  <Link to={`/complaint/${c._id}`} className="font-bold text-xs text-slate-900 dark:text-white hover:text-blue-600 block line-clamp-1">
                    {c.title}
                  </Link>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={c.status} size="sm"/>
                  <Link to={`/complaint/${c._id}`} className="px-2.5 py-1 bg-blue-600 text-white font-bold text-xs rounded-lg shadow-xs">
                    Manage
                  </Link>
                </div>
              </div>))}
          </div>
        </div>
      </div>
    </div>);
};
