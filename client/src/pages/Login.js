import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaPaw, FaEye, FaEyeSlash, FaEnvelope, FaLock } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData]   = useState({ email: '', password: '' });
  const [showPass, setShowPass]   = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');

  const handleChange = (e) => {
    setError('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await login(formData.email, formData.password);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Quick-fill demo credentials
  const fillDemo = (role) => {
    if (role === 'admin') setFormData({ email: 'admin@compassionatehub.com', password: 'admin123' });
    else setFormData({ email: 'user@compassionatehub.com', password: 'user123' });
    setError('');
  };

  return (
    <div className="min-h-screen flex gradient-warm">
      {/* Left Panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 gradient-sunset items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-[200px] flex items-center justify-center">🐾</div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white text-center z-10 px-12"
        >
          <FaPaw className="text-7xl mx-auto mb-6 animate-float" />
          <h2 className="font-heading text-5xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-xl opacity-90">
            Sign in to connect with animals in need and make a difference in their lives.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-center">
            {[['2,500+','Animals Rescued'],['1,800+','Adopted'],['500+','Volunteers'],['98%','Success Rate']].map(([n,l]) => (
              <div key={l} className="bg-white/20 rounded-2xl p-4">
                <p className="text-3xl font-bold font-heading">{n}</p>
                <p className="text-sm opacity-80">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Panel — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-8 group">
            <div className="bg-primary-500 p-3 rounded-full">
              <FaPaw className="text-white text-2xl" />
            </div>
            <span className="font-heading text-2xl font-bold text-gray-800">Compassionate Hub</span>
          </Link>

          <h1 className="font-heading text-4xl font-bold text-gray-800 mb-2">Sign In</h1>
          <p className="text-gray-500 mb-8">Enter your credentials to access your account</p>

          {/* Demo Credentials Shortcuts */}
          <div className="flex gap-3 mb-6">
            <button onClick={() => fillDemo('user')}
              className="flex-1 text-sm py-2 px-3 rounded-xl border-2 border-secondary-300 bg-secondary-50 text-secondary-700 hover:bg-secondary-100 transition-colors font-medium">
              👤 Demo User
            </button>
            <button onClick={() => fillDemo('admin')}
              className="flex-1 text-sm py-2 px-3 rounded-xl border-2 border-primary-300 bg-primary-50 text-primary-700 hover:bg-primary-100 transition-colors font-medium">
              🛡️ Demo Admin
            </button>
          </div>

          {/* Error */}
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
              ⚠️ {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email" name="email" value={formData.email}
                  onChange={handleChange} required
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'} name="password" value={formData.password}
                  onChange={handleChange} required
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Signing In…
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-gray-600 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 font-semibold hover:underline">
              Create one free
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
