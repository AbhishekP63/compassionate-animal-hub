import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { FaShieldAlt, FaUser } from 'react-icons/fa';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers]     = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/auth/users`);
      setUsers(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const toggleStatus = async (id) => {
    try {
      await axios.put(`${API}/auth/users/${id}/toggle`);
      fetchUsers();
    } catch (err) { alert(err.response?.data?.message || 'Action failed'); }
  };

  const changeRole = async (id, role) => {
    try {
      await axios.put(`${API}/auth/users/${id}/role`, { role });
      fetchUsers();
    } catch { alert('Role change failed'); }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-gray-800">Manage Users</h1>
        <p className="text-gray-500">{users.length} registered users</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Users',   value: users.length,                        color: 'bg-blue-50 text-blue-700' },
          { label: 'Active',        value: users.filter(u => u.isActive).length, color: 'bg-green-50 text-green-700' },
          { label: 'Admins',        value: users.filter(u => u.role === 'admin').length, color: 'bg-primary-50 text-primary-700' }
        ].map(s => (
          <div key={s.label} className={`rounded-xl p-4 ${s.color}`}>
            <p className="text-2xl font-bold font-heading">{s.value}</p>
            <p className="text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? <div className="flex justify-center p-12"><div className="spinner"></div></div> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  {['User','Email','Role','Status','Joined','Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-sm font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map(u => (
                  <tr key={u._id} className={`hover:bg-gray-50 transition-colors ${!u.isActive ? 'opacity-50' : ''}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm ${u.role === 'admin' ? 'bg-primary-500' : 'bg-secondary-500'}`}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{u.name}</p>
                          {u._id === currentUser._id && <span className="text-xs text-primary-600 font-medium">You</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full w-fit ${u.role === 'admin' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}>
                        {u.role === 'admin' ? <FaShieldAlt className="text-xs"/> : <FaUser className="text-xs"/>}
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      {u._id !== currentUser._id && u.role !== 'admin' && (
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => toggleStatus(u._id)}
                            className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${u.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                            {u.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button onClick={() => changeRole(u._id, u.role === 'admin' ? 'user' : 'admin')}
                            className="text-xs px-3 py-1.5 rounded-full font-medium bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors">
                            {u.role === 'admin' ? '→ User' : '→ Admin'}
                          </button>
                        </div>
                      )}
                      {u._id === currentUser._id && <span className="text-xs text-gray-400 italic">Current User</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
