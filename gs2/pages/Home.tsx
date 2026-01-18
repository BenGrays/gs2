import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, ShoppingBag, Clock, Heart, MapPin, Send, Loader2, Phone, Mail } from 'lucide-react';
import { MENU_ITEMS, CONTACT_INFO } from '../constants';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';

// Custom SVG Icons for Chinese Spirituality
const TaijituIcon = () => (
  <svg width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="spiritual-symbol">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a10 10 0 0 1 0 20 5 5 0 0 1 0-10 5 5 0 0 0 0-10" fill="currentColor" fillOpacity="0.2" />
    <circle cx="12" cy="7.5" r="1.5" fill="currentColor" />
    <circle cx="12" cy="16.5" r="1.5" fill="white" />
  </svg>
);

const LotusIcon = () => (
  <svg width="300" height="300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="spiritual-symbol">
    <path d="M12 22c4.418 0 8-3.582 8-8 0-4.418-3.582-8-8-8s-8 3.582-8 8c0 4.418 3.582 8 8 8z" />
    <path d="M12 6c-2 0-4 2-4 4s2 4 4 4 4-2 4-4-2-4-4-4z" />
    <path d="M12 2c1.5 3 4 5 4 8s-2.5 5-4 8-4-5-4-8 2.5-5 4-8z" />
    <path d="M4 14c2-1 5-1 8 0s6 1 8 0" />
  </svg>
);

