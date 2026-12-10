import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, ArrowUpDown, Search, BookX, RotateCcw } from 'lucide-react';
import { Book, FilterOptions } from '../types';
import { BOOKS_DATA } from '../data/books';
import { BookCard } from '../components/BookCard';
import { FilterSidebar } from '../components/FilterSidebar';

interface ShopPageProps {
  onSelectBook: (book: Book) => void;
  onQuickView: (book: Book) => void;
  filters: FilterOptions;
  setFilters: React.Dispatch<React.SetStateAction<FilterOptions>>;
  onResetFilters: () => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onSelectBook,
  onQuickView,
  filters,
  setFilters,
  onResetFilters,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter and sort books based on filter state
  const filteredBooks = useMemo(() => {
    return BOOKS_DATA.filter((book) => {
      // Category filter
      if (filters.category !== 'All' && book.category !== filters.category) {
        return false;
      }

      // Format filter
      if (filters.format !== 'All') {
        const hasFormat = book.formats.some((f) => f.format === filters.format);
        if (!hasFormat) return false;
      }

      // Price filter
      if (book.price < filters.priceRange[0] || book.price > filters.priceRange[1]) {
        return false;
      }

      // Rating filter
      if (filters.minRating > 0 && book.rating < filters.minRating) {
        return false;
      }

      // In-stock only
      if (filters.inStockOnly && !book.inStock) {
        return false;
      }

      // Search query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesAuthor = book.author.toLowerCase().includes(q);
        const matchesCategory = book.category.toLowerCase().includes(q);
        const matchesTags = book.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesAuthor && !matchesCategory && !matchesTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low-to-high':
          return a.price - b.price;
        case 'price-high-to-low':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.publishedYear - a.publishedYear;
        case 'discount':
          return (b.discountPercentage || 0) - (a.discountPercentage || 0);
        case 'featured':
        default:
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
    });
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header and Title */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-block bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {filters.category === 'All' ? 'Complete Collection' : filters.category}
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Explore All Books
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Showing {filteredBooks.length} of {BOOKS_DATA.length} available books. Filter by format, rating, or price to find your next great read.
          </p>
        </div>
      </div>

      {/* Control Bar: Search term summary, mobile filter button, sorting */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <span>Filters</span>
          </button>

          {filters.searchQuery && (
            <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl text-xs font-semibold">
              <Search className="w-3.5 h-3.5" />
              <span>Query: "{filters.searchQuery}"</span>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="hover:text-indigo-900 font-bold ml-1"
              >
                ✕
              </button>
            </div>
          )}

          {filters.category !== 'All' && (
            <div className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-semibold">
              <span>Genre: {filters.category}</span>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, category: 'All' }))}
                className="hover:text-slate-900 font-bold ml-1"
              >
                ✕
              </button>
            </div>
          )}

          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            <strong>{filteredBooks.length}</strong> items found
          </span>
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Sort by:</span>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sortBy: e.target.value as FilterOptions['sortBy'],
              }))
            }
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 cursor-pointer"
          >
            <option value="featured">Featured / Recommended</option>
            <option value="price-low-to-high">Price: Low to High</option>
            <option value="price-high-to-low">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest Releases</option>
            <option value="discount">Biggest Discounts</option>
          </select>
        </div>
      </div>

      {/* Main Grid & Sidebar Layout */}
      <div className="flex gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          onReset={onResetFilters}
          isOpenMobile={mobileFilterOpen}
          onCloseMobile={() => setMobileFilterOpen(false)}
        />

        {/* Product Cards Grid */}
        <div className="flex-1 min-w-0">
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onSelect={onSelectBook}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4 max-w-lg mx-auto my-12">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <BookX className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No matching books found</h3>
              <p className="text-xs sm:text-sm text-slate-500">
                We couldn't find any books matching your specific combination of filters and search keywords.
              </p>
              <button
                onClick={onResetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
