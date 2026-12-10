import React from 'react';
import { Sparkles, TrendingUp, BookCheck, ArrowRight, Star, Award, Copy, Check } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { CategoryPills } from '../components/CategoryPills';
import { BookCard } from '../components/BookCard';
import { Book, BookCategory } from '../types';
import { BOOKS_DATA } from '../data/books';
import { useToast } from '../context/ToastContext';

interface HomePageProps {
  onSelectBook: (book: Book) => void;
  onQuickView: (book: Book) => void;
  onNavigateToShop: (category?: BookCategory) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectBook,
  onQuickView,
  onNavigateToShop,
}) => {
  const { showToast } = useToast();
  const [copiedCode, setCopiedCode] = React.useState(false);

  const bestsellers = BOOKS_DATA.filter((b) => b.bestseller).slice(0, 4);
  const featuredBooks = BOOKS_DATA.filter((b) => b.featured).slice(0, 4);
  const techPicks = BOOKS_DATA.filter((b) => b.category === 'Technology & Coding').slice(0, 4);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    showToast(`Coupon code ${code} copied to clipboard!`, 'success');
    setTimeout(() => setCopiedCode(false), 2500);
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <HeroSection
        onExploreClick={() => onNavigateToShop('All')}
        onSelectBook={onSelectBook}
      />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Category Quick Filter Pills */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Explore by Genre & Category
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Browse our curated selections across literature, tech, personal mastery, and science
              </p>
            </div>
            <button
              onClick={() => onNavigateToShop('All')}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <CategoryPills
            selectedCategory="All"
            onSelectCategory={(cat) => onNavigateToShop(cat)}
          />
        </section>

        {/* Featured Staff Picks */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Editor's Choice & Featured Books
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Hand-picked selections our curators can't stop talking about
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateToShop('All')}
              className="hidden sm:flex text-sm font-bold text-indigo-600 hover:text-indigo-800 items-center gap-1"
            >
              <span>Explore collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelect={onSelectBook}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>

        {/* Promo Banner with coupon code */}
        <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-indigo-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-left max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" /> Special Reader Deal
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                Unlock 20% Off Your Entire Cart
              </h3>
              <p className="text-sm text-indigo-200">
                Stock up your bookshelf with bestsellers and new releases. Apply the coupon at checkout for instant savings.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-4 py-3 rounded-2xl">
                <span className="text-xs text-slate-400 font-medium">Coupon:</span>
                <span className="font-mono font-black text-amber-300 text-lg">BOOKWORM20</span>
                <button
                  onClick={() => handleCopyCode('BOOKWORM20')}
                  className="p-1.5 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors ml-1"
                  title="Copy code"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={() => onNavigateToShop('All')}
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-2xl shadow-lg transition-all"
              >
                Shop Now
              </button>
            </div>
          </div>
        </section>

        {/* Technology & Coding Spotlight */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                <BookCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Software Engineering & AI Masterclass
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Essential architecture, clean design, algorithms, and next-gen AI systems
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateToShop('Technology & Coding')}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors"
            >
              <span>Explore Tech ({techPicks.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techPicks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelect={onSelectBook}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>

        {/* Global Bestsellers */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Top Trending Bestsellers
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  The most widely read and loved titles across all categories
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateToShop('All')}
              className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>See full list</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelect={onSelectBook}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200/80 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              COMMUNITY LOVE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Loved by Avid Readers Everywhere
            </h2>
            <p className="text-sm text-slate-600">
              Hear why over 50,000 book lovers and software developers trust BookVerse
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic">
                "The packaging is immaculate and delivery was super fast. The curated technical book section has all the must-reads for any serious architect."
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
                  DK
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">David Kowalski</p>
                  <p className="text-[11px] text-slate-500">Principal Engineer</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic">
                "Finding both physical hardcovers and audiobooks at great prices made this my go-to store. Customer support was delightfully helpful with my address change."
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs">
                  EL
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Emma Lin</p>
                  <p className="text-[11px] text-slate-500">Book Club Host</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic">
                "The discount codes and free shipping over $35 make building a personal home library much more affordable. Top tier service!"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
                  MR
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Marcus Reed</p>
                  <p className="text-[11px] text-slate-500">Philosophy Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
