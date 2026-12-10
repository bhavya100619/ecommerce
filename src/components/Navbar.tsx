import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Tag
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ActivePage, Book } from '../types';
import { BOOKS_DATA, CATEGORIES } from '../data/books';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  onSelectBook: (book: Book) => void;
  onSearchSubmit: (query: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onSelectBook,
  onSearchSubmit,
  searchQuery,
  setSearchQuery,
  onOpenCart,
}) => {
  const { itemCount, subtotal, freeShippingThreshold } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? BOOKS_DATA.filter(
        (b) =>
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    onSearchSubmit(searchQuery);
    setActivePage('shop');
  };

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-shadow">
      {/* Top Announcement Bar */}
      <div className="bg-indigo-950 text-indigo-100 text-xs py-2 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>
              Special Spring Sale: Use coupon <strong className="text-amber-300 font-bold tracking-wider">BOOKWORM20</strong> for 20% OFF!
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-300">
            {remainingForFreeShipping > 0 ? (
              <span>Add <strong className="text-white">${remainingForFreeShipping.toFixed(2)}</strong> more for FREE Shipping</span>
            ) : (
              <span className="text-emerald-400 font-semibold">✓ You unlocked FREE Standard Shipping!</span>
            )}
            <span className="text-slate-600">•</span>
            <span>24/7 Dedicated Reader Support</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setActivePage('home')}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Book<span className="text-indigo-600">Verse</span>
                </span>
                <span className="block text-[10px] font-bold tracking-widest uppercase text-slate-600 -mt-1">
                  Curated Bookstore
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 font-medium text-sm text-slate-600">
              <button
                onClick={() => setActivePage('home')}
                className={`px-3.5 py-2 rounded-lg transition-colors ${
                  activePage === 'home'
                    ? 'text-indigo-600 bg-indigo-50 font-semibold'
                    : 'hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActivePage('shop')}
                className={`px-3.5 py-2 rounded-lg transition-colors ${
                  activePage === 'shop'
                    ? 'text-indigo-600 bg-indigo-50 font-semibold'
                    : 'hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                Explore Books
              </button>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActivePage('shop');
                }}
                className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <TrendingUp className="w-4 h-4 text-rose-500" />
                Bestsellers
              </button>
              <button
                onClick={() => {
                  setActivePage('shop');
                }}
                className="px-3.5 py-2 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
              >
                <Tag className="w-4 h-4 text-emerald-600" />
                Deals & Offers
              </button>
            </nav>
          </div>

          {/* Search Bar */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-md relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                placeholder="Search by title, author, genre, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                className="w-full bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder-slate-400 pl-10 pr-10 py-2.5 rounded-full text-sm border border-transparent focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>

            {/* Live Search Autocomplete Popup */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="p-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 flex justify-between items-center">
                  <span>Search Suggestions</span>
                  <span className="text-indigo-600">{searchResults.length} results</span>
                </div>
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                    {searchResults.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => {
                          onSelectBook(book);
                          setSearchFocused(false);
                          setActivePage('book-details');
                        }}
                        className="w-full flex items-center gap-3 p-3 text-left hover:bg-indigo-50/50 transition-colors"
                      >
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="w-10 h-14 object-cover rounded shadow-sm shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{book.title}</p>
                          <p className="text-xs text-slate-500">{book.author}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-bold text-indigo-600">${book.price.toFixed(2)}</span>
                            <span className="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">
                              {book.category}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={(e) => handleSearchSubmit(e)}
                      className="w-full py-2.5 text-center text-xs font-semibold text-indigo-600 bg-indigo-50/50 hover:bg-indigo-100 transition-colors"
                    >
                      View all results for "{searchQuery}"
                    </button>
                  </div>
                ) : (
                  <div className="p-6 text-center text-sm text-slate-500">
                    No books found matching "<strong className="text-slate-800">{searchQuery}</strong>".
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wishlist Button */}
            <button
              onClick={() => setActivePage('wishlist')}
              className="relative p-2.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              title="My Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-500 text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3 sm:px-4 py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl shadow-sm transition-all duration-200 group"
              title="View Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 transition-transform group-hover:scale-110" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-[11px] font-black rounded-full h-4 min-w-[1rem] px-1 flex items-center justify-center border-2 border-slate-900">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-bold text-sm">
                ${subtotal.toFixed(2)}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search books, authors, genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100 text-slate-900 placeholder-slate-400 pl-10 pr-4 py-2 rounded-xl text-sm border border-transparent focus:bg-white focus:border-indigo-400 outline-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => {
              setActivePage('home');
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left ${
              activePage === 'home' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Home
          </button>
          <button
            onClick={() => {
              setActivePage('shop');
              setMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-left ${
              activePage === 'shop' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            All Books Catalog
          </button>
          <button
            onClick={() => {
              setActivePage('wishlist');
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-rose-500" />
              Wishlist
            </div>
            {wishlistCount > 0 && (
              <span className="bg-rose-100 text-rose-600 text-xs px-2 py-0.5 rounded-full font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          <div className="pt-3 border-t border-slate-100">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Popular Categories
            </p>
            <div className="grid grid-cols-2 gap-1 px-2">
              {CATEGORIES.slice(1, 5).map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    setActivePage('shop');
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 p-2 rounded-lg"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
