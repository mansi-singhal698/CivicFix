import axios from 'axios';
const API_BASE = '/api';
const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json',
    },
});
// Interceptor to inject JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('civicfix_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => Promise.reject(error));
export const authService = {
    login: async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        return res.data;
    },
    register: async (userData) => {
        const res = await api.post('/auth/register', userData);
        return res.data;
    },
    getMe: async () => {
        const res = await api.get('/auth/me');
        return res.data;
    },
    updateProfile: async (data) => {
        const res = await api.put('/auth/profile', data);
        return res.data;
    },
};
export const complaintService = {
    getComplaints: async (params) => {
        const res = await api.get('/complaints', { params });
        return res.data;
    },
    getComplaintById: async (id) => {
        const res = await api.get(`/complaints/${id}`);
        return res.data;
    },
    createComplaint: async (data) => {
        const res = await api.post('/complaints', data);
        return res.data;
    },
    updateStatus: async (id, status, note, resolutionNotes) => {
        const res = await api.put(`/complaints/${id}/status`, {
            status,
            note,
            resolutionNotes,
        });
        return res.data;
    },
    assignComplaint: async (id, assignedTo, note) => {
        const res = await api.put(`/complaints/${id}/assign`, {
            assignedTo,
            note,
        });
        return res.data;
    },
    deleteComplaint: async (id) => {
        const res = await api.delete(`/complaints/${id}`);
        return res.data;
    },
};
export const commentService = {
    getComments: async (complaintId) => {
        const res = await api.get(`/comments/complaint/${complaintId}`);
        return res.data;
    },
    postComment: async (complaintId, message) => {
        const res = await api.post(`/comments/complaint/${complaintId}`, { message });
        return res.data;
    },
};
export const notificationService = {
    getNotifications: async () => {
        const res = await api.get('/notifications');
        return res.data;
    },
    markRead: async (id) => {
        const res = await api.put(`/notifications/${id}/read`);
        return res.data;
    },
    markAllRead: async () => {
        const res = await api.put('/notifications/read-all');
        return res.data;
    },
};
export const userService = {
    getUsers: async (params) => {
        const res = await api.get('/users', { params });
        return res.data;
    },
    toggleBlock: async (id) => {
        const res = await api.put(`/users/${id}/block`);
        return res.data;
    },
    updateRole: async (id, role) => {
        const res = await api.put(`/users/${id}/role`, { role });
        return res.data;
    },
    deleteUser: async (id) => {
        const res = await api.delete(`/users/${id}`);
        return res.data;
    },
};
export const analyticsService = {
    getDashboardData: async () => {
        const res = await api.get('/analytics/dashboard');
        return res.data;
    },
};
export default api;
