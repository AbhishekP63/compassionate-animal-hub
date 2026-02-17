import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaPaw, FaUsers, FaHeart, FaHandsHelping, FaClipboardList } from 'react-icons/fa';
import { motion } from 'framer-motion';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ animals: 0, adoptions: 0, volunteers: 0, users: 0 });
  const [recentAnimals, setRecentAnimals] = useState([]);
  const [recentAdoptions, setRecentAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [animalsRes, adoptionsRes, volunteersRes, usersRes] = await Promise.all([
          axios.get(`${API}/animals`),
          axios.get(`${API}/adoptions`),
          axios.get(`${API}/volunteers`),
          axios.get(`${API}/auth/users`)
        ]);
        setStats({
          animals: animalsRes.data.data.length,
          adoptions: adoptionsRes.data.data.length,
          volunteers: volunteersRes.data.data.length,
          users: usersRes.data.data.length
        });
        setRecentAnimals(animalsRes.data.data.slice(0, 5));
        setRecentAdoptions(adoptionsRes.data.data.slice(0, 5));
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const cards = [
    { label: 'Total Animals',     value: stats.animals,   icon: FaPaw,            color: 'from-primary-500 to-primary-600',   link: '/admin/animals' },
    { label: 'Adoption Requests', value: stats.adoptions, icon: FaHeart,          color: 'from-red-400 to-red-600',           link: '/admin/adoptions' },
    { label: 'Volunteers',        value: stats.volunteers,icon: FaHandsHelping,   color: 'from-secondary-500 to-secondary-700',link: '/admin/volunteers' },
    { label: 'Registered Users',  value: stats.users,     icon: FaUsers,          color: 'from-amber-400 to-amber-600',       link: '/admin/users' }
  ];

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="font-heading text-4xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your Compassionate Animal Hub</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}>
            <Link to={c.link}
              className={`block bg-gradient-to-br ${c.color} text-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all`}>
              <c.icon className="text-3xl mb-3 opacity-90" />
              <p className="text-4xl font-bold font-heading">{loading ? '…' : c.value}</p>
              <p className="text-sm opacity-80 mt-1">{c.label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Animals */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-heading text-xl font-bold text-gray-800">Recent Animals</h2>
            <Link to="/admin/animals" className="text-primary-600 text-sm font-medium hover:underline">View All →</Link>
          </div>
          {loading ? <p className="text-gray-400">Loading…</p> : (
            <div className="space-y-3">
              {recentAnimals.map(a => (
                <div key={a._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <img src={a.imageUrl} alt={a.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 truncate">{a.name}</p>
                    <p className="text-sm text-gray-500">{a.species} · {a.age}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    a.status === 'Available' ? 'bg-green-100 text-green-700' :
                    a.status === 'Adopted'   ? 'bg-blue-100 text-blue-700'   :
                    'bg-amber-100 text-amber-700'}`}>
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Adoption Requests */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-heading text-xl font-bold text-gray-800">Recent Requests</h2>
            <Link to="/admin/adoptions" className="text-primary-600 text-sm font-medium hover:underline">View All →</Link>
          </div>
          {loading ? <p className="text-gray-400">Loading…</p> : (
            <div className="space-y-3">
              {recentAdoptions.map(r => (
                <div key={r._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800">{r.applicantName}</p>
                    <p className="text-sm text-gray-500">{r.email}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    r.status === 'Pending'   ? 'bg-yellow-100 text-yellow-700' :
                    r.status === 'Approved'  ? 'bg-green-100 text-green-700'  :
                    r.status === 'Rejected'  ? 'bg-red-100 text-red-700'      :
                    'bg-blue-100 text-blue-700'}`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="font-heading text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Add New Animal',      link: '/admin/animals/add',  emoji: '🐾', color: 'hover:bg-primary-50 border-primary-200' },
            { label: 'Review Adoptions',    link: '/admin/adoptions',    emoji: '📋', color: 'hover:bg-red-50 border-red-200' },
            { label: 'Manage Volunteers',   link: '/admin/volunteers',   emoji: '🙋', color: 'hover:bg-green-50 border-green-200' },
            { label: 'Manage Users',        link: '/admin/users',        emoji: '👥', color: 'hover:bg-amber-50 border-amber-200' }
          ].map(a => (
            <Link key={a.label} to={a.link}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 ${a.color} transition-all`}>
              <span className="text-3xl">{a.emoji}</span>
              <span className="text-sm font-medium text-gray-700 text-center">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
