
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, Settings, ShoppingBag, Loader2, LogOut, ChevronRight, Star } from 'lucide-react';
import { supabase } from '../lib/supabase.ts';
import { MENU_ITEMS } from '../constants.ts';
import { FoodItem } from '../types.ts';
import { useToast } from '../context/ToastContext.tsx';
import { useCart } from '../context/CartContext.tsx';

const Profile: React.FC = () => {
  const [session, setSession] = useState<any>(null);
  const [likedItems, setLikedItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { addToCart } = useCart();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/login');
      } else {
        setSession(session);
        fetchLikes(session.user.id);
      }
    });
  }, [navigate]);

  const fetchLikes = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('food_likes')
        .select('food_id')
        .eq('user_id', userId);

      if (error) throw error;

      if (data) {
        const foodIds = data.map(l => l.food_id);
        const filtered = MENU_ITEMS.filter(item => foodIds.includes(item.id));
        setLikedItems(filtered);
      }
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const removeLike = async (foodId: string) => {
    try {
      const { error } = await supabase
        .from('food_likes')
        .delete()
        .match({ food_id: foodId, user_id: session.user.id });

      if (error) throw error;
      setLikedItems(prev => prev.filter(item => item.id !== foodId));
      showToast("Removed from Vibe Vault");
    } catch (err: any) {
      showToast(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="pt-40 pb-20 flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin text-red-600" size={48} />
      </div>
    );
  }

  const userDisplayName = session?.user?.user_metadata?.full_name || session?.user?.email?.split('@')[0];

  return (
    <div className="pt-40 pb-32 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <section className="bg-slate-950 rounded-[48px] p-8 lg:p-16 text-white mb-20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-[100px]"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
            <div className="w-32 h-32 bg-red-600 rounded-[40px] flex items-center justify-center text-4xl font-black italic shadow-2xl ring-8 ring-white/5">
              {userDisplayName?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 space-y-4">
              <span className="bg-red-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">Member Since {new Date(session.user.created_at).getFullYear()}</span>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">{userDisplayName}</h1>
              <p className="text-slate-400 font-medium">{session.user.email}</p>
            </div>
            <div className="flex gap-4">
               <button onClick={handleLogout} className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all border border-white/10">
                 <LogOut size={20} />
               </button>
               <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all border border-white/10">
                 <Settings size={20} />
               </button>
            </div>
          </div>
        </section>

        {/* Saved Favorites / Vibe Vault */}
        <div className="space-y-12">
          <div className="flex items-end justify-between border-b-2 border-slate-50 pb-6">
            <div>
              <span className="font-script text-red-600 text-5xl block">Vault</span>
              <h2 className="text-4xl font-black text-slate-950 uppercase tracking-tight">MY FAVORITE <span className="text-red-600">VIBES</span></h2>
            </div>
            <p className="text-slate-400 font-black uppercase text-xs tracking-widest">{likedItems.length} Items Saved</p>
          </div>

          <AnimatePresence mode='popLayout'>
            {likedItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {likedItems.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={item.name} />
                      <button 
                        onClick={() => removeLike(item.id)}
                        className="absolute top-4 right-4 bg-slate-950 text-white p-2 rounded-xl shadow-lg hover:bg-red-600 transition-colors"
                      >
                        <Heart size={14} fill="white" />
                      </button>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="font-black text-lg uppercase tracking-tight text-slate-900 leading-none">{item.name}</h3>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-lg font-black text-red-600">GH₵ {item.price.toFixed(2)}</span>
                        <button 
                          onClick={() => {
                            addToCart(item);
                            showToast(`${item.name} added!`);
                          }}
                          className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all"
                        >
                          ORDER
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 bg-slate-50 rounded-[48px] border-2 border-dashed border-slate-200">
                <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-6">
                  <Heart size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase">VAULT IS EMPTY</h3>
                <p className="text-slate-500 mt-2 mb-8">You haven't saved any vibes yet. Start exploring the menu!</p>
                <button onClick={() => navigate('/menu')} className="bg-red-600 text-white px-10 py-4 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl">
                  GO TO MENU
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order History Summary */}
        <section className="mt-32">
          <div className="bg-slate-50 rounded-[48px] p-8 lg:p-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black uppercase tracking-tight">Recent Activity</h2>
              <button className="text-red-600 font-black uppercase text-xs tracking-widest flex items-center gap-2">View All <ChevronRight size={14}/></button>
            </div>
            <div className="space-y-4">
               {[1, 2].map((_, i) => (
                 <div key={i} className="bg-white p-6 rounded-[28px] border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                        <ShoppingBag size={20} />
                      </div>
                      <div>
                        <p className="font-black text-slate-900 uppercase tracking-tight leading-none mb-1">Order #T772{i}1</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Jan 2{i}, 2025 • Completed</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="font-black text-slate-900">GH₵ 125.00</p>
                       <button className="text-[10px] font-black text-red-600 uppercase tracking-widest mt-1 underline">Repeat Vibe</button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Profile;
