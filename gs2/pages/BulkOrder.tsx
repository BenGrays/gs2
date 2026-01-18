
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Users, Calendar, Clock, MessageSquare, Utensils, Loader2, Package } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';

const BulkOrder: React.FC = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event: 'Party',
    date: '',
    guests: '50',
    details: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Ensure we use the correct column names for the bulk_orders table
      const { error } = await supabase
        .from('bulk_orders')
        .insert([{
          client_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          event_type: formData.event,
          event_date: formData.date,
          expected_guests: formData.guests,
          details: formData.details
        }]);

      if (error) throw error;

      showToast("Vibe Logged! Our event team will call you within 2 hours.");
      setFormData({ name: '', email: '', phone: '', event: 'Party', date: '', guests: '50', details: '' });
    } catch (err: any) {
      console.error('Bulk Order Error:', err);
      showToast('Error: ' + (err.message || 'Check your internet connection'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-40 pb-32 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
            <div className="space-y-4">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center shadow-sm"
              >
                <Package size={32} />
              </motion.div>
              <div>
                <span className="font-script text-red-600 text-6xl block mb-4">Events & Catering</span>
                <h1 className="text-6xl md:text-8xl font-black text-slate-950 uppercase tracking-tighter leading-none">
                  FEED THE <span className="text-red-600">VIBE</span>
                </h1>
              </div>
            </div>
            
            <p className="text-xl text-slate-500 leading-relaxed font-medium">
              Hosting a party, wedding, or corporate event? Let Tuo N Tap handle the food. We specialize in large-scale catering with the same authentic taste our customers love.
            </p>

            <div className="grid grid-cols-2 gap-8">
               <div className="p-8 bg-white rounded-[32px] shadow-sm space-y-3 border border-slate-100">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center"><Users size={24}/></div>
                  <h4 className="font-black text-lg uppercase tracking-tight">50-500+</h4>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Guest Capacity</p>
               </div>
               <div className="p-8 bg-white rounded-[32px] shadow-sm space-y-3 border border-slate-100">
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center"><Utensils size={24}/></div>
                  <h4 className="font-black text-lg uppercase tracking-tight">Custom Menu</h4>
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Tailored for you</p>
               </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <form onSubmit={handleSubmit} className="bg-white p-10 lg:p-16 rounded-[60px] shadow-2xl space-y-8">
               <h3 className="text-3xl font-black uppercase tracking-tight">BULK ORDER INQUIRY</h3>
               
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                   <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</label>
                   <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                 </div>
               </div>

               <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Event Date</label>
                   <input required type="date" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Event Type</label>
                   <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-red-600 outline-none transition-all font-bold" value={formData.event} onChange={e => setFormData({...formData, event: e.target.value})}>
                     <option>Party</option>
                     <option>Wedding</option>
                     <option>Corporate</option>
                     <option>Funeral</option>
                     <option>Other</option>
                   </select>
                 </div>
               </div>

               <button 
                disabled={loading}
                type="submit" 
                className="w-full bg-red-600 text-white py-6 rounded-[28px] font-black text-xl hover:bg-slate-950 shadow-2xl shadow-red-100 transition-all flex items-center justify-center gap-4"
               >
                 {loading ? <Loader2 className="animate-spin" size={24} /> : <ShoppingBag size={24} />}
                 <span>SUBMIT REQUEST</span>
               </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BulkOrder;
