
import React, { useState } from 'react';
import { Calendar, Users, Clock, UtensilsCrossed, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';

const BookingPage: React.FC = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('bookings')
        .insert([{
          customer_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          booking_date: formData.date,
          booking_time: formData.time,
          guests_count: formData.guests,
          notes: formData.notes
        }]);

      if (error) throw error;

      showToast("Table Requested! Watch your phone for a confirmation.");
      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' });
    } catch (err: any) {
      showToast('Error: ' + (err.message || 'Could not save booking'), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          <div className="lg:w-1/2 space-y-8">
            <span className="text-red-600 font-black tracking-widest uppercase text-sm">Reservations</span>
            <h1 className="text-5xl md:text-7xl font-black text-slate-950 leading-tight tracking-tighter">
              BOOK A <span className="text-red-600">TABLE</span> FOR THE BEST EXPERIENCE
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed">
              Planning a birthday, anniversary, or just a night out? Reserve your spot at Tuo N Tap and enjoy our premium hospitality in the heart of Labadi.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="space-y-2">
                <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                  <Clock size={24} />
                </div>
                <h4 className="font-bold">Opening Times</h4>
                <p className="text-slate-500 text-sm">Mon - Sun: 9am - 11pm</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                  <UtensilsCrossed size={24} />
                </div>
                <h4 className="font-bold">Special Events</h4>
                <p className="text-slate-500 text-sm">Bulk orders available</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <form onSubmit={handleSubmit} className="bg-slate-50 p-8 lg:p-12 rounded-[50px] shadow-sm border border-slate-100 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="053 755 2633"
                    className="w-full px-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      required
                      type="date"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      required
                      type="time"
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <select 
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all appearance-none"
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: e.target.value})}
                    >
                      {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} Guests</option>)}
                      <option value="9+">9+ Guests</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Special Notes</label>
                <textarea 
                  rows={3}
                  placeholder="Tell us about any allergies or preferences..."
                  className="w-full px-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                ></textarea>
              </div>

              <button 
                disabled={loading}
                type="submit" 
                className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-red-600 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="animate-spin" size={20} />}
                Request Booking
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BookingPage;
