import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintService } from '../services/api.js';
import { LocationPicker } from '../components/LocationPicker.jsx';
import { ImageUploadPreview } from '../components/ImageUploadPreview.jsx';
import { ShieldAlert, Send, AlertCircle, MapPin, Tag, FileText, AlertTriangle, } from 'lucide-react';
export const ReportIssuePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Road Damage',
        priority: 'Medium',
        images: [],
        location: {
            address: '',
            city: 'Metro City',
            pincode: '90001',
            latitude: 37.7749,
            longitude: -122.4194,
        },
    });
    const categoriesList = [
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
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.location.address) {
            setError('Please fill in issue title, description, and street address.');
            return;
        }
        try {
            setLoading(true);
            setError('');
            const created = await complaintService.createComplaint(formData);
            navigate(`/complaint/${created._id}`);
        }
        catch (err) {
            setError(err.response?.data?.message || 'Failed to submit complaint. Please check fields.');
        }
        finally {
            setLoading(false);
        }
    };
    const handleLocationChange = (lat, lng) => {
        setFormData((prev) => ({
            ...prev,
            location: {
                ...prev.location,
                latitude: lat,
                longitude: lng,
            },
        }));
    };
    return (<div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
          <ShieldAlert className="w-6 h-6"/>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Report Civic Issue / Complaint
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Provide details, upload photos, and pin location for rapid municipal dispatch.
          </p>
        </div>
      </div>

      {error && (<div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0"/>
          <span>{error}</span>
        </div>)}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs space-y-6">
        {/* Category & Priority Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-blue-600"/>
              Complaint Category *
            </label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden">
              {categoriesList.map((cat) => (<option key={cat} value={cat}>
                  {cat}
                </option>))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600"/>
              Priority Level
            </label>
            <select value={formData.priority} onChange={(e) => setFormData({ ...formData, priority: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-hidden">
              <option value="Low">Low Priority (Minor maintenance)</option>
              <option value="Medium">Medium Priority (Standard issue)</option>
              <option value="High">High Priority (Urgent repair needed)</option>
              <option value="Critical">Critical Priority (Immediate hazard / safety risk)</option>
            </select>
          </div>
        </div>

        {/* Issue Title */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-blue-600"/>
            Issue Title / Summary *
          </label>
          <input type="text" required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Deep Pothole on Main St. Crosswalk or Broken Streetlight" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Detailed Description *
          </label>
          <textarea required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Describe the issue in detail, including hazards, estimated size, duration, or landmarks nearby..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
        </div>

        {/* Image Evidence Upload */}
        <div className="pt-2">
          <ImageUploadPreview images={formData.images} onChangeImages={(imgs) => setFormData({ ...formData, images: imgs })} maxImages={4}/>
        </div>

        {/* Location Section */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600"/>
            Location & Address Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Street Address / Landmark *
              </label>
              <input type="text" required value={formData.location.address} onChange={(e) => setFormData({
            ...formData,
            location: { ...formData.location, address: e.target.value },
        })} placeholder="e.g. 450 Main Street, near Central Park Gate" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pincode / Postal Code *
              </label>
              <input type="text" required value={formData.location.pincode} onChange={(e) => setFormData({
            ...formData,
            location: { ...formData.location, pincode: e.target.value },
        })} placeholder="90001" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
            </div>
          </div>

          <LocationPicker latitude={formData.location.latitude} longitude={formData.location.longitude} onChangeLocation={handleLocationChange}/>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-end">
          <button type="submit" disabled={loading} className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2 disabled:opacity-50 transition-all hover:scale-[1.02]">
            {loading ? ('Submitting Report...') : (<>
                <Send className="w-4 h-4"/>
                Submit Complaint Ticket
              </>)}
          </button>
        </div>
      </form>
    </div>);
};
