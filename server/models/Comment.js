import mongoose, { Schema } from 'mongoose';
const CommentSchema = new Schema({
    complaintId: { type: Schema.Types.ObjectId, ref: 'Complaint', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true, trim: true },
}, { timestamps: true });
export default mongoose.model('Comment', CommentSchema);
