
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Utensils, Users, Award, Info, Flower2 } from 'lucide-react';

// Custom Spiritual Icon
const EndlessKnotIcon = () => (
  <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="spiritual-symbol">
    <path d="M7 7l10 10M7 17L17 7M12 2l10 10-10 10L2 12 12 2z" />
    <path d="M12 7l5 5-5 5-5-5 5-5z" />
  </svg>
);

const About: React.FC = () => {
  return (
    <div className="pt-40 pb-32 bg-transparent relative overflow-hidden">
      {/* Background Decorative Icons */}
      <div className="absolute top-40 -right-20 opacity-[0.03] rotate-12">
        <EndlessKnotIcon />
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-24 space-y-4">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm"
          >
            <Flower2 size={32} />
          </motion.div>
          <div>
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-script text-red-600 text-6xl block mb-4">The Way of Flow</motion.span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-950 uppercase tracking-tighter">ABOUT <span className="text-red-600">OUR ESSENCE</span></h1>
          </div>
        </div>

        <section className="grid lg:grid-cols-2 gap-20 items-center mb-32 relative z-10">
          <motion.div initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="space-y-8">
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tight">THE <span className="italic underline decoration-red-600">SPIRITUAL</span> KITCHEN</h2>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              At Tuo N Tap, we believe cooking is a form of meditation. Inspired by the principles of spiritual balance, we treat every dish as an opportunity to align the senses and nourish the soul.
            </p>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              Our journey began with a single vision: to merge the authentic, fiery energy of Ghanaian street food with a mindful approach to quality. We seek the 'Zen' in every spice blend and the 'Qi' in every steam pot.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
                  <Heart fill="currentColor" size={20} />
                </div>
                <p className="font-black text-sm uppercase tracking-tight">Mindful Prep</p>
              </div>
              <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
                <div className="w-12 h-12 bg-slate-100 text-slate-950 rounded-2xl flex items-center justify-center">
                  <Award fill="currentColor" size={20} />
                </div>
                <p className="font-black text-sm uppercase tracking-tight">Pure Intent</p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} className="relative h-[600px]">
            <div className="absolute inset-0 bg-red-600 rounded-[80px] rotate-3 shadow-2xl shadow-red-100"></div>
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover rounded-[80px] shadow-2xl relative z-10 -rotate-3 hover:rotate-0 transition-transform duration-700" alt="Cooking in balance" />
          </motion.div>
        </section>

        <section className="bg-slate-950 rounded-[60px] p-16 lg:p-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-center mb-32 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none flex items-center justify-around">
            <Flower2 size={100} />
            <Flower2 size={100} />
            <Flower2 size={100} />
          </div>
          {[
            { label: 'Soulful Guests', val: '50k+', icon: <Users size={32} /> },
            { label: 'Balanced Creations', val: '50+', icon: <Utensils size={32} /> },
            { label: 'Vibe Masters', val: '15', icon: <Users size={32} /> },
            { label: 'Years of Flow', val: '5', icon: <Award size={32} /> }
          ].map((stat, i) => (
            <div key={i} className="text-white space-y-4 relative z-10">
              <div className="text-red-500 mx-auto w-fit">{stat.icon}</div>
              <p className="text-4xl font-black">{stat.val}</p>
              <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">{stat.label}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default About;
