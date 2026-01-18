
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase.ts';

const Auth: React.FC<{ type: 'login' | 'signup' }> = ({ type }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate('/');
    });
  }, [navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    console.log(`Attempting ${type} for:`, email);

    try {
      if (type === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin
          }
        });
        if (signUpError) throw signUpError;
        setSuccess(true);
        console.log('Signup successful, confirmation email sent.');
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        console.log('Login successful');
        navigate('/');
      }
    } catch (err: any) {
      console.error('Auth Error:', err);
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (success && type === 'signup') {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-[40px] shadow-xl p-12 text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Check Your Inbox</h1>
          <p className="text-slate-500 font-medium">
            We've sent a verification link to <span className="text-slate-900 font-bold">{email}</span>. Please click it to activate your account.
          </p>
          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-red-600 transition-all"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-xl p-8 lg:p-12 space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-slate-950">
            {type === 'login' ? 'WELCOME BACK' : 'JOIN THE VIBE'}
          </h1>
          <p className="text-slate-500 font-medium italic">
            {type === 'login' ? 'Great to see you again!' : 'Create your Tuo N Tap account'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        <div className="space-y-6">
          <form className="space-y-5" onSubmit={handleAuth}>
            {type === 'signup' && (
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  required
                  type="text" 
                  placeholder="Full Name"
                  className="w-full pl-12 pr-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all font-medium"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                required
                type="email" 
                placeholder="Email Address"
                className="w-full pl-12 pr-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                required
                type="password" 
                placeholder="Password (min 6 chars)"
                className="w-full pl-12 pr-6 py-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-red-600 outline-none transition-all font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
              />
            </div>

            <button 
              disabled={loading}
              className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-900 transition-all shadow-xl shadow-red-100 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin" size={20} />}
              {type === 'login' ? 'Login' : 'Sign Up'}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 font-medium">
          {type === 'login' ? "Don't have an account? " : "Already have an account? "}
          <Link 
            to={type === 'login' ? '/signup' : '/login'} 
            className="text-red-600 font-bold hover:underline"
          >
            {type === 'login' ? 'Sign Up' : 'Login'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Auth;
