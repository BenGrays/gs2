import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Menu, 
  X, 
  User, 
  LogOut, 
  Home, 
  Utensils, 
  Package, 
  Info, 
  Newspaper 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CONTACT_INFO } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: <Home size={14} /> },
    { name: 'Menu', path: '/menu', icon: <Utensils size={14} /> },
    { name: 'Bulk Order', path: '/bulk-order', icon: <Package size={14} /> },
    { name: 'About', path: '/about', icon: <Info size={14} /> },
    { name: 'News', path: '/news', icon: <Newspaper size={14} /> },
  ];

  const userDisplayName = session?.user?.user_metadata?.full_name || session?.user?.email?.split('@')[0];

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div className="max-w-7xl auto">
        <div className="glass-card rounded-[32px] px-6 sm:px-8 shadow-2xl shadow-slate-200/50">
          <div className="flex justify-between items-center h-20">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white font-black text-xl italic border-b-2 border-r-2 border-slate-950 shadow-lg group-hover:scale-110 transition-transform">
                T&T
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="font-black text-2xl tracking-tighter text-red-600 uppercase leading-none">TUO N TAP</span>
                <span className="font-bold text-[10px] tracking-[0.2em] text-slate-500 uppercase">
                  {CONTACT_INFO.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-2 text-xs font-black tracking-widest uppercase hover:text-red-600 transition-all relative group ${location.pathname === link.path ? 'text-red-600' : 'text-slate-600'}`}
                >
                  <motion.span whileHover={{ scale: 1.2, rotate: 10 }} className={location.pathname === link.path ? 'text-red-600' : 'text-red-600/50 group-hover:text-red-600'}>
                    {link.icon}
                  </motion.span>
                  {link.name}
                </Link>
              ))}
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              
              <Link to="/cart" className="relative p-2.5 bg-slate-100 text-slate-800 rounded-full hover:bg-red-600 hover:text-white transition-all">
                <ShoppingCart size={18} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full ring-2 ring-white">
                    {totalItems}
                  </span>
                )}
              </Link>

              {session ? (
                <div className="flex items-center space-x-4">
                  <Link to="/profile" className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-4 py-2 rounded-2xl hover:bg-white transition-all group">
                    <div className="w-8 h-8 bg-slate-950 rounded-xl flex items-center justify-center text-white text-xs font-black">
                      {userDisplayName?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs font-black text-slate-900 uppercase tracking-tight group-hover:text-red-600">My Vibe</span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-red-600 transition-all"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="bg-slate-950 text-white px-8 py-3 rounded-2xl text-xs font-black hover:bg-red-600 transition-all flex items-center space-x-2 shadow-xl">
                  <User size={14} />
                  <span>SIGN IN</span>
                </Link>
              )}
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center space-x-3">
              <Link to="/cart" className="relative p-2.5 bg-slate-100 rounded-full">
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 bg-slate-950 text-white rounded-xl">
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-2 px-4"
          >
            <div className="bg-white rounded-[32px] shadow-2xl border border-slate-100 p-6 space-y-4">
              {session && (
                <Link to="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                   <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-white font-black">
                     {userDisplayName?.charAt(0).toUpperCase()}
                   </div>
                   <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                     <p className="font-black text-slate-900 uppercase tracking-tight">{userDisplayName}</p>
                   </div>
                </Link>
              )}
              <div className="grid grid-cols-1 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 px-6 py-4 text-sm font-black uppercase tracking-widest transition-all rounded-2xl ${
                      location.pathname === link.path ? 'bg-red-50 text-red-600' : 'text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span className={location.pathname === link.path ? 'text-red-600' : 'text-slate-400'}>
                      {link.icon}
                    </span>
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2">
                {session ? (
                  <button
                    onClick={handleLogout}
                    className="w-full text-center bg-slate-100 text-slate-900 py-4 rounded-2xl font-black text-xs uppercase tracking-widest"
                  >
                    Sign Out
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-red-600 text-white py-5 rounded-[24px] font-black text-lg shadow-xl shadow-red-200"
                  >
                    Account Login
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;