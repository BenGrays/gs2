import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InstallPrompt from './components/InstallPrompt';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import News from './pages/News';
import BulkOrder from './pages/BulkOrder';
import CartPage from './pages/CartPage';
import BookingPage from './pages/BookingPage';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import { CartProvider } from './context/CartContext';
import { ToastProvider } from './context/ToastContext';
import { CONTACT_INFO } from './constants';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  return (
    <Router>
      <ToastProvider>
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <InstallPrompt />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/about" element={<About />} />
                <Route path="/news" element={<News />} />
                <Route path="/bulk-order" element={<BulkOrder />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/booking" element={<BookingPage />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/login" element={<Auth type="login" />} />
                <Route path="/signup" element={<Auth type="signup" />} />
                <Route path="/contact" element={<BookingPage />} />
              </Routes>
            </main>
            <Footer />
            
            <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
              <Link 
                to="/cart" 
                className="md:hidden bg-red-600 text-white p-5 rounded-full shadow-2xl flex items-center justify-center relative hover:scale-110 transition-transform"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              </Link>

              <motion.a 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                href={CONTACT_INFO.socials.whatsapp}
                target="_blank"
                className="bg-green-500 text-white p-5 rounded-full shadow-2xl flex items-center justify-center relative shadow-green-200"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={28} fill="white" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-green-600"></span>
                </span>
              </motion.a>
            </div>
          </div>
        </CartProvider>
      </ToastProvider>
    </Router>
  );
};

export default App;