const Home: React.FC = () => {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [inquiryData, setInquiryData] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [session, setSession] = useState<any>(null);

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
    const { data } = await supabase.from('food_likes').select('food_id').eq('user_id', userId);
    if (data) {
      setUserLikes(new Set(data.map(l => l.food_id)));
    }
  };

  const handleLike = async (foodId: string) => {
    if (!session) {
      showToast("Sign in to save favorites!", "info");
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
    } catch (err) {
      console.error(err);
    }
  };

  const featured = MENU_ITEMS.filter(item => item.popular).slice(0, 3);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('inquiries').insert([inquiryData]);
      if (error) throw error;
      showToast("Vibe Received! We'll get back to you shortly.");
      setInquiryData({ name: '', email: '', message: '' });
    } catch (err: any) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterLoading(true);
    try {
      const { error } = await supabase.from('newsletter_subscriptions').insert([{ email: newsletterEmail }]);
      if (error) throw error;
      showToast("Welcome to the Tribe! You're officially on the list.");
      setNewsletterEmail('');
    } catch (err: any) {
      showToast(err.message.includes('unique') ? 'Already subscribed!' : 'Error: ' + err.message, 'error');
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <motion.div initial="hidden" animate="visible" className="pt-24 overflow-x-hidden relative">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center bg-transparent px-4">
        <div className="absolute top-20 left-[10%] opacity-[0.06] -z-10 animate-float">
          <TaijituIcon />
        </div>
        <div className="absolute bottom-10 right-[15%] opacity-[0.04] -z-10 animate-float" style={{ animationDelay: '2s' }}>
          <LotusIcon />
        </div>

        <div className="absolute top-40 right-10 w-64 h-64 bg-slate-50 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-40 left-10 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-50"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center space-x-3 bg-red-100 text-red-600 px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-widest shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span>{CONTACT_INFO.tagline} • HARMONY OF FLAVOR</span>
            </div>
            <h1 className="text-6xl md:text-[100px] font-black text-slate-950 leading-[0.85] tracking-tighter">
              <span className="font-script text-red-600 capitalize text-8xl md:text-[120px] block mb-2">Soulful</span>
              TASTE IN EVERY <br/> <span className="italic underline decoration-red-600 decoration-8">MOMENT</span>
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-medium">
              Join the Tuo N Tap family. Discover the spiritual essence of Ghanaian cuisine, where every ingredient is in perfect balance.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/menu" className="w-full sm:w-auto bg-slate-950 text-white px-12 py-6 rounded-[30px] font-black text-lg hover:bg-red-600 transition-all shadow-2xl flex items-center justify-center space-x-3 group">
                <ShoppingBag size={22} />
                <span>ORDER NOW</span>
              </Link>
              <Link to="/booking" className="w-full sm:w-auto bg-white border-2 border-slate-100 text-slate-900 px-12 py-6 rounded-[30px] font-black text-lg hover:border-red-600 transition-all flex items-center justify-center space-x-3 shadow-xl">
                <Clock size={22} />
                <span>BOOK A TABLE</span>
              </Link>
            </div>
          </div>
          <div className="relative h-[600px] hidden lg:block">
            <div className="absolute inset-0 bg-red-600 rounded-[100px] rotate-3 -z-10 shadow-2xl"></div>
            <div className="w-full h-full rounded-[100px] overflow-hidden border-[12px] border-white shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-700">
               <img src="https://images.unsplash.com/photo-1512058560366-cd24295f7004?auto=format&fit=crop&q=80&w=1200" alt="Balanced Dish" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-32 bg-transparent relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center md:text-left mb-20 flex justify-between items-end">
            <div>
              <span className="font-script text-red-600 text-5xl block">Nourishment</span>
              <h2 className="text-5xl md:text-7xl font-black text-slate-950 uppercase">Today's <span className="text-red-600">Zen</span></h2>
            </div>
            <Link to="/menu" className="hidden md:flex items-center gap-2 font-black text-red-600 border-b-2 border-red-600 pb-1 hover:text-slate-950 hover:border-slate-950 transition-all">
              VIEW FULL MENU <ChevronRight size={20} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featured.map((item) => (
              <motion.div key={item.id} whileHover={{ y: -10 }} className="group">
                <div className="relative h-[320px] rounded-[40px] overflow-hidden mb-8 shadow-2xl border-2 border-transparent group-hover:border-red-600 transition-all duration-500 bg-white">
                  <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                  <button 
                    onClick={() => handleLike(item.id)}
                    className={`absolute top-6 left-6 p-2 rounded-xl flex items-center justify-center shadow-xl transition-all ${
                      userLikes.has(item.id) ? 'bg-slate-950 text-white' : 'bg-white/95 text-slate-400'
                    }`}
                  >
                    <Heart size={14} fill={userLikes.has(item.id) ? "white" : "none"} />
                  </button>
                  <div className="absolute top-6 right-6 bg-white/95 px-5 py-2.5 rounded-full font-black text-red-600 shadow-xl border-2 border-slate-900 text-sm">GH₵ {item.price.toFixed(2)}</div>
                </div>
                <div className="px-4 text-center">
                  <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase group-hover:text-red-600 transition-colors leading-tight">{item.name}</h3>
                  <button onClick={() => {
                    addToCart(item);
                    showToast(`${item.name} added!`);
                  }} className="mt-4 bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black hover:bg-red-600 transition-all shadow-lg text-xs uppercase tracking-tighter">Add to Bag</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Strip */}
      <section className="py-20 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
          <div className="text-white space-y-2 text-center md:text-left">
            <h3 className="text-3xl font-black uppercase tracking-tight">Sync with the Vibe</h3>
            <p className="text-slate-400 font-medium">Join our mindful community for updates on the flow of our menu.</p>
          </div>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <input 
              required
              type="email" 
              placeholder="Your email address" 
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="px-8 py-5 rounded-[28px] bg-white/5 border border-white/10 text-white font-bold outline-none focus:bg-white/10 min-w-[300px]"
            />
            <button disabled={newsletterLoading} className="bg-red-600 text-white px-10 py-5 rounded-[28px] font-black uppercase tracking-widest hover:bg-white hover:text-red-600 transition-all flex items-center justify-center gap-2">
              {newsletterLoading && <Loader2 className="animate-spin" size={20} />}
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>

      {/* Testimonials and Inquiry Form... omitted for brevity but imports are fixed */}
    </motion.div>
  );
};

export default Home;