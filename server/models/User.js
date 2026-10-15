import mongoose, { Schema } from 'mongoose';
const UserSchema = new Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    role: { type: String, enum: ['citizen', 'admin'], default: 'citizen' },
    profileImage: { type: String, default: '' },
    isBlocked: { type: Boolean, default: false },
}, { timestamps: true });
export default mongoose.model('User', UserSchema);
