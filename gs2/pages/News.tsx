
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NEWS_POSTS } from '../constants';
import { Calendar, ArrowRight, Mail, Loader2, CheckCircle, Newspaper } from 'lucide-react';
import { supabase } from '../lib/supabase';

const News: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All Stories');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const filters = ['All Stories', 'Newsletter', 'Community Plate', 'On The Menu', 'Our Stories'];

  const filteredPosts = NEWS_POSTS.filter(post => 
    activeFilter === 'All Stories' || post.category === activeFilter
  );

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('newsletter_subscriptions').insert([{ email }]);
      if (error) {
        if (error.code === '23505') alert('This email is already subscribed!');
        else throw error;
      } else {
        setSuccess(true);
        setEmail('');
      }
    } catch (err: any) {
      alert('Subscription Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-40 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm"
          >
            <Newspaper size={32} />
          </motion.div>
          <div>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-script text-red-600 text-6xl block mb-4">The Feed</motion.span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-950 uppercase tracking-tighter">NEWS & <span className="text-red-600">UPDATES</span></h1>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-8 py-4 rounded-full font-black uppercase text-xs tracking-widest transition-all ${
                activeFilter === f 
                ? 'bg-red-600 text-white shadow-xl shadow-red-200' 
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
          <AnimatePresence mode='popLayout'>
            {filteredPosts.map((post) => (
              <motion.article 
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group cursor-pointer"
              >
                <div className="relative h-80 rounded-[50px] overflow-hidden mb-8 shadow-xl">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full font-black text-[10px] text-red-600 uppercase tracking-widest shadow-lg">
                    {post.category}
                  </div>
                </div>
                <div className="space-y-4 px-2">
                  <div className="flex items-center text-slate-400 gap-2 text-xs font-bold uppercase">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 leading-none group-hover:text-red-600 transition-colors uppercase tracking-tight">{post.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{post.excerpt}</p>
                  <button className="flex items-center gap-2 font-black text-red-600 hover:gap-4 transition-all">
                    <span>READ MORE</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Newsletter Banner */}
        <section className="vibrant-gradient rounded-[60px] p-12 lg:p-24 relative overflow-hidden text-center shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <motion.div initial={{ y: 20 }} whileInView={{ y: 0 }} className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full font-black text-white text-xs uppercase tracking-widest">
              <Mail size={16} />
              <span>Newsletter Signup</span>
            </motion.div>
            <h2 className="text-4xl md:text-7xl font-black text-white leading-none">JOIN OUR <br/> <span className="italic underline">COMMUNITY</span></h2>
            <p className="text-white/80 text-xl font-medium">Subscribe to get the latest on the menu, special events, and stories from Labadi.</p>
            
            {success ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-[40px] flex items-center justify-center gap-4 mx-auto w-fit shadow-2xl">
                <CheckCircle className="text-green-500" size={32} />
                <p className="font-black text-slate-900">YOU'RE ON THE LIST!</p>
              </motion.div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={handleNewsletterSubmit}>
                <input 
                  required
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-8 py-5 rounded-3xl border-none outline-none font-bold text-lg focus:ring-4 ring-white/30" 
                />
                <button disabled={loading} className="bg-slate-950 text-white px-10 py-5 rounded-3xl font-black uppercase text-lg hover:bg-white hover:text-slate-950 transition-all shadow-xl flex items-center justify-center gap-2">
                  {loading && <Loader2 className="animate-spin" size={20} />}
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default News;
