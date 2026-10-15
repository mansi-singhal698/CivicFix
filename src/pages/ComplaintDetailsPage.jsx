import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { complaintService, commentService } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { StatusBadge } from '../components/StatusBadge.jsx';
import { PriorityBadge } from '../components/PriorityBadge.jsx';
import { TimelineView } from '../components/TimelineView.jsx';
import { MapContainerView } from '../components/MapContainerView.jsx';
import { MapPin, Calendar, User, MessageSquare, Send, Building, ArrowLeft, Trash2, Wrench, Clock, ExternalLink, } from 'lucide-react';
export const ComplaintDetailsPage = () => {
    const { id } = useParams();
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [complaint, setComplaint] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [commentLoading, setCommentLoading] = useState(false);
    // Admin status modal states
    const [showStatusModal, setShowStatusModal] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState('');
    const [statusNote, setStatusNote] = useState('');
    const [resolutionNotes, setResolutionNotes] = useState('');
    const [updatingStatus, setUpdatingStatus] = useState(false);
    // Admin assign modal states
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [assignedTo, setAssignedTo] = useState('');
    const [assignNote, setAssignNote] = useState('');
    const loadData = async () => {
        if (!id)
            return;
        try {
            setLoading(true);
            const data = await complaintService.getComplaintById(id);
            setComplaint(data);
            setSelectedStatus(data.status);
            setAssignedTo(data.assignedTo || '');
            const commentsData = await commentService.getComments(id);
            setComments(commentsData);
        }
        catch (err) {
            console.error('Error loading complaint details:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadData();
    }, [id]);
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!id || !newComment.trim())
            return;
        try {
            setCommentLoading(true);
            const posted = await commentService.postComment(id, newComment.trim());
            setComments((prev) => [...prev, posted]);
            setNewComment('');
        }
        catch (err) {
            alert('Failed to post comment');
        }
        finally {
            setCommentLoading(false);
        }
    };
    const handleUpdateStatus = async () => {
        if (!id || !selectedStatus)
            return;
        try {
            setUpdatingStatus(true);
            const updated = await complaintService.updateStatus(id, selectedStatus, statusNote, resolutionNotes);
            setComplaint(updated);
            setShowStatusModal(false);
            setStatusNote('');
            loadData();
        }
        catch (err) {
            alert('Failed to update status');
        }
        finally {
            setUpdatingStatus(false);
        }
    };
    const handleAssign = async () => {
        if (!id || !assignedTo)
            return;
        try {
            setUpdatingStatus(true);
            const updated = await complaintService.assignComplaint(id, assignedTo, assignNote);
            setComplaint(updated);
            setShowAssignModal(false);
            setAssignNote('');
            loadData();
        }
        catch (err) {
            alert('Failed to assign complaint');
        }
        finally {
            setUpdatingStatus(false);
        }
    };
    const handleDeleteSpam = async () => {
        if (!id || !window.confirm('Are you sure you want to delete this complaint? This action cannot be undone.'))
            return;
        try {
            await complaintService.deleteComplaint(id);
            alert('Complaint removed successfully');
            navigate(isAdmin ? '/admin/complaints' : '/citizen/my-complaints');
        }
        catch (err) {
            alert('Failed to delete complaint');
        }
    };
    if (loading) {
        return <div className="text-center py-20 text-xs text-slate-400">Loading complaint details...</div>;
    }
    if (!complaint) {
        return (<div className="max-w-xl mx-auto text-center py-16 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Complaint Ticket Not Found</h2>
        <Link to="/" className="text-xs font-bold text-blue-600 hover:underline">
          Return to Dashboard
        </Link>
      </div>);
    }
    return (<div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 pb-16">
      {/* Back Button */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors">
          <ArrowLeft className="w-4 h-4"/>
          Back
        </button>

        <span className="text-xs font-mono font-bold text-slate-400">
          Ticket #{complaint._id.slice(-8).toUpperCase()}
        </span>
      </div>

      {/* Main Ticket Banner */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-700 pb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
              {complaint.category}
            </span>
            <PriorityBadge priority={complaint.priority}/>
            <StatusBadge status={complaint.status} size="lg"/>
          </div>

          {/* Admin Control Action Buttons */}
          {isAdmin && (<div className="flex items-center gap-2">
              <button onClick={() => setShowStatusModal(true)} className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5"/>
                Update Status
              </button>
              <button onClick={() => setShowAssignModal(true)} className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5"/>
                Assign Department
              </button>
              <button onClick={handleDeleteSpam} className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:hover:bg-rose-900 rounded-xl" title="Delete Fake/Spam Complaint">
                <Trash2 className="w-4 h-4"/>
              </button>
            </div>)}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {complaint.title}
        </h1>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {complaint.description}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700 text-xs">
          <div>
            <span className="text-slate-400 block font-semibold">Reported By</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
              <User className="w-3.5 h-3.5 text-blue-600"/>
              {complaint.reportedBy?.name || 'Citizen'} ({complaint.reportedBy?.email})
            </span>
          </div>

          <div>
            <span className="text-slate-400 block font-semibold">Assigned Department</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
              <Building className="w-3.5 h-3.5 text-purple-600"/>
              {complaint.assignedTo || 'Unassigned'}
            </span>
          </div>

          <div>
            <span className="text-slate-400 block font-semibold">Date Logged</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-blue-600"/>
              {new Date(complaint.createdAt).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Status Progress Timeline */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
          Complaint Resolution Timeline
        </h3>
        <TimelineView currentStatus={complaint.status} statusHistory={complaint.statusHistory}/>
      </div>

      {/* Grid: Image Evidence & Map Location */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Images */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Uploaded Photo Evidence
          </h3>

          {complaint.images && complaint.images.length > 0 ? (<div className="grid grid-cols-2 gap-3">
              {complaint.images.map((img, index) => (<div key={index} className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 aspect-video group">
                  <img src={img} alt={`Evidence photo ${index + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                  <a href={img} target="_blank" rel="noopener noreferrer" className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" title="Open full size">
                    <ExternalLink className="w-3.5 h-3.5"/>
                  </a>
                </div>))}
            </div>) : (<div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
              No evidence images attached to this complaint.
            </div>)}
        </div>

        {/* Map Location */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-600"/>
              Incident Map Pin
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {complaint.location.city} ({complaint.location.pincode})
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
            📍 {complaint.location.address}
          </p>

          <MapContainerView complaints={[complaint]} height="250px"/>
        </div>
      </div>

      {/* Discussion & Public Comments Section */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-6">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600"/>
          Official Comments & Citizen Discussion ({comments.length})
        </h3>

        {/* Existing Comments List */}
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2 divide-y divide-slate-100 dark:divide-slate-700/60">
          {comments.length > 0 ? (comments.map((comment) => {
            const commentUser = comment.userId;
            const isOfficial = commentUser?.role === 'admin';
            return (<div key={comment._id} className="pt-4 first:pt-0 flex items-start gap-3">
                  <img src={commentUser?.profileImage ||
                    `https://api.dicebear.com/7.x/initials/svg?seed=${commentUser?.name || 'User'}`} alt={commentUser?.name} className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"/>
                  <div className="flex-1 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">
                          {commentUser?.name || 'User'}
                        </span>
                        {isOfficial ? (<span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                            Municipal Authority
                          </span>) : (<span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                            Citizen
                          </span>)}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {comment.message}
                    </p>
                  </div>
                </div>);
        })) : (<p className="text-xs text-slate-400 italic text-center py-4">
              No comments posted yet.
            </p>)}
        </div>

        {/* Add Comment Box */}
        <form onSubmit={handleAddComment} className="pt-4 border-t border-slate-100 dark:border-slate-700 flex gap-3">
          <input type="text" required value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Type a comment or ask an official question..." className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
          <button type="submit" disabled={commentLoading} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 shrink-0 disabled:opacity-50">
            <Send className="w-4 h-4"/>
            Post
          </button>
        </form>
      </div>

      {/* Admin Modal: Status Change */}
      {showStatusModal && (<div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 max-w-md w-full rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4 shadow-2xl">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Update Complaint Status
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                New Status Stage
              </label>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold">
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
                Audit Timeline Note
              </label>
              <textarea rows={2} value={statusNote} onChange={(e) => setStatusNote(e.target.value)} placeholder="e.g. Dispatched maintenance truck to site..." className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"/>
            </div>

            {selectedStatus === 'Resolved' && (<div>
                <label className="block text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  Resolution Notes (Final Action Taken)
                </label>
                <textarea rows={2} value={resolutionNotes} onChange={(e) => setResolutionNotes(e.target.value)} placeholder="Describe repair work executed..." className="w-full px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50/50 dark:bg-slate-900 text-xs"/>
              </div>)}

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowStatusModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
                Cancel
              </button>
              <button onClick={handleUpdateStatus} disabled={updatingStatus} className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs">
                Save & Dispatch Notification
              </button>
            </div>
          </div>
        </div>)}

      {/* Admin Modal: Assign Department */}
      {showAssignModal && (<div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 max-w-md w-full rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4 shadow-2xl">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Assign to Department / Official
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Department Name or Lead Officer
              </label>
              <input type="text" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="e.g. Public Works Asphalt Crew #2" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-bold"/>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Dispatch Note
              </label>
              <textarea rows={2} value={assignNote} onChange={(e) => setAssignNote(e.target.value)} placeholder="Instructions for assigned crew..." className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs"/>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setShowAssignModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
                Cancel
              </button>
              <button onClick={handleAssign} disabled={updatingStatus} className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs">
                Assign & Notify Resident
              </button>
            </div>
          </div>
        </div>)}
    </div>);
};
