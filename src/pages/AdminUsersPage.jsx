import React, { useEffect, useState } from 'react';
import { userService } from '../services/api.js';
import { Search, Ban, CheckCircle, Trash2, } from 'lucide-react';
export const AdminUsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await userService.getUsers();
            setUsers(data || []);
        }
        catch (err) {
            console.error('Error fetching users:', err);
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchUsers();
    }, []);
    const handleToggleBlock = async (userItem) => {
        try {
            const updated = await userService.toggleBlock(userItem._id || userItem.id);
            setUsers((prev) => prev.map((u) => ((u._id || u.id) === (userItem._id || userItem.id) ? updated : u)));
        }
        catch (err) {
            alert('Failed to update user block status');
        }
    };
    const handleRoleChange = async (userItem, newRole) => {
        try {
            const updated = await userService.updateRole(userItem._id || userItem.id, newRole);
            setUsers((prev) => prev.map((u) => ((u._id || u.id) === (userItem._id || userItem.id) ? updated : u)));
        }
        catch (err) {
            alert('Failed to update user role');
        }
    };
    const handleDeleteUser = async (id) => {
        if (!window.confirm('Delete this user account permanently?'))
            return;
        try {
            await userService.deleteUser(id);
            setUsers((prev) => prev.filter((u) => (u._id || u.id) !== id));
        }
        catch (err) {
            alert('Failed to delete user');
        }
    };
    const filteredUsers = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()));
    return (<div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            User Management Console
          </h1>
          <p className="text-xs text-slate-500">
            View registered residents and municipal personnel, manage permissions, or suspend spam accounts.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs max-w-md relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"/>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users by name or email..." className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"/>
      </div>

      {/* Users Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-xs">
        {loading ? (<div className="p-12 text-center text-xs text-slate-400">Loading user accounts...</div>) : filteredUsers.length > 0 ? (<table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 uppercase font-bold text-[10px]">
              <tr>
                <th className="px-4 py-3">User Profile</th>
                <th className="px-4 py-3">Email Address</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Account Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {filteredUsers.map((u) => (<tr key={u._id || u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                  <td className="px-4 py-3.5 flex items-center gap-2.5">
                    <img src={u.profileImage ||
                    `https://api.dicebear.com/7.x/initials/svg?seed=${u.name}`} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"/>
                    <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">{u.email}</td>
                  <td className="px-4 py-3.5">
                    <select value={u.role} onChange={(e) => handleRoleChange(u, e.target.value)} className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 font-bold text-[11px]">
                      <option value="citizen">Citizen</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{u.phone || 'N/A'}</td>
                  <td className="px-4 py-3.5">
                    {u.isBlocked ? (<span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px]">
                        Blocked
                      </span>) : (<span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                        Active
                      </span>)}
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-1">
                    <button onClick={() => handleToggleBlock(u)} className={`p-1.5 rounded-lg text-xs font-bold ${u.isBlocked
                    ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white'
                    : 'bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white'}`} title={u.isBlocked ? 'Unblock User' : 'Block User'}>
                      {u.isBlocked ? <CheckCircle className="w-3.5 h-3.5"/> : <Ban className="w-3.5 h-3.5"/>}
                    </button>
                    <button onClick={() => handleDeleteUser(u._id || u.id)} className="p-1.5 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950/60 hover:bg-rose-600 hover:text-white" title="Delete User">
                      <Trash2 className="w-3.5 h-3.5"/>
                    </button>
                  </td>
                </tr>))}
            </tbody>
          </table>) : (<div className="p-12 text-center text-xs text-slate-400">No users found.</div>)}
      </div>
    </div>);
};
