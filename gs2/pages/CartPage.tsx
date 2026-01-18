
import React, { useState } from 'react';
import { Trash2, Plus, Minus, ArrowLeft, ShieldCheck, Wallet, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { supabase } from '../lib/supabase';

const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment'>('cart');
  const [momoNumber, setMomoNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const deliveryFee = 15.00;
  const finalTotal = totalPrice + deliveryFee;

  const handleCompleteOrder = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('orders')
        .insert([{
          user_id: user?.id || null,
          items: cart,
          total_amount: finalTotal,
          momo_number: momoNumber,
          status: 'pending_payment'
        }]);

      if (error) throw error;

      showToast("Order Locked In! Check your phone for the MoMo prompt.");
      clearCart();
      navigate('/');
    } catch (err: any) {
      showToast('Order Error: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 text-center space-y-8">
        <div className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-600">
          <Wallet size={48} />
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-950">Your bag is empty</h2>
          <p className="text-slate-500 mt-2">Looks like you haven't added anything to your cart yet.</p>
        </div>
        <Link to="/menu" className="inline-block bg-red-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-900 transition-all">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="text-4xl font-black text-slate-950">MY CART</h1>
              <button onClick={() => {
                clearCart();
                showToast("Cart cleared");
              }} className="text-slate-400 text-sm hover:text-red-600 font-bold flex items-center space-x-1">
                <Trash2 size={16} />
                <span>Clear Bag</span>
              </button>
            </div>

            {checkoutStep === 'cart' ? (
              <div className="space-y-6">
                {cart.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-6 group">
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-slate-900">{item.name}</h3>
                      <p className="text-slate-400 text-xs mb-3">{item.category}</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center bg-gray-50 rounded-xl border border-gray-100">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 text-slate-500 hover:text-red-600"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center font-black text-slate-900">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-2 text-slate-500 hover:text-red-600"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-200 hover:text-red-600 p-2">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl text-slate-950">GH₵ {(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-xs text-slate-400">GH₵ {item.price.toFixed(2)} / item</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
                <button onClick={() => setCheckoutStep('cart')} className="flex items-center space-x-2 text-slate-400 font-bold hover:text-slate-900 transition-colors">
                  <ArrowLeft size={20} />
                  <span>Back to items</span>
                </button>
                
                <div className="space-y-6">
                  <h2 className="text-2xl font-black">MOBILE MONEY PAYMENT</h2>
                  <p className="text-slate-500">Pay securely using MTN Mobile Money or Telecel Cash.</p>
                  
                  <div className="space-y-4">
                    <label className="block font-bold text-slate-700">MoMo Number</label>
                    <div className="relative">
                      <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input 
                        type="tel" 
                        placeholder="053 000 0000"
                        className="w-full pl-12 pr-6 py-4 rounded-2xl border-none ring-1 ring-gray-100 focus:ring-2 focus:ring-red-600 text-lg font-bold"
                        value={momoNumber}
                        onChange={(e) => setMomoNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-yellow-50 p-6 rounded-3xl border border-yellow-100">
                    <ShieldCheck className="text-yellow-600 shrink-0" size={32} />
                    <p className="text-yellow-800 text-sm">You will receive a prompt on your phone to authorize the transaction of <b>GH₵ {finalTotal.toFixed(2)}</b>.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="bg-slate-950 text-white rounded-[40px] p-8 shadow-2xl">
              <h2 className="text-2xl font-black mb-8">ORDER SUMMARY</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">GH₵ {totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-white">GH₵ {deliveryFee.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-3xl font-black text-red-500">GH₵ {finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {checkoutStep === 'cart' ? (
                <button 
                  onClick={() => setCheckoutStep('payment')}
                  className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-red-600 transition-all shadow-xl shadow-red-900/20"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <button 
                  disabled={!momoNumber || loading}
                  className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-slate-950 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  onClick={handleCompleteOrder}
                >
                  {loading && <Loader2 className="animate-spin" size={20} />}
                  Complete Order
                </button>
              )}

              <p className="text-slate-500 text-[10px] text-center mt-6 flex items-center justify-center gap-1">
                <ShieldCheck size={12} />
                Secure Checkout Powered by Supabase
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;
