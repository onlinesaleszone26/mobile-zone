import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package, MousePointerClick, Tags, LogOut, Home, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const { token, logout, username } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setStats)
      .catch(console.error);
  }, [token]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-wider">Mobil Zone</h1>
          <p className="text-xs text-gray-500">Admin Panel</p>
        </div>

        <nav className="flex-1 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-medium">
            <Home className="w-5 h-5" />
            Dashboard
          </Link>
          <Link to="/admin/products" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300 transition">
            <Package className="w-5 h-5" />
            Products
          </Link>
          <Link to="/admin/products/new" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300 transition">
            <Plus className="w-5 h-5" />
            Add Product
          </Link>
        </nav>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold uppercase">
              {username?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{username}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500 hover:text-red-600 transition text-sm font-medium w-full px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Overview</h2>
        
        {stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400">
                  <Package className="w-6 h-6" />
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Products</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalProducts}</h3>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-indigo-50 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
                  <MousePointerClick className="w-6 h-6" />
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Affiliate Clicks</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalClicks}</h3>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/50 rounded-xl text-purple-600 dark:text-purple-400">
                  <Tags className="w-6 h-6" />
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Categories</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalCategories}</h3>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-pink-50 dark:bg-pink-900/50 rounded-xl text-pink-600 dark:text-pink-400">
                  <Tags className="w-6 h-6" />
                </div>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Brands</p>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stats.totalBrands}</h3>
            </motion.div>
          </div>
        ) : (
          <div className="animate-pulse flex gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-gray-200 dark:bg-gray-800 h-32 w-full rounded-2xl"></div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
