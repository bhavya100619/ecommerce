import React from 'react';
import { ArrowRight, Star, Sparkles, BookCheck, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Book } from '../types';
import { BOOKS_DATA } from '../data/books';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

interface HeroSectionProps {
  onExploreClick: () => void;
  onSelectBook: (book: Book) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick, onSelectBook }) => {
  const spotlightBook = BOOKS_DATA[1]; // Atomic Habits
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleQuickAdd = (e: React.MouseEvent, book: Book) => {
    e.stopPropagation();
    addToCart(book);
    showToast(`Added "${book.title}" to your cart!`, 'success');
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-indigo-900 via-indigo-950 to-slate-950 text-white pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>SPRING LITERARY FESTIVAL — UP TO 40% OFF</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Discover Worlds. <br />
              <span className="bg-gradient-to-r from-amber-200 via-indigo-200 to-pink-300 bg-clip-text text-transparent">
                Expand Your Mind.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Explore thousands of curated bestsellers, software engineering masterpieces, timeless classics, and thought-provoking nonfiction delivered right to your doorstep.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 flex items-center gap-2.5 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <span>Browse All Books</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300">
                <span className="text-amber-400 font-bold uppercase tracking-wider">PROMO CODE:</span>
                <code className="bg-slate-900 text-amber-300 px-2 py-1 rounded font-mono font-bold text-sm">BOOKWORM20</code>
              </div>
            </div>

            {/* Micro stats */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <p className="text-2xl font-black text-white">50k+</p>
                <p className="text-xs text-slate-400 font-medium">Happy Readers</p>
              </div>
              <div>
                <p className="text-2xl font-black text-amber-400 flex items-center justify-center lg:justify-start gap-1">
                  4.9 <Star className="w-4 h-4 fill-amber-400 inline" />
                </p>
                <p className="text-xs text-slate-400 font-medium">Average Rating</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">24h</p>
                <p className="text-xs text-slate-400 font-medium">Fast Dispatch</p>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Spotlight Book Card */}
          <div className="lg:col-span-5 flex justify-center">
            {spotlightBook && (
              <div
                onClick={() => onSelectBook(spotlightBook)}
                className="group relative cursor-pointer bg-gradient-to-b from-slate-800/90 to-slate-900/90 rounded-3xl p-6 sm:p-7 border border-slate-700/70 shadow-2xl backdrop-blur-xl max-w-sm sm:max-w-md w-full transition-all duration-300 hover:border-indigo-500/50 hover:shadow-indigo-500/10"
              >
                {/* Badge */}
                <div className="absolute -top-3 -right-2 bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-black text-xs px-3.5 py-1 rounded-full shadow-lg transform rotate-3 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  #1 BESTSELLER
                </div>

                <div className="flex gap-5 items-center">
                  <div className="relative shrink-0 w-32 sm:w-36 overflow-hidden rounded-xl shadow-2xl group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={spotlightBook.coverImage}
                      alt={spotlightBook.title}
                      className="w-full h-48 sm:h-52 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-md">
                      {spotlightBook.category}
                    </span>
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                      {spotlightBook.title}
                    </h3>
                    <p className="text-xs text-slate-400">by {spotlightBook.author}</p>

                    <div className="flex items-center gap-1.5 text-xs text-amber-400">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-slate-400 font-semibold">({spotlightBook.reviewCount})</span>
                    </div>

                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-2xl font-black text-white">
                        ${spotlightBook.price.toFixed(2)}
                      </span>
                      {spotlightBook.originalPrice && (
                        <span className="text-xs text-slate-400 line-through">
                          ${spotlightBook.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded">
                        -{spotlightBook.discountPercentage}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-700/70 flex gap-2">
                  <button
                    onClick={(e) => handleQuickAdd(e, spotlightBook)}
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                  >
                    Quick Add to Cart
                  </button>
                  <button
                    onClick={() => onSelectBook(spotlightBook)}
                    className="px-4 py-2.5 bg-slate-700/80 hover:bg-slate-600 text-slate-200 rounded-xl text-xs font-semibold transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Value Prop Badges */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-slate-300">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-indigo-900/60 text-indigo-400 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">Free Delivery</p>
              <p className="text-xs text-slate-400">On all orders over $35</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/60 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">Secure Checkout</p>
              <p className="text-xs text-slate-400">100% Encrypted & Safe</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-amber-900/60 text-amber-400 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">30-Day Returns</p>
              <p className="text-xs text-slate-400">Hassle-free guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-purple-900/60 text-purple-400 flex items-center justify-center shrink-0">
              <BookCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-white">Original Editions</p>
              <p className="text-xs text-slate-400">Direct from publishers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
