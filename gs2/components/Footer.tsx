
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail, Instagram, MessageCircle, Send, Loader2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';

const Footer: React.FC = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('newsletter_subscriptions').insert([{ email }]);
      if (error) throw error;
      showToast('Welcome to the Tribe! You are subscribed.');
      setEmail('');
    } catch (err: any) {
      showToast(err.message === '23505' ? 'Email already subscribed!' : 'Error: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand & Newsletter */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white font-black text-xl italic border-b-2 border-r-2 border-slate-900 shadow-lg">
                T&T
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="font-black text-xl tracking-tighter uppercase">TUO N TAP</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">{CONTACT_INFO.tagline}</span>
              </div>
            </Link>
            <div className="space-y-4">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Join the Vibe Tribe</p>
              <form onSubmit={handleSubscribe} className="relative">
                <input 
                  required
                  type="email" 
                  placeholder="Your Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white/10 outline-none transition-all"
                />
                <button disabled={loading} className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 p-2.5 rounded-xl hover:bg-white hover:text-red-600 transition-all">
                  {loading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                </button>
              </form>
            </div>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.socials.instagram} target="_blank" className="bg-white/5 p-3 rounded-2xl hover:bg-red-600 transition-colors border border-white/10">
                <Instagram size={20} />
              </a>
              <a href={CONTACT_INFO.socials.tiktok} target="_blank" className="bg-white/5 p-3 rounded-2xl hover:bg-red-600 transition-colors border border-white/10">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Explore</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><Link to="/menu" className="hover:text-red-500 transition-colors">Full Menu</Link></li>
              <li><Link to="/bulk-order" className="hover:text-red-500 transition-colors">Bulk Orders</Link></li>
              <li><Link to="/about" className="hover:text-red-500 transition-colors">Our Story</Link></li>
              <li><Link to="/news" className="hover:text-red-500 transition-colors">News & Feed</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-600 shrink-0 mt-0.5" />
                <a href={CONTACT_INFO.mapLink} target="_blank" className="hover:text-white transition-colors">
                  {CONTACT_INFO.address}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-red-600 shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-red-600 shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest">Vibe Hours</h4>
            <div className="flex items-start space-x-3 text-slate-400">
              <Clock size={18} className="text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-xs">Mon - Sun</p>
                <p className="font-black text-white text-lg mt-1 uppercase tracking-tight">{CONTACT_INFO.hours}</p>
                <span className="inline-block mt-3 px-3 py-1 bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/20">
                  Open Now
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 text-center">
          <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Tuo N Tap Accra • {CONTACT_INFO.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
