import mongoose, { Schema } from 'mongoose';
const ComplaintSchema = new Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
        type: String,
        required: true,
        enum: [
            'Road Damage',
            'Garbage',
            'Water Leakage',
            'Electricity',
            'Street Light',
            'Drainage',
            'Sewage',
            'Public Property Damage',
            'Other',
        ],
    },
    images: [{ type: String }],
    location: {
        address: { type: String, required: true },
        city: { type: String, required: true },
        pincode: { type: String, required: true },
        latitude: { type: Number, required: true },
        longitude: { type: Number, required: true },
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Medium',
    },
    status: {
        type: String,
        enum: ['Pending', 'Under Review', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
        default: 'Pending',
    },
    statusHistory: [
        {
            status: { type: String, required: true },
            updatedBy: { type: String, default: 'System' },
            note: { type: String, default: '' },
            timestamp: { type: Date, default: Date.now },
        },
    ],
    reportedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: { type: String, default: 'Unassigned' },
    resolutionNotes: { type: String, default: '' },
}, { timestamps: true });
export default mongoose.model('Complaint', ComplaintSchema);
