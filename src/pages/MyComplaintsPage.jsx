import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { complaintService } from '../services/api.js';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { PriorityBadge } from '../components/PriorityBadge.jsx';
import { Search, PlusCircle, MapPin, Calendar, Grid, List as ListIcon, ChevronLeft, ChevronRight, Eye, } from 'lucide-react';
export const MyComplaintsPage = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    // Filters state
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [status, setStatus] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const categoriesList = [
        'All',
        'Road Damage',
        'Garbage',
        'Water Leakage',
        'Electricity',
        'Street Light',
        'Drainage',
        'Sewage',
        'Public Property Damage',
        'Other',
    ];
    const statusesList = [
        'All',
        'Pending',
        'Under Review',
        'Assigned',
        'In Progress',
        'Resolved',
        'Closed',
    ];
    const fetchComplaints = async () => {
        try {
            setLoading(true);
            const data = await complaintService.getComplaints({
                mineOnly: true,
                search,
                category,
                status,
                page,
                limit: 9,
            });
            setComplaints(data.complaints || []);
            if (data.pagination) {
                setTotalPages(data.pagination.pages || 1);
            }
        }
        catch (err) {
            console.error('Error fetching complaints:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchComplaints();
    }, [search, category, status, page]);
    return (<div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            My Submitted Complaints
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track and manage your reported civic issues.
          </p>
        </div>

        <Link to="/citizen/report" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2">
          <PlusCircle className="w-4 h-4"/>
          Report New Issue
        </Link>
      </div>

      {/* Search & Filter Controls Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Search */}
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title, location..." className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
        </div>

        {/* Category Filter */}
        <div className="sm:col-span-3">
          <select value={category} onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
        }} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden">
            {categoriesList.map((c) => (<option key={c} value={c}>
                Category: {c}
              </option>))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="sm:col-span-3">
          <select value={status} onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
        }} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden">
            {statusesList.map((s) => (<option key={s} value={s}>
                Status: {s}
              </option>))}
          </select>
        </div>

        {/* View Mode Toggle */}
        <div className="sm:col-span-1 flex justify-end gap-1">
          <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg border text-xs ${viewMode === 'grid'
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`} title="Grid View">
            <Grid className="w-4 h-4"/>
          </button>
          <button onClick={() => setViewMode('table')} className={`p-2 rounded-lg border text-xs ${viewMode === 'table'
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}`} title="Table View">
            <ListIcon className="w-4 h-4"/>
          </button>
        </div>
      </div>

      {/* Content Rendering */}
      {loading ? (<div className="text-center py-16 text-xs text-slate-400">Loading complaints list...</div>) : complaints.length > 0 ? (<>
          {viewMode === 'grid' ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {complaints.map((c) => (<div key={c._id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                  {/* Image Header */}
                  <div className="relative h-44 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    {c.images && c.images.length > 0 ? (<img src={c.images[0]} alt={c.title} className="w-full h-full object-cover"/>) : (<div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-semibold">
                        No Evidence Photo
                      </div>)}
                    <div className="absolute top-2 left-2">
                      <StatusBadge status={c.status}/>
                    </div>
                    <div className="absolute top-2 right-2">
                      <PriorityBadge priority={c.priority} size="sm"/>
                    </div>
                  </div>

                  {/* Body Details */}
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                        <span className="font-bold text-blue-600 dark:text-blue-400 uppercase">
                          {c.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3"/>
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                        {c.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                        {c.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                      <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 line-clamp-1 max-w-[180px]">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0"/>
                        {c.location.address}
                      </span>

                      <Link to={`/complaint/${c._id}`} className="px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-bold transition-colors shrink-0">
                        Details &rarr;
                      </Link>
                    </div>
                  </div>
                </div>))}
            </div>) : (
            /* Table View */
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Title & Summary</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {complaints.map((c) => (<tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                      <td className="px-4 py-3.5 font-bold text-slate-900 dark:text-white max-w-xs truncate">
                        {c.title}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300 font-semibold">
                        {c.category}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 max-w-xs truncate">
                        {c.location.address}
                      </td>
                      <td className="px-4 py-3.5">
                        <PriorityBadge priority={c.priority} size="sm"/>
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={c.status} size="sm"/>
                      </td>
                      <td className="px-4 py-3.5 text-slate-400">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link to={`/complaint/${c._id}`} className="p-1.5 inline-flex items-center gap-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 font-bold hover:bg-blue-600 hover:text-white transition-colors">
                          <Eye className="w-3.5 h-3.5"/>
                          View
                        </Link>
                      </td>
                    </tr>))}
                </tbody>
              </table>
            </div>)}

          {/* Pagination Controls */}
          {totalPages > 1 && (<div className="flex items-center justify-between pt-4">
              <span className="text-xs text-slate-500">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40">
                  <ChevronLeft className="w-4 h-4 inline"/> Prev
                </button>
                <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40">
                  Next <ChevronRight className="w-4 h-4 inline"/>
                </button>
              </div>
            </div>)}
        </>) : (<div className="bg-white dark:bg-slate-800 p-12 text-center rounded-3xl border border-slate-200 dark:border-slate-700 space-y-3">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            No complaints found matching your search filters.
          </p>
          <button onClick={() => {
                setSearch('');
                setCategory('All');
                setStatus('All');
            }} className="text-xs font-bold text-blue-600 hover:underline">
            Reset Filters
          </button>
        </div>)}
    </div>);
};
