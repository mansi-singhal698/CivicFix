import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Complaint from '../models/Complaint.js';
import Comment from '../models/Comment.js';
import Notification from '../models/Notification.js';
export const seedInitialData = async () => {
    try {
        const userCount = await User.countDocuments();
        if (userCount > 0) {
            console.log('Database already initialized. Skipping seed.');
            return;
        }
        console.log('Seeding initial data for CivicFix...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);
        // 1. Create Admin User
        const adminUser = await User.create({
            name: 'Municipal Admin',
            email: 'admin@civicfix.gov',
            password: hashedPassword,
            phone: '+1 800-555-0199',
            address: 'City Hall, 100 Civic Center Plaza, Metro City',
            role: 'admin',
            profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        });
        // 2. Create Citizen Users
        const citizen1 = await User.create({
            name: 'Sarah Jenkins',
            email: 'sarah@example.com',
            password: hashedPassword,
            phone: '+1 555-0142',
            address: '742 Evergreen Terrace, Maplewood',
            role: 'citizen',
            profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        });
        const citizen2 = await User.create({
            name: 'David Chen',
            email: 'david@example.com',
            password: hashedPassword,
            phone: '+1 555-0188',
            address: '128 Oak Avenue, Riverside',
            role: 'citizen',
            profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        });
        // 3. Create Sample Complaints
        const complaintsData = [
            {
                title: 'Deep Hazardous Pothole on Main St. Intersection',
                description: 'Large 10-inch deep pothole right after the crosswalk near Central Park. Causing vehicle alignment damage and severe risk to motorcyclists.',
                category: 'Road Damage',
                images: [
                    'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800',
                ],
                location: {
                    address: '450 Main Street, near Central Park entrance',
                    city: 'Metro City',
                    pincode: '90001',
                    latitude: 37.7749,
                    longitude: -122.4194,
                },
                priority: 'High',
                status: 'In Progress',
                statusHistory: [
                    { status: 'Pending', updatedBy: 'Sarah Jenkins', note: 'Issue reported', timestamp: new Date(Date.now() - 86400000 * 3) },
                    { status: 'Under Review', updatedBy: 'Municipal Admin', note: 'Dispatched inspector to assess road depth', timestamp: new Date(Date.now() - 86400000 * 2) },
                    { status: 'Assigned', updatedBy: 'Municipal Admin', note: 'Assigned to Public Works Asphalt Division', timestamp: new Date(Date.now() - 86400000 * 1.5) },
                    { status: 'In Progress', updatedBy: 'Public Works Division', note: 'Patching work scheduled for morning shift', timestamp: new Date(Date.now() - 86400000 * 0.5) },
                ],
                reportedBy: citizen1._id,
                assignedTo: 'Public Works Asphalt Division',
            },
            {
                title: 'Overflowing Public Dumpster & Plastic Waste',
                description: 'Garbage bin at the corner of 5th & Elm has not been cleared for 4 days. Unpleasant odor and trash spilling over onto the sidewalk.',
                category: 'Garbage',
                images: [
                    'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800',
                ],
                location: {
                    address: 'Corner of 5th Ave & Elm St',
                    city: 'Metro City',
                    pincode: '90002',
                    latitude: 37.7833,
                    longitude: -122.4167,
                },
                priority: 'Medium',
                status: 'Pending',
                statusHistory: [
                    { status: 'Pending', updatedBy: 'David Chen', note: 'Issue reported by resident', timestamp: new Date(Date.now() - 86400000 * 1) },
                ],
                reportedBy: citizen2._id,
                assignedTo: 'Unassigned',
            },
            {
                title: 'Major Clean Water Main Burst Leaking on Sidewalk',
                description: 'Water leaking continuously from underground pipe near the public library. Gallons of clean water wasted per hour and creating slippery moss.',
                category: 'Water Leakage',
                images: [
                    'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=800',
                ],
                location: {
                    address: '210 Library Plaza, Grand Avenue',
                    city: 'Metro City',
                    pincode: '90003',
                    latitude: 37.7695,
                    longitude: -122.4467,
                },
                priority: 'Critical',
                status: 'Assigned',
                statusHistory: [
                    { status: 'Pending', updatedBy: 'Sarah Jenkins', note: 'Urgent leak reported', timestamp: new Date(Date.now() - 86400000 * 2) },
                    { status: 'Under Review', updatedBy: 'Municipal Admin', note: 'Escalated to High Priority', timestamp: new Date(Date.now() - 86400000 * 1.8) },
                    { status: 'Assigned', updatedBy: 'Municipal Admin', note: 'Assigned to Water Supply & Sewerage Board', timestamp: new Date(Date.now() - 86400000 * 1) },
                ],
                reportedBy: citizen1._id,
                assignedTo: 'Water Supply Board Crew #4',
            },
            {
                title: 'Broken Streetlights for Entire 2nd Block',
                description: 'Three consecutive streetlights are non-functional on 2nd Street. Area is completely dark after sunset, raising safety concerns for pedestrians.',
                category: 'Street Light',
                images: [
                    'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=800',
                ],
                location: {
                    address: '200-240 2nd Street',
                    city: 'Metro City',
                    pincode: '90001',
                    latitude: 37.7712,
                    longitude: -122.4289,
                },
                priority: 'High',
                status: 'Resolved',
                statusHistory: [
                    { status: 'Pending', updatedBy: 'David Chen', note: 'Reported dark streetlights', timestamp: new Date(Date.now() - 86400000 * 5) },
                    { status: 'Under Review', updatedBy: 'Municipal Admin', note: 'Verified with Electrical Dept', timestamp: new Date(Date.now() - 86400000 * 4) },
                    { status: 'Assigned', updatedBy: 'Municipal Admin', note: 'Assigned to Electrical Maintenance', timestamp: new Date(Date.now() - 86400000 * 3) },
                    { status: 'In Progress', updatedBy: 'Electrical Maintenance', note: 'Replaced LED drivers and wiring', timestamp: new Date(Date.now() - 86400000 * 2) },
                    { status: 'Resolved', updatedBy: 'Electrical Maintenance', note: 'All 3 streetlights fully operational and tested', timestamp: new Date(Date.now() - 86400000 * 1) },
                ],
                reportedBy: citizen2._id,
                assignedTo: 'Electrical Maintenance Team',
                resolutionNotes: 'Replaced 3 blown LED fixtures and tested power box fuse.',
            },
            {
                title: 'Clogged Storm Drain Causing Street Waterlogging',
                description: 'Storm drain grate blocked by fallen leaves and debris. Rain causes immediate 4-inch water buildup on the road edge.',
                category: 'Drainage',
                images: [
                    'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=800',
                ],
                location: {
                    address: '78 Pine Street, Westside',
                    city: 'Metro City',
                    pincode: '90004',
                    latitude: 37.7892,
                    longitude: -122.4011,
                },
                priority: 'Medium',
                status: 'Under Review',
                statusHistory: [
                    { status: 'Pending', updatedBy: 'Sarah Jenkins', note: 'Submitted drain report', timestamp: new Date(Date.now() - 86400000 * 0.8) },
                    { status: 'Under Review', updatedBy: 'Municipal Admin', note: 'Dispatched sanitation inspection team', timestamp: new Date(Date.now() - 86400000 * 0.2) },
                ],
                reportedBy: citizen1._id,
                assignedTo: 'Sanitation & Drainage Unit',
            },
        ];
        const createdComplaints = await Complaint.insertMany(complaintsData);
        // 4. Create Sample Comments
        await Comment.create({
            complaintId: createdComplaints[0]._id,
            userId: citizen1._id,
            message: 'Thank you for taking this up! A car bent its rim here yesterday.',
        });
        await Comment.create({
            complaintId: createdComplaints[0]._id,
            userId: adminUser._id,
            message: 'Inspection completed. Asphalt repair truck will arrive tomorrow morning.',
        });
        await Comment.create({
            complaintId: createdComplaints[3]._id,
            userId: citizen2._id,
            message: 'Confirmed streetlights are back on tonight! Thank you CivicFix team.',
        });
        // 5. Create Sample Notifications
        await Notification.create({
            userId: citizen1._id,
            title: 'Complaint Status Updated',
            message: 'Your report "Deep Hazardous Pothole on Main St." is now In Progress.',
            complaintId: createdComplaints[0]._id,
            isRead: false,
        });
        await Notification.create({
            userId: citizen2._id,
            title: 'Issue Resolved! 🎉',
            message: 'Your report "Broken Streetlights for Entire 2nd Block" has been marked as Resolved.',
            complaintId: createdComplaints[3]._id,
            isRead: true,
        });
        console.log('CivicFix database seeded successfully!');
    }
    catch (err) {
        console.error('Error seeding data:', err);
    }
};
