import React, { useState, useMemo, useEffect } from 'react';
import { Search, Plus, Star, Heart, Utensils } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabase';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [session, setSession] = useState<any>(null);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const categories: (Category | 'All')[] = ['All', 'Rice Meals', 'Local Favorites', 'Beach Yam', 'Soups', 'Sides & Add-ons', 'Drinks'];

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchLikes(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchLikes(session.user.id);
      else setUserLikes(new Set());
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchLikes = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('food_likes')
        .select('food_id')
        .eq('user_id', userId);
      
      if (error) return;
      if (data) setUserLikes(new Set(data.map(l => l.food_id)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleLike = async (foodId: string) => {
    if (!session) {
      showToast("Please sign in to save favorites!", "info");
      return;
    }

    const isLiked = userLikes.has(foodId);
    setUserLikes(prev => {
      const next = new Set(prev);
      if (isLiked) next.delete(foodId);
      else next.add(foodId);
      return next;
    });

    try {
      if (isLiked) {
        await supabase.from('food_likes').delete().match({ food_id: foodId, user_id: session.user.id });
      } else {
        await supabase.from('food_likes').insert([{ food_id: foodId, user_id: session.user.id }]);
      }
    } catch (err: any) {
      showToast(err.message || "Sync failed", "error");
    }
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pt-40 pb-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Utensils size={32} />
          </motion.div>
          <div className="space-y-2">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-script text-red-600 text-5xl block">Delicious</motion.span>
            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-5xl md:text-7xl font-black tracking-tight text-slate-950 uppercase">OUR <span className="text-red-600">MENU</span></motion.h1>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="flex items-center space-x-2 overflow-x-auto pb-4 w-full md:w-auto hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-2xl font-black whitespace-nowrap transition-all uppercase text-[10px] tracking-tight ${
                  activeCategory === cat ? 'bg-red-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500 border border-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Quick search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-6 py-3.5 rounded-2xl border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600 text-xs font-bold transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group flex flex-col h-full bg-white rounded-[28px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-3 left-3">
                    {item.popular && (
                      <div className="bg-red-600 text-white px-2.5 py-1 rounded-full text-[7px] font-black uppercase tracking-widest flex items-center gap-1 shadow-md">
                        <Star size={7} fill="currentColor" />
                        POPULAR
                      </div>
                    )}
                  </div>
                  <motion.button 
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleLike(item.id)}
                    className={`absolute top-3 right-3 p-2 rounded-xl flex items-center justify-center shadow-lg transition-all ${
                      userLikes.has(item.id) ? 'bg-slate-950 text-white' : 'bg-white/90 text-slate-400'
                    }`}
                  >
                    <Heart size={12} fill={userLikes.has(item.id) ? "currentColor" : "none"} />
                  </motion.button>
                </div>
                
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-black text-sm text-slate-950 uppercase tracking-tight leading-tight mb-1">{item.name}</h3>
                  <p className="text-slate-400 text-[10px] font-medium line-clamp-2 mb-3 leading-relaxed">{item.description}</p>
                  
                  <div className="mt-auto flex items-center justify-between gap-2">
                    <span className="text-lg font-black text-slate-900">GH₵ {item.price.toFixed(2)}</span>
                    <button 
                      onClick={() => {
                        addToCart(item);
                        showToast(`${item.name} in bag!`);
                      }}
                      className="bg-red-600 text-white px-4 py-2 rounded-xl font-black text-[9px] uppercase hover:bg-slate-950 transition-all flex items-center gap-1.5"
                    >
                      <Plus size={12} />
                      BAG
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;