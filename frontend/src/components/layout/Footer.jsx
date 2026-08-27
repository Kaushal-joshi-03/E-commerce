import React, { useState } from 'react';
import { Link } from 'lucide-react';
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Mail,
  ArrowRight,
  CreditCard,
  Lock,
} from 'lucide-react';
import { Container } from './Container';
import { Button } from '../ui/Button';
import { toast } from '../ui/Toast';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing to Aurora Insider!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800 mt-auto">
      <Container>
        {/* Value Proposition Highlights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Fast Priority Shipping</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Complimentary for orders over $100</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">100% Authentic Guarantee</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Directly sourced from verified partners</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">30-Day Hassle Returns</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Instant refund upon warehouse receipt</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">24/7 Dedicated Support</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Live expert advisors ready to help</p>
            </div>
          </div>
        </div>

        {/* Navigation & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-black text-base shadow-md">
                A
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                AURORA<span className="text-indigo-400">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The premier marketplace engineered for next-generation hardware, luxury wearables, acoustic precision, and utilitarian fashion.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>PCI-DSS Level 1 Encrypted Payment Processing</span>
            </div>
          </div>

          {/* Catalog */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Catalog</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="/products?category=electronics" className="hover:text-white transition-colors">Electronics & Gadgets</a></li>
              <li><a href="/products?category=audio" className="hover:text-white transition-colors">Audio & Acoustics</a></li>
              <li><a href="/products?category=fashion" className="hover:text-white transition-colors">Fashion & Apparel</a></li>
              <li><a href="/products?category=gaming" className="hover:text-white transition-colors">Gaming Gear</a></li>
              <li><a href="/products?category=wearables" className="hover:text-white transition-colors">Smart Wearables</a></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Merchant & Portals</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="/register?role=SELLER" className="hover:text-white transition-colors text-indigo-400 font-semibold">Become an Aurora Seller</a></li>
              <li><a href="/seller" className="hover:text-white transition-colors">Seller Dashboard</a></li>
              <li><a href="/admin" className="hover:text-white transition-colors">Admin Console</a></li>
              <li><a href="/orders" className="hover:text-white transition-colors">Track an Order</a></li>
              <li><a href="/returns" className="hover:text-white transition-colors">Return Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Newsletter</h5>
            <p className="text-xs text-slate-400">
              Get exclusive early access to product drops and limited promotions.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-slate-800 text-white placeholder:text-slate-500 text-xs px-3 py-2.5 rounded-xl border border-slate-700 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <Button type="submit" size="sm" fullWidth variant="primary">
                Subscribe <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} AURORA Global Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Security Architecture</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
