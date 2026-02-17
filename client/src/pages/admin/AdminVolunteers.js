import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminVolunteers = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [filter, setFilter]         = useState('');

  const fetchVolunteers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/volunteers`);
      setVolunteers(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchVolunteers(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/volunteers/${id}/status`, { status });
      fetchVolunteers();
    } catch { alert('Update failed'); }
  };

  const filtered = filter ? volunteers.filter(v => v.status === filter) : volunteers;

  const statusColor = (s) => ({
    Active:   'bg-green-100 text-green-700',
    Pending:  'bg-yellow-100 text-yellow-700',
    Inactive: 'bg-gray-100 text-gray-700'
  }[s] || 'bg-gray-100 text-gray-700');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-gray-800">Manage Volunteers</h1>
        <p className="text-gray-500">{volunteers.length} total volunteers</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {['Active','Pending','Inactive'].map(s => (
          <div key={s} className={`rounded-xl p-4 ${statusColor(s)}`}>
            <p className="text-2xl font-bold font-heading">{volunteers.filter(v => v.status === s).length}</p>
            <p className="text-sm">{s}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {['','Active','Pending','Inactive'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === s ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? <div className="flex justify-center p-12"><div className="spinner"></div></div> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  {['Name','Email','Phone','Availability','Interests','Status','Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-sm font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(v => (
                  <tr key={v._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-gray-800">{v.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{v.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{v.phone}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{v.availability}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {(v.interests || []).map(i => (
                          <span key={i} className="text-xs bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full">{i}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(v.status)}`}>{v.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <select value={v.status} onChange={e => updateStatus(v._id, e.target.value)}
                        className="text-sm px-2 py-1 rounded-lg border border-gray-300 focus:border-primary-500 outline-none cursor-pointer">
                        <option>Active</option>
                        <option>Pending</option>
                        <option>Inactive</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No volunteers found</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminVolunteers;
