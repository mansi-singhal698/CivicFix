import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { complaintService } from '../services/api.js';
import { StatCard } from '../components/StatCard.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { PriorityBadge } from '../components/PriorityBadge.jsx';
import { MapContainerView } from '../components/MapContainerView.jsx';
import { FileText, Clock, Wrench, CheckCircle2, PlusCircle, MapPin, Calendar, } from 'lucide-react';
export const CitizenDashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [counts, setCounts] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0,
    });
    useEffect(() => {
        const fetchCitizenData = async () => {
            try {
                setLoading(true);
                const data = await complaintService.getComplaints({ mineOnly: true, limit: 10 });
                const list = data.complaints || [];
                setComplaints(list);
                const total = list.length;
                const pending = list.filter((c) => c.status === 'Pending' || c.status === 'Under Review').length;
                const inProgress = list.filter((c) => c.status === 'In Progress' || c.status === 'Assigned').length;
                const resolved = list.filter((c) => c.status === 'Resolved' || c.status === 'Closed').length;
                setCounts({ total, pending, inProgress, resolved });
            }
            catch (err) {
                console.error('Error loading citizen dashboard:', err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchCitizenData();
    }, []);
    return (<div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-200 bg-blue-500/30 px-3 py-1 rounded-full border border-blue-400/30">
            Citizen Resident Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
            Track your submitted complaints, receive official status updates, or submit a new report for local neighborhood issues.
          </p>
        </div>

        <Link to="/citizen/report" className="px-6 py-3.5 bg-white hover:bg-blue-50 text-blue-700 font-extrabold text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-transform hover:scale-105 shrink-0">
          <PlusCircle className="w-5 h-5 text-blue-600"/>
          Report New Issue
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Reports" value={counts.total} subtitle="All complaints logged" icon={FileText} colorClass="text-blue-600 dark:text-blue-400" bgClass="bg-blue-50 dark:bg-blue-950/60"/>
        <StatCard title="Pending / Review" value={counts.pending} subtitle="Awaiting dispatch" icon={Clock} colorClass="text-amber-600 dark:text-amber-400" bgClass="bg-amber-50 dark:bg-amber-950/60"/>
        <StatCard title="In Progress" value={counts.inProgress} subtitle="Under repair by crew" icon={Wrench} colorClass="text-cyan-600 dark:text-cyan-400" bgClass="bg-cyan-50 dark:bg-cyan-950/60"/>
        <StatCard title="Resolved" value={counts.resolved} subtitle="Completed fixes" icon={CheckCircle2} colorClass="text-emerald-600 dark:text-emerald-400" bgClass="bg-emerald-50 dark:bg-emerald-950/60"/>
      </div>

      {/* Main Grid: My Recent Complaints & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Complaints Table/Cards */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                My Recent Reported Complaints
              </h3>
              <p className="text-xs text-slate-500">Live timeline & status updates</p>
            </div>
            <Link to="/citizen/my-complaints" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
              View All &rarr;
            </Link>
          </div>

          {loading ? (<div className="text-center py-12 text-xs text-slate-400">Loading complaints...</div>) : complaints.length > 0 ? (<div className="space-y-3">
              {complaints.slice(0, 5).map((c) => (<div key={c._id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition-all bg-slate-50/50 dark:bg-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5 max-w-md">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                        {c.category}
                      </span>
                      <PriorityBadge priority={c.priority} size="sm"/>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3"/>
                        {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Link to={`/complaint/${c._id}`} className="font-bold text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 line-clamp-1 block">
                      {c.title}
                    </Link>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0"/>
                      {c.location.address}, {c.location.city}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200 dark:border-slate-700">
                    <StatusBadge status={c.status}/>
                    <Link to={`/complaint/${c._id}`} className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
                      Track Details &rarr;
                    </Link>
                  </div>
                </div>))}
            </div>) : (<div className="text-center py-12 space-y-3">
              <p className="text-xs text-slate-500">You haven't reported any civic complaints yet.</p>
              <Link to="/citizen/report" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl">
                <PlusCircle className="w-4 h-4"/>
                Report First Issue
              </Link>
            </div>)}
        </div>

        {/* Local Complaints Map View */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600"/>
                Location Map
              </h3>
              <p className="text-xs text-slate-500">Your reported pins on map</p>
            </div>
          </div>

          <MapContainerView complaints={complaints} height="320px"/>
        </div>
      </div>
    </div>);
};
