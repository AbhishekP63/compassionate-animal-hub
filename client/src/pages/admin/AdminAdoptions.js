import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEye, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const statusColors = {
  Pending:   'bg-yellow-100 text-yellow-700 border-yellow-200',
  Approved:  'bg-green-100 text-green-700 border-green-200',
  Rejected:  'bg-red-100 text-red-700 border-red-200',
  Interview: 'bg-blue-100 text-blue-700 border-blue-200'
};

const AdminAdoptions = () => {
  const [requests, setRequests]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [selected, setSelected]   = useState(null);
  const [filterStatus, setFilter] = useState('');
  const [updating, setUpdating]   = useState(false);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/adoptions`);
      setRequests(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status) => {
    setUpdating(true);
    try {
      await axios.put(`${API}/adoptions/${id}/status`, { status });
      await fetchRequests();
      if (selected?._id === id) setSelected({ ...selected, status });
    } catch (err) { alert('Update failed'); }
    finally { setUpdating(false); }
  };

  const filtered = filterStatus ? requests.filter(r => r.status === filterStatus) : requests;

  const counts = requests.reduce((acc, r) => { acc[r.status] = (acc[r.status] || 0) + 1; return acc; }, {});

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-gray-800">Adoption Requests</h1>
        <p className="text-gray-500">{requests.length} total requests</p>
      </div>

      {/* Summary tiles */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Pending','Approved','Rejected','Interview'].map(s => (
          <div key={s} className={`rounded-xl p-4 border-2 ${statusColors[s]}`}>
            <p className="text-2xl font-bold font-heading">{counts[s] || 0}</p>
            <p className="text-sm">{s}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['', 'Pending', 'Approved', 'Rejected', 'Interview'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filterStatus === s ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'}`}>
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
                  {['Applicant', 'Email', 'Animal', 'Housing', 'Submitted', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-sm font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(r => (
                  <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-gray-800">{r.applicantName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.animalId?.name || 'N/A'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.housingType}</td>
                    <td className="px-4 py-3 text-sm text-gray-500">{new Date(r.submittedAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium border ${statusColors[r.status]}`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelected(r)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><FaEye /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="text-center text-gray-400 py-8">No requests found</p>}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
                <h2 className="font-heading text-2xl font-bold">Application Details</h2>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-full"><FaTimes /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    ['Applicant Name', selected.applicantName],
                    ['Email',          selected.email],
                    ['Phone',          selected.phone],
                    ['Occupation',     selected.occupation],
                    ['Address',        selected.address],
                    ['Housing Type',   selected.housingType],
                    ['Has Other Pets', selected.hasOtherPets ? 'Yes' : 'No'],
                    ['Animal',         selected.animalId?.name || 'N/A']
                  ].map(([k,v]) => (
                    <div key={k} className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{k}</p>
                      <p className="font-semibold text-gray-800 mt-1">{v}</p>
                    </div>
                  ))}
                </div>
                {selected.otherPetsDetails && (
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-500 font-medium uppercase">Other Pets</p>
                    <p className="text-gray-800 mt-1">{selected.otherPetsDetails}</p>
                  </div>
                )}
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-medium uppercase">Pet Experience</p>
                  <p className="text-gray-800 mt-1">{selected.experience}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-medium uppercase">Reason for Adoption</p>
                  <p className="text-gray-800 mt-1">{selected.reason}</p>
                </div>

                {/* Status Update */}
                <div className="border-t pt-4">
                  <p className="font-semibold text-gray-700 mb-3">Update Status:</p>
                  <div className="flex flex-wrap gap-2">
                    {['Pending','Interview','Approved','Rejected'].map(s => (
                      <button key={s} onClick={() => updateStatus(selected._id, s)} disabled={updating || selected.status === s}
                        className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all disabled:opacity-50 ${
                          selected.status === s ? statusColors[s] + ' cursor-default' : 'border-gray-200 hover:border-primary-400 text-gray-600'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAdoptions;
