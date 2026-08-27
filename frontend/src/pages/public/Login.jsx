import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, UserCheck, Store } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { toast } from '../../components/ui/Toast';

export const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect') || '/';

  const { login } = useAuth();
  const [email, setEmail] = useState('alex.vance@aurora.io');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all credentials');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const user = await login({ email, password });
      toast.success(`Welcome back, ${user.name}!`);

      if (user.role === 'ADMIN' && redirectUrl === '/') {
        navigate('/admin');
      } else if (user.role === 'SELLER' && redirectUrl === '/') {
        navigate('/seller');
      } else {
        navigate(redirectUrl);
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password');
      toast.error(err.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (roleType) => {
    if (roleType === 'CUSTOMER') {
      setEmail('alex.vance@aurora.io');
      setPassword('password123');
    } else if (roleType === 'SELLER') {
      setEmail('marcus@apexsoundlabs.com');
      setPassword('password123');
    } else if (roleType === 'ADMIN') {
      setEmail('admin@aurora.io');
      setPassword('password123');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-md space-y-6">
        {/* Card Container */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/80 p-8 shadow-2xl space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Sign In 
            </h1>
            <p className="text-xs text-slate-500">
              Enter your credentials
            </p>
          </div>

          {/* Quick Demo Fill Switchers */}
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block text-center">
              select your role
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickFill('CUSTOMER')}
                className="p-1.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-500 text-[11px] font-bold text-slate-700 hover:text-indigo-600 transition-all cursor-pointer text-center"
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('SELLER')}
                className="p-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-500 text-[11px] font-bold text-slate-700 hover:text-emerald-600 transition-all cursor-pointer text-center"
              >
                Seller
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('ADMIN')}
                className="p-1.5 rounded-xl bg-white border border-slate-200 hover:border-purple-500 text-[11px] font-bold text-slate-700 hover:text-purple-600 transition-all cursor-pointer text-center"
              >
                Admin
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@aurora.io"
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
            />

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Sign In
            </Button>
          </form>

          {/* Footer Links */}
          <div className="text-center pt-2 text-xs text-slate-500">
            Don't have an Aurora account?{' '}
            <Link
              to={`/register?redirect=${encodeURIComponent(redirectUrl)}`}
              className="font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
