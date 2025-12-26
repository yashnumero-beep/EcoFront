
import React, { useEffect, useState } from 'react';
import { apiService } from '../services/apiService';
import { User, UserRole } from '../types';
import { Users, Shield, User as UserIcon, Store, Power, Search } from 'lucide-react';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<UserRole | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const data = await apiService.getUsers();
    setUsers(data);
    setLoading(false);
  };

  const handleToggle = async (id: string) => {
    await apiService.toggleUserActive(id);
    loadUsers();
  };

  const filteredUsers = users.filter(u => {
    const matchRole = filter === 'ALL' || u.role === filter;
    const matchSearch = u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-gray-900">User Management</h1>
          <p className="text-gray-500">Manage platform access and roles.</p>
        </div>
        <div className="flex items-center gap-4">
            <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search users..." 
                    className="pl-10 pr-4 py-2 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
            <select 
                className="bg-white border rounded-xl px-4 py-2 font-bold text-sm outline-none"
                value={filter}
                onChange={e => setFilter(e.target.value as any)}
            >
                <option value="ALL">All Roles</option>
                <option value={UserRole.USER}>Shoppers</option>
                <option value={UserRole.SELLER}>Sellers</option>
                <option value={UserRole.ADMIN}>Admins</option>
            </select>
        </div>
      </div>

      <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">User</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Role</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">Joined</th>
              <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredUsers.map(user => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        user.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-600' :
                        user.role === UserRole.SELLER ? 'bg-teal-100 text-teal-600' : 'bg-emerald-100 text-emerald-600'
                    }`}>
                        {user.fullName[0]}
                    </div>
                    <div>
                        <p className="font-bold text-gray-900">{user.fullName}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        user.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-700' :
                        user.role === UserRole.SELLER ? 'bg-teal-100 text-teal-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                        {user.role === UserRole.ADMIN && <Shield className="w-3 h-3" />}
                        {user.role === UserRole.SELLER && <Store className="w-3 h-3" />}
                        {user.role === UserRole.USER && <UserIcon className="w-3 h-3" />}
                        {user.role}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${user.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {user.active ? 'Active' : 'Deactivated'}
                    </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                    <button 
                        onClick={() => handleToggle(user.id)}
                        disabled={user.email === 'admin@ecobazaar.com'}
                        className={`p-2 rounded-xl transition-colors ${
                            user.active ? 'text-red-500 hover:bg-red-50' : 'text-green-500 hover:bg-green-50'
                        } disabled:opacity-20`}
                        title={user.active ? 'Deactivate' : 'Activate'}
                    >
                        <Power className="w-5 h-5" />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
            <div className="p-12 text-center text-gray-500">No users found.</div>
        )}
      </div>
    </div>
  );
};
