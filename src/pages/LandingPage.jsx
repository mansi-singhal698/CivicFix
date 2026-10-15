import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, MapPin, CheckCircle2, Clock, ArrowRight, Sparkles, Camera, Layers, Wrench, AlertTriangle, Lightbulb, Droplets, Trash2, } from 'lucide-react';
import { analyticsService, complaintService } from '../services/api.js';
import { MapContainerView } from '../components/MapContainerView.jsx';
export const LandingPage = () => {
    const [complaints, setComplaints] = useState([]);
    const [stats, setStats] = useState({
        total: 1250,
        resolved: 1040,
        activeCitizens: 3800,
        avgHours: '24 hrs',
    });
    useEffect(() => {
        const fetchData = async () => {
            try {
                const compData = await complaintService.getComplaints({ limit: 6 });
                if (compData.complaints) {
                    setComplaints(compData.complaints);
                }
                const analytics = await analyticsService.getDashboardData();
                if (analytics && analytics.kpis) {
                    setStats({
                        total: analytics.kpis.totalComplaints || 1250,
                        resolved: analytics.kpis.completedCount || 1040,
                        activeCitizens: analytics.kpis.totalUsers || 3800,
                        avgHours: '24 hrs',
                    });
                }
            }
            catch (err) {
                // Fallback default statistics
            }
        };
        fetchData();
    }, []);
    const categoriesList = [
        { name: 'Road Damage & Potholes', icon: Wrench, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50' },
        { name: 'Garbage & Cleanliness', icon: Trash2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50' },
        { name: 'Water Supply & Leakage', icon: Droplets, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' },
        { name: 'Street Lights & Grid', icon: Lightbulb, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/50' },
        { name: 'Drainage & Sewage', icon: Layers, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/50' },
        { name: 'Public Property Damage', icon: AlertTriangle, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/50' },
    ];
    return (<div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-blue-900 to-slate-900 text-white pt-16 pb-24 rounded-b-3xl sm:rounded-b-[2.5rem] shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.25),transparent)] pointer-events-none"/>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400"/>
                Crowdsourced Civic Action Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
                Spot a Civic Issue? <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-300">
                  Report it on CivicFix.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Empowering citizens to report potholes, garbage, streetlights, and water leakage directly to municipal authorities. Track real-time progress from report to resolution.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link to="/citizen/report" className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-base shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]">
                  <ShieldAlert className="w-5 h-5"/>
                  Report an Issue Now
                </Link>
                <Link to="/register" className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 backdrop-blur-md flex items-center justify-center gap-2 transition-all">
                  Join as Citizen
                  <ArrowRight className="w-5 h-5"/>
                </Link>
              </div>

              {/* Live Metric Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-blue-800/80 max-w-xl mx-auto lg:mx-0">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-white">{stats.total}+</p>
                  <p className="text-xs text-blue-300 font-medium">Issues Logged</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-emerald-400">{stats.resolved}+</p>
                  <p className="text-xs text-blue-300 font-medium">Issues Resolved</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-cyan-300">{stats.avgHours}</p>
                  <p className="text-xs text-blue-300 font-medium">Avg Response Time</p>
                </div>
              </div>
            </div>

            {/* Right Card / Preview */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl text-slate-900 space-y-4">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-full uppercase">
                      Live Incident Dispatch
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5"/> 10 mins ago
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Pothole Repair on Main St Crosswalk
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Assigned to Public Works Department. Asphalt crew dispatched to location.
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4"/> Status: In Progress
                    </span>
                    <span className="text-xs font-mono text-slate-400">#CF-8921</span>
                  </div>
                </div>

                <div className="bg-slate-900/80 text-white p-4 rounded-2xl border border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white"/>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">GPS Location Pinning</h4>
                    <p className="text-[11px] text-slate-300">
                      Auto-detect coordinates & pin exact problem spot on OpenStreetMap.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How CivicFix Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            SIMPLE 4-STEP PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            How CivicFix Works
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
            Seamlessly bridging the gap between vigilant citizens and municipal crews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            {
                step: '01',
                title: 'Spot & Capture',
                desc: 'Notice a pothole, broken streetlight, or garbage overflow. Snap a photo on your phone.',
                icon: Camera,
            },
            {
                step: '02',
                title: 'Pin Location & Submit',
                desc: 'Select category, drop location pin on the map, and submit complaint ticket.',
                icon: MapPin,
            },
            {
                step: '03',
                title: 'Municipal Assignment',
                desc: 'Authority reviews report and assigns dispatch crew to fix the issue.',
                icon: Wrench,
            },
            {
                step: '04',
                title: 'Live Resolution',
                desc: 'Receive live notifications and view resolution photos upon work completion.',
                icon: CheckCircle2,
            },
        ].map((item, index) => {
            const Icon = item.icon;
            return (<div key={index} className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-xs relative hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6"/>
                </div>
                <span className="absolute top-4 right-4 text-xs font-black text-slate-300 dark:text-slate-600">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>);
        })}
        </div>
      </section>

      {/* Complaint Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-3xl p-8 border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                COVERED CIVIC DOMAINS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                Report Complaints Across All Categories
              </h2>
            </div>
            <Link to="/citizen/report" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
              Start New Complaint Report &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categoriesList.map((cat, i) => {
            const Icon = cat.icon;
            return (<div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-center hover:scale-105 transition-transform">
                  <div className={`w-10 h-10 rounded-xl ${cat.color} flex items-center justify-center mx-auto mb-2`}>
                    <Icon className="w-5 h-5"/>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {cat.name}
                  </h4>
                </div>);
        })}
          </div>
        </div>
      </section>

      {/* Interactive Map Preview Section */}
      {complaints.length > 0 && (<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                  REAL-TIME GEOGRAPHIC MAP
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                  Live Public Complaints Map
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Explore active civic complaints logged across Metro City.
                </p>
              </div>
              <Link to="/login" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md">
                View Full Map in Portal
              </Link>
            </div>

            <MapContainerView complaints={complaints} height="400px"/>
          </div>
        </section>)}

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Make Your Neighborhood Cleaner & Safer?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Join thousands of active residents transforming local governance. Register your citizen account today in under 1 minute.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link to="/register" className="px-6 py-3 rounded-xl bg-white text-blue-700 font-bold text-sm shadow-md hover:bg-blue-50 transition-colors">
                Register Citizen Account
              </Link>
              <Link to="/login" className="px-6 py-3 rounded-xl bg-blue-800/80 text-white font-bold text-sm border border-blue-400/40 hover:bg-blue-800 transition-colors">
                Log In to Portal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>);
};
