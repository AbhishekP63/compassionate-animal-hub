import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaEdit, FaTrash, FaTimes, FaSave } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const blank = {
  name: '', species: 'Dog', breed: '', age: '', gender: 'Male', size: 'Medium',
  description: '', healthStatus: 'Healthy', imageUrl: '', status: 'Available',
  rescueStory: '', adoptionFee: 0, location: '', specialNeeds: ''
};

const AdminAnimals = () => {
  const [animals, setAnimals]         = useState([]);
  const [loading, setLoading]         = useState(true);
  const [showModal, setShowModal]     = useState(false);
  const [editingId, setEditingId]     = useState(null);
  const [form, setForm]               = useState(blank);
  const [saving, setSaving]           = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filterStatus, setFilterStatus]   = useState('');

  const fetchAnimals = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/animals`);
      setAnimals(res.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAnimals(); }, []);

  const openAdd  = () => { setForm(blank); setEditingId(null); setShowModal(true); };
  const openEdit = (a) => {
    setForm({ ...a, specialNeeds: (a.specialNeeds || []).join(', ') });
    setEditingId(a._id);
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, specialNeeds: form.specialNeeds ? form.specialNeeds.split(',').map(s => s.trim()).filter(Boolean) : [] };
      if (editingId) {
        await axios.put(`${API}/animals/${editingId}`, payload);
      } else {
        await axios.post(`${API}/animals`, payload);
      }
      setShowModal(false);
      fetchAnimals();
    } catch (err) {
      alert(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/animals/${id}`);
      setDeleteConfirm(null);
      fetchAnimals();
    } catch (err) { alert('Delete failed'); }
  };

  const filtered = filterStatus ? animals.filter(a => a.status === filterStatus) : animals;

  const statusBadge = (s) => ({
    Available: 'bg-green-100 text-green-700',
    Adopted:   'bg-blue-100 text-blue-700',
    'In Foster':'bg-purple-100 text-purple-700',
    'Medical Care':'bg-amber-100 text-amber-700'
  }[s] || 'bg-gray-100 text-gray-700');

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-800">Manage Animals</h1>
          <p className="text-gray-500">{animals.length} animals in total</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <FaPlus /> Add New Animal
        </button>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 flex-wrap">
        {['', 'Available', 'Adopted', 'In Foster', 'Medical Care'].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filterStatus === s ? 'bg-primary-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'}`}>
            {s || 'All'}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {loading ? (
          <div className="flex justify-center p-12"><div className="spinner"></div></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  {['Animal', 'Species', 'Age/Gender', 'Location', 'Status', 'Fee', 'Actions'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-sm font-semibold text-gray-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(a => (
                  <tr key={a._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={a.imageUrl} alt={a.name} className="w-10 h-10 rounded-full object-cover" />
                        <span className="font-semibold text-gray-800">{a.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{a.species}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{a.age} · {a.gender}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{a.location}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(a.status)}`}>{a.status}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">${a.adoptionFee}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(a)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><FaEdit /></button>
                        <button onClick={() => setDeleteConfirm(a._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto my-auto">
              <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">
                <h2 className="font-heading text-2xl font-bold">{editingId ? 'Edit Animal' : 'Add New Animal'}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><FaTimes /></button>
              </div>
              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[['name','Animal Name','text',true],['breed','Breed','text',false],['age','Age (e.g. 2 years)','text',true],['location','Location','text',true],['healthStatus','Health Status','text',false],['imageUrl','Image URL','url',false]].map(([k,l,t,req]) => (
                    <div key={k}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{l}{req && ' *'}</label>
                      <input type={t} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} required={req}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none text-sm"/>
                    </div>
                  ))}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Species *</label>
                    <select value={form.species} onChange={e => setForm({...form, species: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm">
                      {['Dog','Cat','Bird','Rabbit','Other'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                    <select value={form.gender} onChange={e => setForm({...form, gender: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm">
                      <option>Male</option><option>Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size *</label>
                    <select value={form.size} onChange={e => setForm({...form, size: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm">
                      <option>Small</option><option>Medium</option><option>Large</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
                    <select value={form.status} onChange={e => setForm({...form, status: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm">
                      {['Available','Adopted','In Foster','Medical Care'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Adoption Fee ($)</label>
                    <input type="number" min="0" value={form.adoptionFee} onChange={e => setForm({...form, adoptionFee: e.target.value})}
                      className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm"/>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} required rows={3}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm resize-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rescue Story</label>
                  <textarea value={form.rescueStory} onChange={e => setForm({...form, rescueStory: e.target.value})} rows={2}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm resize-none"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Needs (comma-separated)</label>
                  <input type="text" value={form.specialNeeds} onChange={e => setForm({...form, specialNeeds: e.target.value})}
                    placeholder="e.g. Needs experienced owner, Quiet home"
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:border-primary-500 outline-none text-sm"/>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-secondary">Cancel</button>
                  <button type="submit" disabled={saving} className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50">
                    <FaSave /> {saving ? 'Saving…' : (editingId ? 'Update Animal' : 'Add Animal')}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
              <div className="text-5xl mb-4">⚠️</div>
              <h3 className="font-heading text-xl font-bold mb-2">Delete Animal?</h3>
              <p className="text-gray-500 mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 btn-secondary">Cancel</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700 transition-colors">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminAnimals;
