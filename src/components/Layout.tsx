import { Outlet, Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Layout() {
  // Force dark mode for Bento Grid theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F0F0F0] font-sans selection:bg-blue-500/30">
      <div className="p-4 md:p-6 flex flex-col gap-6 min-h-screen">
        <header className="flex items-center justify-between h-16 px-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md sticky top-4 z-50">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg flex items-center justify-center">
                <span className="font-black text-white italic text-xl">M</span>
              </div>
              <span className="text-xl font-bold tracking-tighter uppercase hidden sm:block">Mobil <span className="text-blue-500">Zone</span></span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium opacity-70 uppercase tracking-widest">
            <Link to="/" className="hover:text-blue-400 transition-colors text-blue-500">Home</Link>
            <Link to="#" className="hover:text-blue-400 transition-colors">Categories</Link>
            <Link to="#" className="hover:text-blue-400 transition-colors">Deals</Link>
            <Link to="#" className="hover:text-blue-400 transition-colors">Blog</Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
              <span className="text-xs text-white/40 mr-2">Search tech...</span>
              <div className="w-4 h-4 bg-white/20 rounded-full"></div>
            </div>
            <Link to="/admin/login" className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs hover:bg-white/20 transition-colors">
              <User className="w-4 h-4" />
            </Link>
          </div>
        </header>

        <main className="flex-1 flex flex-col">
          <Outlet />
        </main>

        <footer className="flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 gap-4 mt-8 px-4">
          <div>© {new Date().getFullYear()} MOBIL ZONE AFFILIATE NETWORK</div>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Affiliate Disclosure</span>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 bg-white/5 rounded border border-white/10 flex items-center justify-center">F</div>
            <div className="w-6 h-6 bg-white/5 rounded border border-white/10 flex items-center justify-center">X</div>
            <div className="w-6 h-6 bg-white/5 rounded border border-white/10 flex items-center justify-center">I</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
