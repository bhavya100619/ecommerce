import React, { useState } from 'react';
import { BookOpen, Mail, ShieldCheck, Heart, Sparkles, Send } from 'lucide-react';
import { ActivePage, BookCategory } from '../types';
import { useToast } from '../context/ToastContext';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  onSelectCategory: (category: BookCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('🎉 Welcome to the BookVerse Club! Check your inbox for your 10% welcome coupon.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Newsletter Card */}
        <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 rounded-3xl p-8 sm:p-10 border border-indigo-800/50 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> BookVerse Reading Club
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Get 15% off your next literary discovery
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200 max-w-md">
              Subscribe for weekly author interviews, curated book roundups, and exclusive member discounts.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2 max-w-md">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="w-full bg-slate-900/90 text-white placeholder-slate-400 text-xs pl-10 pr-4 py-3 rounded-xl border border-indigo-700/60 outline-none focus:border-amber-400 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>Join Club</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* 4 Column Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-4">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Book<span className="text-indigo-400">Verse</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your premier online sanctuary for curated books, software craftsmanship manuals, timeless classics, and captivating science fiction. Hand-selected for passionate minds.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified Official Publisher Distributor</span>
            </div>
          </div>

          {/* Popular Genres */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs text-white uppercase tracking-wider">
              Explore Genres
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Technology & Coding');
                    setActivePage('shop');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Technology & Coding
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Science Fiction & Fantasy');
                    setActivePage('shop');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Science Fiction & Fantasy
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Self-Help & Growth');
                    setActivePage('shop');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Self-Help & Habits
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Business & Finance');
                    setActivePage('shop');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Business & Economics
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Philosophy & Psychology');
                    setActivePage('shop');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Philosophy & Psychology
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs text-white uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => {
                    showToast('Orders ship within 24 hours with live tracking provided via email.', 'info');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Track My Shipment
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    showToast('Free standard shipping applies to all orders over $35!', 'info');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Free Shipping Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    showToast('Enjoy 30 days hassle-free returns on all physical editions.', 'info');
                  }}
                  className="hover:text-white transition-colors"
                >
                  30-Day Easy Returns
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    showToast('Our book concierges are available 24/7 at support@bookverse.store', 'info');
                  }}
                  className="hover:text-white transition-colors"
                >
                  24/7 Help Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => setActivePage('home')}
                  className="hover:text-white transition-colors"
                >
                  Home Page
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('shop')}
                  className="hover:text-white transition-colors"
                >
                  All Books
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActivePage('wishlist')}
                  className="hover:text-white transition-colors"
                >
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    showToast('Active Promos: BOOKWORM20 (20% off), READMORE10 (10% off), SAVE5 ($5 off)', 'info');
                  }}
                  className="hover:text-white transition-colors text-amber-400 font-semibold"
                >
                  Active Coupon Codes
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Credits & Payment Badges */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="flex items-center gap-1">
            © 2026 BookVerse Inc. Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-current inline" /> for book lovers.
          </p>

          <div className="flex items-center gap-3">
            <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[11px] font-mono">VISA</span>
            <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[11px] font-mono">Mastercard</span>
            <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[11px] font-mono">PayPal</span>
            <span className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-[11px] font-mono">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
