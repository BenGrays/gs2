
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Smartphone } from 'lucide-react';

const InstallPrompt: React.FC = () => {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Show prompt after a short delay
      setTimeout(() => setShowPrompt(true), 5000);
    });
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('User accepted install');
    }
    setShowPrompt(false);
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 z-[60] md:hidden"
        >
          <div className="bg-slate-900 text-white p-6 rounded-[32px] shadow-2xl flex items-center justify-between gap-4 border border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shrink-0">
                <Smartphone size={24} />
              </div>
              <div>
                <p className="font-black text-sm uppercase">Get the Vibe App</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Install for faster ordering</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleInstall}
                className="bg-white text-slate-900 px-5 py-2.5 rounded-xl font-black text-xs uppercase hover:bg-red-600 hover:text-white transition-all"
              >
                Install
              </button>
              <button 
                onClick={() => setShowPrompt(false)}
                className="p-2 text-slate-500 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InstallPrompt;
