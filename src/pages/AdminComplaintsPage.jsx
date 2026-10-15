import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { complaintService } from '../services/api.js';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { PriorityBadge } from '../components/PriorityBadge.jsx';
import { Search, Eye, Trash2, Wrench, Clock, ChevronLeft, ChevronRight, } from 'lucide-react';
export const AdminComplaintsPage = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    // Filters
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [status, setStatus] = useState('All');
    const [priority, setPriority] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    // Modal State
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [newStatus, setNewStatus] = useState('Pending');
    const [statusNote, setStatusNote] = useState('');
    const [resolutionNotes, setResolutionNotes] = useState('');
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [assignedTo, setAssignedTo] = useState('');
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
    const prioritiesList = ['All', 'Low', 'Medium', 'High', 'Critical'];
    const fetchComplaints = async () => {
        try {
            setLoading(true);
            const data = await complaintService.getComplaints({
                search,
                category,
                status,
                priority,
                page,
                limit: 10,
            });
            setComplaints(data.complaints || []);
            if (data.pagination) {
                setTotalPages(data.pagination.pages || 1);
            }
        }
        catch (err) {
            console.error('Error fetching admin complaints:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchComplaints();
    }, [search, category, status, priority, page]);
    const handleStatusSubmit = async () => {
        if (!selectedComplaint)
            return;
        try {
            await complaintService.updateStatus(selectedComplaint._id, newStatus, statusNote, resolutionNotes);
            setShowStatusModal(false);
            setStatusNote('');
            setResolutionNotes('');
            fetchComplaints();
        }
        catch (err) {
            alert('Failed to update complaint status');
        }
    };
    const handleAssignSubmit = async () => {
        if (!selectedComplaint || !assignedTo)
            return;
        try {
            await complaintService.assignComplaint(selectedComplaint._id, assignedTo);
            setShowAssignModal(false);
            setAssignedTo('');
            fetchComplaints();
        }
        catch (err) {
            alert('Failed to assign complaint');
        }
    };
    const handleDelete = async (id) => {
        if (!window.confirm('Delete this complaint ticket permanently?'))
            return;
        try {
            await complaintService.deleteComplaint(id);
            fetchComplaints();
        }
        catch (err) {
            alert('Failed to delete complaint');
        }
    };
    return (<div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Municipal Complaint Management
          </h1>
          <p className="text-xs text-slate-500">
            Dispatch issues to crews, update status stages, and manage citizen grievances.
          </p>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Search */}
        <div className="sm:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, address, pincode..." className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
        </div>

        {/* Category */}
        <div className="sm:col-span-3">
          <select value={category} onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
        }} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden">
            {categoriesList.map((c) => (<option key={c} value={c}>
                Category: {c}
              </option>))}
          </select>
        </div>

        {/* Status */}
        <div className="sm:col-span-3">
          <select value={status} onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
        }} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden">
            {statusesList.map((s) => (<option key={s} value={s}>
                Status: {s}
              </option>))}
          </select>
        </div>

        {/* Priority */}
        <div className="sm:col-span-2">
          <select value={priority} onChange={(e) => {
            setPriority(e.target.value);
            setPage(1);
        }} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden">
            {prioritiesList.map((p) => (<option key={p} value={p}>
                Priority: {p}
              </option>))}
          </select>
        </div>
      </div>

      {/* Complaint Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-xs">
        {loading ? (<div className="p-12 text-center text-xs text-slate-400">Loading complaints...</div>) : complaints.length > 0 ? (<table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="px-4 py-3">Ticket / Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Reported By</th>
                <th className="px-4 py-3">Assigned Crew</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {complaints.map((c) => (<tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                  <td className="px-4 py-3.5 max-w-xs">
                    <span className="block text-[10px] font-mono text-slate-400 font-bold">
                      #{c._id.slice(-6).toUpperCase()}
                    </span>
                    <Link to={`/complaint/${c._id}`} className="font-bold text-slate-900 dark:text-white hover:text-blue-600 line-clamp-1">
                      {c.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 font-semibold">
                    {c.category}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500 dark:text-slate-400 max-w-xs truncate">
                    {c.location.address}, {c.location.city}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">{c.reportedBy?.name || 'Citizen'}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-1 rounded bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[11px] font-bold">
                      {c.assignedTo || 'Unassigned'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <PriorityBadge priority={c.priority} size="sm"/>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={c.status} size="sm"/>
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-1">
                    <button onClick={() => {
                    setSelectedComplaint(c);
                    setNewStatus(c.status);
                    setShowStatusModal(true);
                }} className="p-1.5 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 font-bold hover:bg-blue-600 hover:text-white" title="Update Status">
                      <Clock className="w-3.5 h-3.5"/>
                    </button>
                    <button onClick={() => {
                    setSelectedComplaint(c);
                    setAssignedTo(c.assignedTo || '');
                    setShowAssignModal(true);
                }} className="p-1.5 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-950/60 font-bold hover:bg-purple-600 hover:text-white" title="Assign Department">
                      <Wrench className="w-3.5 h-3.5"/>
                    </button>
                    <Link to={`/complaint/${c._id}`} className="p-1.5 inline-flex rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200 hover:bg-slate-200" title="View Details">
                      <Eye className="w-3.5 h-3.5"/>
                    </Link>
                    <button onClick={() => handleDelete(c._id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 hover:bg-rose-600 hover:text-white" title="Delete Fake/Spam Ticket">
                      <Trash2 className="w-3.5 h-3.5"/>
                    </button>
                  </td>
                </tr>))}
            </tbody>
          </table>) : (<div className="p-12 text-center text-xs text-slate-400">
            No complaints found matching filters.
          </div>)}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (<div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1.5 rounded-lg border text-xs font-semibold disabled:opacity-40">
              <ChevronLeft className="w-4 h-4 inline"/> Prev
            </button>
            <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1.5 rounded-lg border text-xs font-semibold disabled:opacity-40">
              Next <ChevronRight className="w-4 h-4 inline"/>
            </button>
          </div>
        </div>)}

      {/* Status Modal */}
      {showStatusModal && selectedComplaint && (<div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 max-w-md w-full rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4 shadow-2xl">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Update Status: #{selectedComplaint._id.slice(-6).toUpperCase()}
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                New Status
              </label>
              <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold">
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Assigned">Assigned</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Audit Log Note
              </label>
              <textarea rows={2} value={statusNote} onChange={(e) => setStatusNote(e.target.value)} placeholder="Dispatched maintenance team to site..." className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"/>
            </div>

            {newStatus === 'Resolved' && (<div>
                <label className="block text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  Resolution Notes
                </label>
                <textarea rows={2} value={resolutionNotes} onChange={(e) => setResolutionNotes(e.target.value)} placeholder="Describe repair execution..." className="w-full px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50/50 dark:bg-slate-900 text-xs"/>
              </div>)}

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowStatusModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100">
                Cancel
              </button>
              <button onClick={handleStatusSubmit} className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs">
                Save & Update
              </button>
            </div>
          </div>
        </div>)}

      {/* Assign Modal */}
      {showAssignModal && selectedComplaint && (<div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 max-w-md w-full rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4 shadow-2xl">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Assign Department
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department Name / Official
              </label>
              <input type="text" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="e.g. Electrical Division Team #3" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold"/>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowAssignModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100">
                Cancel
              </button>
              <button onClick={handleAssignSubmit} className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs">
                Assign
              </button>
            </div>
          </div>
        </div>)}
    </div>);
};
